import init, {RelateDb} from '@relate/relate-wasm';
import wasmUrl from '@relate/relate-wasm/relate_bg.wasm?url';
import {SKILLS, BLOCOS, ARESTAS, PLAYBOOKS} from './data/skills.js';

const REL_TYPES = {
  invoca: 'INVOCA',
  alimenta: 'ALIMENTA',
  substitui: 'SUBSTITUI',
  exige: 'EXIGE',
};

const PRESETS = [
  {
    id: 'hubs',
    label: 'Top 8 hubs',
    cypher:
      'MATCH (s:Skill)-[r:INVOCA|ALIMENTA|SUBSTITUI|EXIGE]-(:Skill) ' +
      'RETURN s.id AS skill, s.cluster AS bairro, count(r) AS conexoes ' +
      'ORDER BY conexoes DESC, skill ASC LIMIT 8',
  },
  {
    id: 'route',
    label: 'Rota poteto-mode → why',
    cypher:
      "MATCH p = SHORTEST 1 ((a:Skill {id: 'poteto-mode'})-[:INVOCA|ALIMENTA|EXIGE]->{1,6}(b:Skill {id: 'why'})) " +
      'RETURN [n IN nodes(p) | n.id] AS rota, [r IN relationships(p) | type(r)] AS relacoes, length(p) AS saltos',
  },
  {
    id: 'partials',
    label: 'Skills parciais e dependentes',
    cypher:
      "MATCH (s:Skill) WHERE s.funciona <> 'sim' " +
      'OPTIONAL MATCH (caller:Skill)-[:INVOCA|ALIMENTA|SUBSTITUI|EXIGE]->(s) ' +
      'RETURN s.id AS skill, s.funciona AS status, collect(DISTINCT caller.id) AS depende_dela ' +
      'ORDER BY size(depende_dela) DESC, skill ASC LIMIT 12',
  },
  {
    id: 'search',
    label: 'Busca: código ou testes',
    cypher:
      "CALL db.index.fulltext.queryNodes('skill_pt_ft', 'codigo OR test*') YIELD node, score " +
      'RETURN node.id AS skill, node.cluster AS bairro, round(score * 100) / 100 AS relevancia ' +
      'ORDER BY score DESC LIMIT 8',
  },
];

let labPromise = null;

function exec(db, query, params = null, options = null) {
  const paramsJson = params ? JSON.stringify(params) : null;
  const raw = options ? db.execute(query, paramsJson, options) : db.execute(query, paramsJson);
  const env = JSON.parse(raw);
  if (env.error) throw new Error(env.error);
  return env;
}

function collectSkillIds(rows) {
  const ids = new Set();
  const visit = (val) => {
    if (typeof val === 'string') {
      if (SKILLS[val]) ids.add(val);
    } else if (Array.isArray(val)) {
      for (const item of val) visit(item);
    } else if (val && typeof val === 'object') {
      for (const item of Object.values(val)) visit(item);
    }
  };
  for (const row of rows || []) visit(row);
  return [...ids];
}

function sanitizeFulltextTerm(raw) {
  const trimmed = (raw || '').trim();
  if (!trimmed) return '';
  if (/[*~:()]|\b(AND|OR|NOT)\b/.test(trimmed)) return trimmed;
  return trimmed
    .split(/\s+/)
    .map((w) => w.replace(/[^\p{L}\p{N}_-]/gu, ''))
    .filter(Boolean)
    .map((w) => `${w}*`)
    .join(' OR ');
}

