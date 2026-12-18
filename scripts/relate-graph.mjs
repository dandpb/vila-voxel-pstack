import {execFileSync, spawnSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SKIP_DIRS = new Set(['.git', 'node_modules', 'dist']);
const SKIP_FILES = new Set(['.git']);

function parseArgs(argv) {
  const opts = {
    json: false,
    minCochange: 2,
    maxChangeset: 50,
    limit: 10,
    keepDb: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--json') opts.json = true;
    else if (arg === '--min-cochange') opts.minCochange = Number.parseInt(argv[++i], 10);
    else if (arg === '--max-changeset') opts.maxChangeset = Number.parseInt(argv[++i], 10);
    else if (arg === '--limit') opts.limit = Number.parseInt(argv[++i], 10);
    else if (arg === '--keep-db') {
      const next = argv[++i];
      if (!next || !next.trim() || next.startsWith('-')) {
        throw new Error('--keep-db requires a non-empty directory path');
      }
      opts.keepDb = next.trim();
    } else if (arg === '-h' || arg === '--help') {
      console.log(
        'Usage: node scripts/relate-graph.mjs [--json] [--min-cochange N] [--max-changeset N] [--limit N] [--keep-db DIR]',
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  if (!Number.isInteger(opts.minCochange) || opts.minCochange < 1) {
    throw new Error('--min-cochange must be an integer >= 1');
  }
  if (!Number.isInteger(opts.maxChangeset) || opts.maxChangeset < 1 || opts.maxChangeset > 1000) {
    throw new Error('--max-changeset must be an integer in 1..1000');
  }
  if (!Number.isInteger(opts.limit) || opts.limit < 1 || opts.limit > 200) {
    throw new Error('--limit must be an integer in 1..200');
  }
  return opts;
}

function unwrapWindowsCmdShim(cmdPath) {
  try {
    const text = fs.readFileSync(cmdPath, 'utf8');
    const match = text.match(/"([^"]+\.exe)"\s+%\*/i);
    if (match && fs.existsSync(match[1])) {
      return match[1];
    }
  } catch {
    // Fall back to the .cmd path if the shim cannot be inspected.
  }
  return cmdPath;
}

function resolveRelateBin() {
  if (process.env.RELATE_BIN !== undefined && process.env.RELATE_BIN !== '') {
    const explicit = process.env.RELATE_BIN;
    if (!fs.existsSync(explicit)) {
      return {bin: null, missingExplicit: explicit};
    }
    const resolved =
      process.platform === 'win32' && /\.(cmd|bat)$/i.test(explicit)
        ? unwrapWindowsCmdShim(explicit)
        : explicit;
    return {bin: resolved, missingExplicit: null};
  }
  const exts = process.platform === 'win32' ? ['.exe', '.cmd', ''] : [''];
  const pathDirs = (process.env.PATH || '').split(path.delimiter).filter(Boolean);
  for (const dir of pathDirs) {
    for (const ext of exts) {
      const candidate = path.join(dir, `relate${ext}`);
      if (fs.existsSync(candidate)) {
        const resolved =
          process.platform === 'win32' && /\.(cmd|bat)$/i.test(candidate)
            ? unwrapWindowsCmdShim(candidate)
            : candidate;
        return {bin: resolved, missingExplicit: null};
      }
    }
  }
  return {bin: null, missingExplicit: null};
}

function runRelate(bin, args) {
  const isCmd = process.platform === 'win32' && /\.(cmd|bat)$/i.test(bin);
  const res = isCmd
    ? spawnSync(process.env.ComSpec || 'cmd.exe', ['/d', '/s', '/c', bin, ...args], {
        encoding: 'utf8',
        maxBuffer: 32 * 1024 * 1024,
      })
    : spawnSync(bin, args, {
        encoding: 'utf8',
        maxBuffer: 32 * 1024 * 1024,
      });
  if (res.error) throw res.error;
  if (res.status !== 0) {
    const detail = (res.stderr || res.stdout || '').trim();
    throw new Error(`relate failed (exit ${res.status}): ${detail}`);
  }
  return res.stdout;
}

function csvCell(value) {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function writeCsv(filePath, header, rows) {
  const lines = [header.map(csvCell).join(',')];
  for (const row of rows) {
    lines.push(row.map(csvCell).join(','));
  }
  fs.writeFileSync(filePath, lines.join('\n') + '\n', 'utf8');
  return filePath;
}

function collectGitData(repoRoot, maxChangeset) {
  const logOut = execFileSync(
    'git',
    [
      '-C',
      repoRoot,
      '-c',
      'core.quotepath=false',
      'log',
      '--no-merges',
      '--pretty=format:__COMMIT__|%H|%aI|%an|%ae|%s',
      '--name-only',
    ],
    {encoding: 'utf8', maxBuffer: 64 * 1024 * 1024},
  );
  const persons = new Map();
  const commits = [];
  const files = new Map();
  const authored = [];
  const touched = [];
  const coChanged = new Map();

  let current = null;
  let currentFiles = [];

  const flush = () => {
    if (!current) return;
    const uniq = [...new Set(currentFiles)].sort();
    commits.push([current.sha, current.subject, current.authoredAt, uniq.length]);
    authored.push([current.email, current.sha]);
    for (const fp of uniq) {
      if (!files.has(fp)) {
        const ext = path.posix.extname(fp).replace(/^\./, '');
        files.set(fp, {path: fp, name: path.posix.basename(fp), extension: ext, sizeBytes: ''});
      }
      touched.push([current.sha, fp]);
    }
    if (uniq.length <= maxChangeset) {
      for (let i = 0; i < uniq.length; i++) {
        for (let j = i + 1; j < uniq.length; j++) {
          const key = `${uniq[i]}\0${uniq[j]}`;
          coChanged.set(key, (coChanged.get(key) || 0) + 1);
        }
      }
    }
  };

  for (const rawLine of logOut.split(/\r?\n/)) {
    if (rawLine.startsWith('__COMMIT__|')) {
      flush();
      const parts = rawLine.split('|');
      const [, sha, authoredAt, name, email, ...subjectParts] = parts;
      const emailLower = email.trim().toLowerCase();
      persons.set(emailLower, name.trim());
      current = {
        sha: sha.trim(),
        authoredAt: authoredAt.trim(),
        email: emailLower,
        subject: subjectParts.join('|').trim(),
      };
      currentFiles = [];
    } else if (rawLine.trim()) {
      currentFiles.push('./' + rawLine.trim().replace(/\\/g, '/'));
    }
  }
  flush();

  return {persons, commits, files, authored, touched, coChanged};
}

function collectFsData(repoRoot, files) {
  const folders = new Map();
  const containsDirs = new Set();
  const containsFiles = [];

  const ensureFolder = (folderId) => {
    if (folders.has(folderId)) return;
    if (folderId === '.') {
      folders.set('.', ['.', '.', 0]);
      return;
    }
    const parts = folderId.slice(2).split('/');
    let cur = '.';
    for (let i = 0; i < parts.length; i++) {
      const next = cur === '.' ? `./${parts[i]}` : `${cur}/${parts[i]}`;
      if (!folders.has(next)) {
        folders.set(next, [next, parts[i], i + 1]);
      }
      containsDirs.add(`${cur}\0${next}`);
      cur = next;
    }
  };

  ensureFolder('.');

  // Respect .gitignore via Git instead of blindly walking ignored local files.
  const listed = execFileSync(
    'git',
    ['-C', repoRoot, '-c', 'core.quotepath=false', 'ls-files', '--cached', '--others', '--exclude-standard', '-z'],
    {encoding: 'utf8', maxBuffer: 64 * 1024 * 1024},
  );

  for (const relRaw of listed.split('\0')) {
    if (!relRaw) continue;
    const relPosix = relRaw.replace(/\\/g, '/');
    const segments = relPosix.split('/');
    if (segments.some((s) => SKIP_DIRS.has(s))) continue;
    const name = segments.at(-1);
    if (SKIP_FILES.has(name)) continue;

    const absPath = path.join(repoRoot, ...segments);
    let stat;
    try {
      stat = fs.statSync(absPath);
    } catch {
      continue;
    }
    if (!stat.isFile()) continue;

    const folderId = segments.length === 1 ? '.' : `./${segments.slice(0, -1).join('/')}`;
    const fileId = `./${relPosix}`;
    ensureFolder(folderId);
    const ext = path.posix.extname(name).replace(/^\./, '');
    files.set(fileId, {path: fileId, name, extension: ext, sizeBytes: stat.size});
    containsFiles.push([folderId, fileId]);
  }

  return {
    folders,
    containsDirs: [...containsDirs].sort().map((k) => k.split('\0')),
    containsFiles: containsFiles.sort((a, b) => a[1].localeCompare(b[1])),
  };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const {bin: relateBin, missingExplicit} = resolveRelateBin();
  if (missingExplicit) {
    console.error(`RELATE_BIN does not exist: ${missingExplicit}`);
    process.exit(2);
  }
  if (!relateBin) {
    console.error('Relate CLI not found on PATH (set RELATE_BIN or install relate from https://relatedb.ai/).');
    process.exit(2);
  }

  const repoRoot = execFileSync('git', ['rev-parse', '--show-toplevel'], {encoding: 'utf8'}).trim();
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'relate-code-graph-'));
  const csvDir = path.join(tempRoot, 'csv');
  const dbDir = opts.keepDb ? path.resolve(opts.keepDb) : path.join(tempRoot, 'code-graph');
  fs.mkdirSync(csvDir, {recursive: true});

  try {
    const git = collectGitData(repoRoot, opts.maxChangeset);
    const fsData = collectFsData(repoRoot, git.files);

    const personsCsv = writeCsv(
      path.join(csvDir, 'persons.csv'),
      ['email:ID(Person)', 'name:string'],
      [...git.persons.entries()].sort(([a], [b]) => a.localeCompare(b)),
    );
    const commitsCsv = writeCsv(
      path.join(csvDir, 'commits.csv'),
      ['sha:ID(Commit)', 'subject:string', 'authored_at:datetime', 'files_changed:int'],
      git.commits,
    );
    const filesCsv = writeCsv(
      path.join(csvDir, 'files.csv'),
      ['path:ID(File)', 'name:string', 'extension:string', 'size_bytes:int'],
      [...git.files.values()]
        .sort((a, b) => a.path.localeCompare(b.path))
        .map((f) => [f.path, f.name, f.extension, f.sizeBytes]),
    );
    const foldersCsv = writeCsv(
      path.join(csvDir, 'folders.csv'),
      ['path:ID(Folder)', 'name:string', 'depth:int'],
      [...fsData.folders.values()],
    );
    const authoredCsv = writeCsv(
      path.join(csvDir, 'authored.csv'),
      [':START_ID(Person)', ':END_ID(Commit)'],
      git.authored,
    );
    const touchedCsv = writeCsv(
      path.join(csvDir, 'touched.csv'),
      [':START_ID(Commit)', ':END_ID(File)'],
      git.touched,
    );
    const coChangedCsv = writeCsv(
      path.join(csvDir, 'co_changed.csv'),
      [':START_ID(File)', ':END_ID(File)', 'count:int'],
      [...git.coChanged.entries()].map(([key, count]) => {
        const [a, b] = key.split('\0');
        return [a, b, count];
      }),
    );
    const containsDirCsv = writeCsv(
      path.join(csvDir, 'contains_dir.csv'),
      [':START_ID(Folder)', ':END_ID(Folder)'],
      fsData.containsDirs,
    );
    const containsFileCsv = writeCsv(
      path.join(csvDir, 'contains_file.csv'),
      [':START_ID(Folder)', ':END_ID(File)'],
      fsData.containsFiles,
    );

    const importRaw = runRelate(relateBin, [
      'import',
      '--database',
      dbDir,
      '--nodes',
      `Person=${personsCsv}`,
      '--nodes',
      `Commit=${commitsCsv}`,
      '--nodes',
      `File=${filesCsv}`,
      '--nodes',
      `Folder=${foldersCsv}`,
      '--relationships',
      `AUTHORED=${authoredCsv}`,
      '--relationships',
      `TOUCHED=${touchedCsv}`,
      '--relationships',
      `CO_CHANGED=${coChangedCsv}`,
      '--relationships',
      `CONTAINS=${containsDirCsv}`,
      '--relationships',
      `CONTAINS=${containsFileCsv}`,
      '--json',
    ]);
    const importSummary = JSON.parse(importRaw);

    const queries = [
      {
        name: 'hotspots',
        cypher: `MATCH (c:Commit)-[:TOUCHED]->(f:File) RETURN f.path AS file, count(c) AS commits, f.size_bytes AS bytes ORDER BY commits DESC, file LIMIT ${opts.limit}`,
      },
      {
        name: 'co_changed',
        cypher: `MATCH (a:File)-[r:CO_CHANGED]->(b:File) WHERE r.count >= ${opts.minCochange} RETURN a.path AS file, b.path AS co_changed, r.count AS times ORDER BY times DESC, file, co_changed LIMIT ${opts.limit}`,
      },
      {
        name: 'biggest_commits',
        cypher: `MATCH (c:Commit) RETURN c.sha AS sha, c.files_changed AS files_changed, c.subject AS subject ORDER BY files_changed DESC, sha LIMIT ${opts.limit}`,
      },
      {
        name: 'dir_churn',
        cypher: `MATCH (folder:Folder)-[:CONTAINS]->(f:File)<-[:TOUCHED]-(c:Commit) RETURN folder.path AS dir, count(DISTINCT f) AS files, count(c) AS touches ORDER BY touches DESC, dir LIMIT ${opts.limit}`,
      },
      {
        name: 'untracked_on_disk',
        cypher: `MATCH (f:File) WHERE NOT EXISTS { MATCH (:Commit)-[:TOUCHED]->(f) } RETURN f.path AS file, f.size_bytes AS bytes ORDER BY bytes DESC, file LIMIT ${opts.limit}`,
      },
    ];

    if (opts.json) {
      const results = {};
      for (const q of queries) {
        const raw = runRelate(relateBin, ['--database', dbDir, '--read-only', '--json', '-c', q.cypher]);
        results[q.name] = JSON.parse(raw);
      }
      console.log(
        JSON.stringify(
          {
            repo: repoRoot,
            database: opts.keepDb ? dbDir : 'ephemeral-temp',
            nodes: importSummary.nodes,
            relationships: importSummary.relationships,
            nodes_by_label: importSummary.nodes_by_label,
            relationships_by_type: importSummary.relationships_by_type,
            import_elapsed_ms: importSummary.elapsed_ms,
            options: {
              minCochange: opts.minCochange,
              maxChangeset: opts.maxChangeset,
              limit: opts.limit,
            },
            queries: results,
          },
          null,
          2,
        ),
      );
      return;
    }

    console.log(
      `Relate code-graph: ${importSummary.nodes} nodes, ${importSummary.relationships} relationships (imported in ${importSummary.elapsed_ms} ms)`,
    );
    for (const q of queries) {
      console.log(`\n=== ${q.name.toUpperCase()} ===`);
      const out = runRelate(relateBin, ['--database', dbDir, '--read-only', '--agent-mode', '--toon', '-c', q.cypher]);
      console.log(out.trim());
    }
    if (opts.keepDb) {
      console.log(`\nDatabase kept at: ${dbDir}`);
    }
  } finally {
    fs.rmSync(tempRoot, {recursive: true, force: true});
  }
}

try {
  main();
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}
