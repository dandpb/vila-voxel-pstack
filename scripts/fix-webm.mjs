// Conserta um WebM gravado pelo MediaRecorder: o navegador não escreve a duração no
// cabeçalho (Info), então o player mostra "Infinity" e a barra de progresso não fecha.
// Este script lê o último quadro do arquivo, grava a duração no elemento Info e reescreve
// o arquivo. Como o Segment e os Clusters têm tamanho desconhecido, basta inserir bytes.
// Uso: node scripts/fix-webm.mjs public/passeio.webm
import { readFileSync, writeFileSync } from 'node:fs';

const file = process.argv[2];
if (!file) { console.error('informe o caminho do .webm'); process.exit(1); }
const buf = readFileSync(file);

const ID_INFO = 0x1549a966, ID_TIMECODE_SCALE = 0x2ad7b1, ID_DURATION = 0x4489;
const ID_CLUSTER = 0x1f43b675, ID_CLUSTER_TIMECODE = 0xe7, ID_SIMPLE_BLOCK = 0xa3, ID_BLOCK_GROUP = 0xa0, ID_BLOCK = 0xa1;
const ID_SEEK_HEAD = 0x114d9b74;

function readId(b, p) {
  const first = b[p];
  let len = 0;
  if (first & 0x80) len = 1; else if (first & 0x40) len = 2; else if (first & 0x20) len = 3; else if (first & 0x10) len = 4;
  else throw new Error('id EBML inválido em ' + p);
  let id = 0;
  for (let i = 0; i < len; i++) id = id * 256 + b[p + i];
  return { id, length: len };
}

function readVint(b, p) {
  const first = b[p];
  let len = 1, mask = 0x80;
  while (len <= 8 && !(first & mask)) { mask >>= 1; len++; }
  if (len > 8) throw new Error('vint EBML inválido em ' + p);
  let value = first & (mask - 1), allOnes = value === mask - 1;
  for (let i = 1; i < len; i++) { value = value * 256 + b[p + i]; if (b[p + i] !== 0xff) allOnes = false; }
  return { value, length: len, unknown: allOnes };
}

function encodeSize(n) {
  for (let len = 1; len <= 8; len++) {
    if (n <= Math.pow(2, 7 * len) - 2) {
      const out = Buffer.alloc(len);
      let v = n;
      for (let i = len - 1; i >= 0; i--) { out[i] = v % 256; v = Math.floor(v / 256); }
      out[0] |= 1 << (8 - len);
      return out;
    }
  }
  throw new Error('tamanho grande demais para um vint');
}

function findPattern(b, bytes) {
  const hits = [];
  const last = b.length - bytes.length;
  for (let i = 0; i <= last; i++) {
    let ok = true;
    for (let j = 0; j < bytes.length; j++) if (b[i + j] !== bytes[j]) { ok = false; break; }
    if (ok) hits.push(i);
  }
  return hits;
}

// Um ID EBML tem de 1 a 4 bytes; o comprimento sai dos bits mais altos do primeiro byte.
const idBytes = id => {
  const len = id > 0xffffff ? 4 : id > 0xffff ? 3 : id > 0xff ? 2 : 1;
  const out = Buffer.alloc(len);
  let v = id;
  for (let i = len - 1; i >= 0; i--) { out[i] = v % 256; v = Math.floor(v / 256); }
  return out;
};

// 1) Acha o elemento Info e lê a escala de tempo.
let info = null;
for (const pos of findPattern(buf, idBytes(ID_INFO))) {
  let size;
  try { size = readVint(buf, pos + 4); } catch { continue; }
  if (size.unknown || size.value < 8 || size.value > 4096) continue;
  const dataStart = pos + 4 + size.length;
  const dataEnd = dataStart + size.value;
  if (dataEnd > buf.length) continue;
  const hasScale = findPattern(buf.subarray(dataStart, dataEnd), idBytes(ID_TIMECODE_SCALE)).length > 0;
  if (!hasScale) continue;
  info = { pos, size, dataStart, dataEnd };
  break;
}
if (!info) { console.error('não achei o elemento Info'); process.exit(1); }