function seedDatabase(db) {
  db.begin();
  try {
    for (const b of BLOCOS) {
      exec(
        db,
        'CREATE (:Bloco {id: $id, nome: $nome, cor: $cor, resumo: $resumo})',
        {id: b.id, nome: b.nome, cor: b.cor, resumo: b.resumo}
      );
    }

    for (const s of Object.values(SKILLS)) {
      exec(
        db,
        'CREATE (:Skill {id: $id, pt: $pt, grupo: $grupo, cluster: $cluster, funciona: $funciona, motivo: $motivo, gatilhos: $gatilhos})',
        {
          id: s.id,
          pt: s.pt,
          grupo: s.grupo,
          cluster: s.cluster,
          funciona: s.funciona,
          motivo: s.motivo || '',
          gatilhos: Array.isArray(s.gatilho) ? s.gatilho.join(' | ') : '',
        }
      );
    }

    for (const p of PLAYBOOKS) {
      exec(db, 'CREATE (:Playbook {id: $id, nome: $nome, pt: $pt})', {
        id: p.id,
        nome: p.nome,
        pt: p.pt,
      });
    }

    for (const b of BLOCOS) {
      for (const skillId of b.skills) {
        exec(
          db,
          'MATCH (s:Skill {id: $skillId}), (b:Bloco {id: $blocoId}) CREATE (s)-[:PERTENCE_A]->(b)',
          {skillId, blocoId: b.id}
        );
      }
    }

    for (const edge of ARESTAS) {
      const rel = REL_TYPES[edge.tipo] || 'OUTRA';
      exec(
        db,
        `MATCH (de:Skill {id: $de}), (para:Skill {id: $para}) CREATE (de)-[:${rel} {tipo: $tipo, nota: $nota}]->(para)`,
        {de: edge.de, para: edge.para, tipo: edge.tipo, nota: edge.nota || ''}
      );
    }

    db.commit();
  } catch (err) {
    try {
      db.rollback();
    } catch {
      // ignore rollback errors when already rolled back
    }
    throw err;
  }

  exec(
    db,
    "CREATE FULLTEXT INDEX skill_pt_ft FOR (s:Skill) ON EACH [s.id, s.pt, s.gatilhos] OPTIONS {indexConfig: {`fulltext.analyzer`: 'standard-folding'}}"
  );
}

async function createRelateLab() {
  const t0 = performance.now();
  await init({module_or_path: wasmUrl});
  const db = new RelateDb();
  seedDatabase(db);

  const countEnv = exec(
    db,
    'MATCH (s:Skill) WITH count(s) AS skills ' +
      'MATCH (b:Bloco) WITH skills, count(b) AS blocos ' +
      'MATCH (p:Playbook) WITH skills, blocos, count(p) AS playbooks ' +
      'MATCH ()-[r:INVOCA|ALIMENTA|SUBSTITUI|EXIGE]->() ' +
      'RETURN skills, blocos, playbooks, count(r) AS arestas',
    null,
    {readOnly: true}
  );
  const counts = countEnv.rows[0] || {skills: 0, blocos: 0, playbooks: 0, arestas: 0};
  const initMs = Math.round(performance.now() - t0);

  function findRoute(fromId, toId) {
    const start = performance.now();
    if (!fromId || !toId || fromId === toId) {
      return {
        found: Boolean(fromId && fromId === toId),
        directed: true,
        path: fromId ? [fromId] : [],
        types: [],
        hops: 0,
        elapsedMs: 0,
        error: fromId === toId ? null : 'Selecione duas skills.',
      };
    }

    const directedSql =
      'MATCH p = SHORTEST 1 ((a:Skill {id: $from})-[:INVOCA|ALIMENTA|EXIGE|SUBSTITUI]->{1,8}(b:Skill {id: $to})) ' +
      'RETURN [n IN nodes(p) | n.id] AS path, [r IN relationships(p) | type(r)] AS types, length(p) AS hops';
    const undirectedSql =
      'MATCH p = SHORTEST 1 ((a:Skill {id: $from})-[:INVOCA|ALIMENTA|EXIGE|SUBSTITUI]-{1,8}(b:Skill {id: $to})) ' +
      'RETURN [n IN nodes(p) | n.id] AS path, [r IN relationships(p) | type(r)] AS types, length(p) AS hops';

    try {
      let env = exec(db, directedSql, {from: fromId, to: toId}, {readOnly: true});
      let directed = true;
      if (!env.rows.length) {
        env = exec(db, undirectedSql, {from: fromId, to: toId}, {readOnly: true});
        directed = false;
      }
      const elapsedMs = +(performance.now() - start).toFixed(2);
      if (!env.rows.length) {
        return {found: false, directed, path: [], types: [], hops: 0, elapsedMs, error: null};
      }
      const row = env.rows[0];
      return {
        found: true,
        directed,
        path: row.path || [],
        types: row.types || [],
        hops: row.hops ?? 0,
        elapsedMs,
        error: null,
      };
    } catch (err) {
      return {
        found: false,
        directed: true,
        path: [],
        types: [],
        hops: 0,
        elapsedMs: +(performance.now() - start).toFixed(2),
        error: err.message,
      };
    }
  }

  function searchSkills(rawTerm) {
    const start = performance.now();
    const q = sanitizeFulltextTerm(rawTerm);
    if (!q) {
      return {rows: [], highlightIds: [], elapsedMs: 0, error: null};
    }

    const ftQuery =
      "CALL db.index.fulltext.queryNodes('skill_pt_ft', $q) YIELD node, score " +
      'OPTIONAL MATCH (node)-[:INVOCA|ALIMENTA|EXIGE|SUBSTITUI]->(dep:Skill) ' +
      'RETURN node.id AS id, node.cluster AS cluster, node.funciona AS funciona, node.pt AS pt, ' +
      'round(score * 100) / 100 AS score, collect(DISTINCT dep.id) AS deps ' +
      'ORDER BY score DESC LIMIT 10';

    try {
      const env = exec(db, ftQuery, {q}, {readOnly: true});
      return {
        rows: env.rows,
        highlightIds: env.rows.map((r) => r.id),
        elapsedMs: +(performance.now() - start).toFixed(2),
        error: null,
      };
    } catch {
      // Fallback safely to substring search when the user types punctuation invalid in Lucene
      try {
        const plain = (rawTerm || '').trim().toLowerCase();
        const env = exec(
          db,
          'MATCH (node:Skill) ' +
            'WHERE toLower(node.id) CONTAINS $plain OR toLower(node.pt) CONTAINS $plain OR toLower(node.gatilhos) CONTAINS $plain ' +
            'OPTIONAL MATCH (node)-[:INVOCA|ALIMENTA|EXIGE|SUBSTITUI]->(dep:Skill) ' +
            'RETURN node.id AS id, node.cluster AS cluster, node.funciona AS funciona, node.pt AS pt, 1.0 AS score, collect(DISTINCT dep.id) AS deps ' +
            'LIMIT 10',
          {plain},
          {readOnly: true}
        );
        return {
          rows: env.rows,
          highlightIds: env.rows.map((r) => r.id),
          elapsedMs: +(performance.now() - start).toFixed(2),
          error: null,
        };
      } catch (err) {
        return {
          rows: [],
          highlightIds: [],
          elapsedMs: +(performance.now() - start).toFixed(2),
          error: err.message,
        };
      }
    }
  }

  function runCypher(cypher) {
    const start = performance.now();
    const raw = db.execute(cypher, null, {readOnly: true});
    const env = JSON.parse(raw);
    const elapsedMs = +(performance.now() - start).toFixed(2);
    if (env.error) {
      return {columns: [], rows: [], highlightIds: [], elapsedMs, error: env.error};
    }
    return {
      columns: env.columns || [],
      rows: env.rows || [],
      highlightIds: collectSkillIds(env.rows),
      elapsedMs,
      error: null,
    };
  }

  return {
    counts,
    initMs,
    presets: PRESETS,
    findRoute,
    searchSkills,
    runCypher,
  };
}

export function initRelateLab() {
  if (!labPromise) {
    labPromise = createRelateLab().catch((err) => {
      labPromise = null;
      throw err;
    });
  }
  return labPromise;
}