let timecodeScale = 1000000, durationRange = null;
for (let p = info.dataStart; p < info.dataEnd;) {
  const id = readId(buf, p);
  const size = readVint(buf, p + id.length);
  const dataStart = p + id.length + size.length;
  const dataEnd = dataStart + size.value;
  if (id.id === ID_TIMECODE_SCALE) {
    let v = 0;
    for (let i = dataStart; i < dataEnd; i++) v = v * 256 + buf[i];
    timecodeScale = v;
  } else if (id.id === ID_DURATION) {
    durationRange = { start: p, end: dataEnd };
  }
  p = dataEnd;
}
if (!timecodeScale) { console.error('TimecodeScale inválido (0)'); process.exit(1); }

// 2) Acha o último Cluster e o tempo do último quadro.
const clusters = findPattern(buf, idBytes(ID_CLUSTER));
if (!clusters.length) { console.error('não achei nenhum Cluster'); process.exit(1); }
let maxTime = 0;
for (const clusterPos of clusters.slice(-3)) {
  let size;
  try { size = readVint(buf, clusterPos + 4); } catch { continue; }
  let p = clusterPos + 4 + size.length;
  let clusterTime = 0;
  while (p < buf.length) {
    let id, s;
    try { id = readId(buf, p); s = readVint(buf, p + id.length); } catch { break; }
    if (s.unknown) break;
    const dataStart = p + id.length + s.length;
    const dataEnd = dataStart + s.value;
    if (dataEnd > buf.length) break;
    if (id.id === ID_CLUSTER) break;
    if (id.id === ID_CLUSTER_TIMECODE) {
      let v = 0;
      for (let i = dataStart; i < dataEnd; i++) v = v * 256 + buf[i];
      clusterTime = v;
    } else if (id.id === ID_SIMPLE_BLOCK) {
      const track = readVint(buf, dataStart);
      maxTime = Math.max(maxTime, clusterTime + buf.readInt16BE(dataStart + track.length));
    } else if (id.id === ID_BLOCK_GROUP) {
      for (let q = dataStart; q < dataEnd;) {
        const cid = readId(buf, q);
        const cs = readVint(buf, q + cid.length);
        const cds = q + cid.length + cs.length;
        if (cid.id === ID_BLOCK) {
          const track = readVint(buf, cds);
          maxTime = Math.max(maxTime, clusterTime + buf.readInt16BE(cds + track.length));
          break;
        }
        q = cds + cs.value;
      }
    }
    p = dataEnd;
  }
}
if (!maxTime) { console.error('não achei nenhum bloco de vídeo'); process.exit(1); }

// O último quadro dura um quadro de 30 fps.
const durationUnits = (maxTime + 1000 / 30) * 1e6 / timecodeScale;
const durationElement = Buffer.concat([idBytes(ID_DURATION), Buffer.from([0x88]), (() => {
  const f = Buffer.alloc(8);
  f.writeDoubleBE(durationUnits);
  return f;
})()]);

const infoData = buf.subarray(info.dataStart, info.dataEnd);
const newInfoData = durationRange
  ? Buffer.concat([infoData.subarray(0, durationRange.start - info.dataStart), durationElement, infoData.subarray(durationRange.end - info.dataStart)])
  : Buffer.concat([infoData, durationElement]);
const newInfo = Buffer.concat([idBytes(ID_INFO), encodeSize(newInfoData.length), newInfoData]);

const out = Buffer.concat([buf.subarray(0, info.pos), newInfo, buf.subarray(info.dataEnd)]);
if (findPattern(out, idBytes(ID_SEEK_HEAD)).length) console.warn('aviso: o arquivo tem SeekHead; as posições podem ter ficado desatualizadas');
writeFileSync(file, out);

console.log('arquivo: ' + file);
console.log('escala de tempo: ' + timecodeScale + ' ns');
console.log('último quadro: ' + maxTime + ' unidades');
console.log('duração gravada: ' + (durationUnits * timecodeScale / 1e9).toFixed(3) + ' s');
console.log('bytes: ' + buf.length + ' -> ' + out.length);
