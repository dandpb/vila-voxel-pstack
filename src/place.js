import {createVoxelKit} from './voxel-kit.js';
import {walkFov} from './fov.js';
import {BLOCOS, SKILLS, ARESTAS} from './data/skills.js';

/**
 * Vila pstack: cada skill que funciona no MiniMax Code vira um prédio com a cor do
 * seu bairro. As que não funcionam viram canteiro de obra, para a diferença ficar
 * visível de longe. A praça central guarda o monumento do pstack.
 */
const BLOCK = 50, HALF = BLOCK / 2, STREET = 6, PITCH = BLOCK + STREET;
const SLOTS = [[-1, -1], [0, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [0, 1], [1, 1]];
const BOUND = PITCH + HALF + 3;
const EYE = 1.72;
const SPAWN = {x: 0, z: 14, yaw: 0, pitch: 0};
const MAX_PER_BLOCK = 12;

const rect = (x1, z1, x2, z2) => [[x1, z1], [x2, z1], [x2, z2], [x1, z2]];

// A câmera de chegada mira o meio angular do prédio. Mirar o meio em metros não serve: a base
// fica mais perto da câmera e ocupa mais ângulo que o topo, então nos prédios altos a base sai
// pela borda de baixo. A inclinação escolhida é a que deixa a maior folga entre o prédio e as
// bordas, medida nas três proporções que o app usa — o FOV de caminhada muda em tela estreita.
const FRAME_ROLES = ['structure', 'detail', 'glow'];
const FRAME_ASPECTS = [16 / 9, 4 / 3, 9 / 19.5];
function centerPitch(boxes, cx, camZ, eye) {
  const tans = FRAME_ASPECTS.map(aspect => Math.tan(walkFov(aspect) * Math.PI / 360));
  const corners = [];
  for (const b of boxes) {
    const c = Math.abs(Math.cos(b.rotation || 0)), s = Math.abs(Math.sin(b.rotation || 0));
    const ax = (b.w * c + b.d * s) / 2, az = (b.w * s + b.d * c) / 2, ay = b.h / 2;
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      corners.push([b.x + sx * ax - cx, b.y + sy * ay - eye, b.z + sz * az - camZ]);
    }
  }
  if (!corners.length) return 0;
  const folga = p => {
    const sp = Math.sin(p), cp = Math.cos(p);
    let pior = Infinity;
    for (let i = 0; i < FRAME_ASPECTS.length; i++) {
      const tan = tans[i], tanH = tan * FRAME_ASPECTS[i];
      let topo = -Infinity, base = Infinity, lado = 0;
      for (const [dx, dy, dz] of corners) {
        const zc = dy * sp - dz * cp;
        if (zc <= .05) return -Infinity;
        const y = (dy * cp + dz * sp) / (zc * tan);
        if (y > topo) topo = y;
        if (y < base) base = y;
        const x = dx / (zc * tanH);
        if (Math.abs(x) > lado) lado = Math.abs(x);
      }
      pior = Math.min(pior, 1 - topo, 1 + base, 1 - lado);
    }
    return pior;
  };
  let melhor = 0, melhorFolga = -Infinity;
  for (let p = -.6; p <= 1.3; p += .01) { const f = folga(p); if (f > melhorFolga) { melhorFolga = f; melhor = p; } }
  for (let p = melhor - .01; p <= melhor + .01; p += .001) { const f = folga(p); if (f > melhorFolga) { melhorFolga = f; melhor = p; } }
  return melhor;
}

function makePalette(THREE, hex) {
  const base = new THREE.Color(hex), hsl = {};
  base.getHSL(hsl);
  const clamp = v => Math.min(1, Math.max(0, v));
  const tone = (dh, ds, dl) => '#' + new THREE.Color()
    .setHSL((hsl.h + dh + 1) % 1, clamp(hsl.s + ds), clamp(hsl.l + dl)).getHexString();
  return {
    base: tone(0, 0, 0), light: tone(0, -0.04, 0.14), dark: tone(0, 0.02, -0.12),
    deep: tone(0, 0.04, -0.24), accent: tone(0.09, 0.12, 0.12),
    pad: tone(0.02, -0.22, 0.22), tint: tone(0, -0.28, 0.04)
  };
}

/** Arquétipos de prédio por grupo. Cada um devolve a altura do topo. */
const ARCH = {
  principio(kit, x, z, p) {
    kit.box(x, .04, z, 5.2, .08, 5.2, p.pad, {role: 'paving'});
    kit.box(x, .4, z, 3.6, .8, 3.6, p.deep);
    kit.box(x, 2.3, z, 2.4, 3.0, 2.4, p.base);
    kit.box(x, 4.5, z, 1.7, 1.4, 1.7, p.light);
    kit.box(x, 5.6, z, 1.1, .8, 1.1, p.accent, {role: 'glow'});
    return 6.1;
  },
  modo(kit, x, z, p) {
    kit.box(x, .04, z, 5.6, .08, 5.6, p.pad, {role: 'paving'});
    kit.box(x, 1.6, z, 4.4, 3.2, 4.4, p.base);
    kit.box(x, 4.4, z, 3.4, 2.4, 3.4, p.light);
    kit.box(x, 6.6, z, 2.6, 2.0, 2.6, p.base);
    kit.box(x, 8.0, z, 3.0, .5, 3.0, p.deep);
    kit.box(x, 9.0, z, 1.4, 1.5, 1.4, p.accent, {role: 'glow'});
    kit.box(x, 1.0, z + 2.25, 1.0, 2.0, .12, p.deep);
    for (const dx of [-1.4, 1.4]) kit.box(x + dx, 4.4, z + 1.75, .7, .9, .1, p.accent, {role: 'glow'});
    return 9.8;
  },
  playbook(kit, x, z, p) {
    kit.box(x, .04, z, 5.4, .08, 5.4, p.pad, {role: 'paving'});
    kit.box(x, 1.5, z, 4.4, 3.0, 4.0, p.base);
    kit.box(x, 3.3, z, 5.0, .6, 4.6, p.dark);
    kit.box(x, 3.9, z, 3.6, .6, 3.2, p.dark);
    kit.box(x, 4.4, z, 2.0, .5, 1.6, p.light);
    kit.box(x, 1.0, z + 2.05, 1.0, 2.0, .12, p.deep);
    for (const dx of [-1.5, 1.5]) kit.box(x + dx, 1.9, z + 2.03, .7, .8, .1, p.accent, {role: 'glow'});
    return 4.7;
  },
  verificacao(kit, x, z, p) {
    kit.box(x, .04, z, 5.4, .08, 5.4, p.pad, {role: 'paving'});
    kit.box(x, 1.4, z, 4.2, 2.8, 4.2, p.base);
    kit.box(x, 3.0, z, 3.0, .4, 3.0, p.deep);
    kit.box(x, 1.2, z + 2.15, 1.0, 2.0, .12, p.deep);
    kit.box(x - 1.4, 4.6, z - 1.0, .22, 2.8, .22, p.dark);
    kit.box(x - 1.4, 6.1, z - 1.0, 1.5, .18, 1.5, p.light);
    kit.box(x + 1.2, 3.6, z + 1.0, .9, .6, .9, p.accent, {role: 'glow'});
    return 6.3;
  },
  revisao(kit, x, z, p) {
    kit.box(x, .04, z, 5.4, .08, 5.4, p.pad, {role: 'paving'});
    kit.box(x - 1.4, 2.4, z, 1.8, 4.8, 3.6, p.base);
    kit.box(x + 1.4, 2.4, z, 1.8, 4.8, 3.6, p.base);
    kit.box(x, 3.4, z, 1.2, .7, 2.6, p.deep);
    kit.box(x, 5.1, z, 1.2, .5, 2.6, p.light);
    kit.box(x, 1.2, z + 1.9, 1.2, 2.4, .12, p.accent, {role: 'glow'});
    return 5.4;
  },
  contexto(kit, x, z, p) {
    kit.box(x, .04, z, 5.6, .08, 5.4, p.pad, {role: 'paving'});
    kit.box(x, 1.3, z, 4.8, 2.6, 3.6, p.base);
    kit.box(x, 2.8, z, 5.2, .5, 4.0, p.deep);
    kit.box(x, 3.3, z, 3.8, .5, 2.6, p.dark);
    for (const dx of [-1.8, -0.6, 0.6, 1.8]) kit.box(x + dx, 1.3, z + 1.95, .34, 2.4, .34, p.light);
    kit.box(x, 1.1, z + 1.85, 1.2, 1.8, .1, p.accent, {role: 'glow'});
    return 3.6;
  },
  explicacao(kit, x, z, p) {
    kit.box(x, .04, z, 5.2, .08, 5.2, p.pad, {role: 'paving'});
    kit.box(x, .5, z, 3.4, 1.0, 3.4, p.deep);
    kit.box(x, 2.6, z, 2.2, 3.2, 2.2, p.base);
    kit.box(x, 5.0, z, 1.7, 1.6, 1.7, p.light);
    kit.box(x, 6.3, z, 2.3, .5, 2.3, p.deep);
    kit.box(x, 7.0, z, 1.2, 1.0, 1.2, p.accent, {role: 'glow'});
    return 7.6;
  },
  automacao(kit, x, z, p) {
    kit.box(x, .04, z, 5.6, .08, 5.4, p.pad, {role: 'paving'});
    kit.box(x, 1.4, z, 4.6, 2.8, 3.8, p.base);
    kit.box(x, 3.1, z, 3.4, .5, 3.0, p.dark);
    kit.box(x + 1.5, 4.4, z - 1.0, .9, 3.0, .9, p.deep);
    kit.box(x + 1.5, 6.1, z - 1.0, 1.1, .4, 1.1, p.accent, {role: 'glow'});
    kit.box(x - 1.2, 3.6, z + 0.8, 1.4, .5, 1.4, p.light);
    kit.box(x, 1.0, z + 1.95, 1.0, 2.0, .12, p.deep);
    return 6.4;
  },
  codigo(kit, x, z, p) {
    kit.box(x, .04, z, 5.4, .08, 5.4, p.pad, {role: 'paving'});
    kit.box(x, 1.5, z, 4.2, 3.0, 4.2, p.base);
    kit.box(x - 0.6, 3.4, z, 3.0, .7, 4.6, p.dark);
    kit.box(x + 1.2, 3.3, z, 1.4, .5, 4.6, p.light);
    kit.box(x, 1.0, z + 2.15, 1.0, 2.0, .12, p.deep);
    for (const dx of [-1.3, 0, 1.3]) kit.box(x + dx, 2.2, z + 2.13, .5, .5, .1, p.accent, {role: 'glow'});
    return 3.8;
  },
  design(kit, x, z, p) {
    kit.box(x, .04, z, 5.4, .08, 5.4, p.pad, {role: 'paving'});
    kit.box(x, 1.3, z, 4.6, 2.6, 4.0, p.light);
    kit.box(x, 2.9, z, 5.0, .4, 4.4, p.deep);
    kit.box(x - 1.4, 1.5, z + 2.05, 1.2, 1.4, .1, p.accent, {role: 'glow'});
    kit.box(x + 0.2, 1.5, z + 2.05, 1.2, 1.4, .1, p.base);
    kit.box(x + 1.6, 1.5, z + 2.05, .8, 1.4, .1, p.dark);
    return 3.2;
  },
  meta(kit, x, z, p) {
    kit.box(x, .04, z, 5.2, .08, 5.2, p.pad, {role: 'paving'});
    kit.box(x, 2.6, z, 2.6, 5.2, 2.6, p.base);
    kit.box(x, 5.8, z, 3.6, 1.2, 3.6, p.light);
    kit.box(x, 6.6, z, 3.9, .3, 3.9, p.deep);
    kit.box(x, 7.3, z, .3, 1.2, .3, p.dark);
    kit.box(x, 8.0, z, .7, .5, .7, p.accent, {role: 'glow'});
    return 8.3;
  },
  obras(kit, x, z) {
    kit.box(x, .04, z, 5.2, .08, 5.2, '#b8ab93', {role: 'paving'});
    kit.box(x, .5, z, 4.2, 1.0, 4.2, '#8d8677');
    kit.box(x, 1.9, z, 3.4, 1.8, 3.4, '#a39a88');
    for (const [dx, dz] of [[-1.9, -1.9], [1.9, -1.9], [-1.9, 1.9], [1.9, 1.9]]) {
      kit.box(x + dx, 2.4, z + dz, .18, 4.8, .18, '#d9a441');
    }
    kit.box(x, 4.4, z, 4.2, .16, 4.2, '#d9a441');
    kit.box(x, 3.2, z + 2.0, 3.6, .3, .3, '#e86a4a');
    kit.box(x + 1.6, 5.6, z - 1.6, .12, 2.4, .12, '#6b6b6b');
    kit.box(x + 2.0, 6.4, z - 1.6, .8, .5, .06, '#e04b3a');
    return 6.9;
  }
};

ARCH.principio = ARCH.principle;

function layoutBlock(count) {
  if (count > MAX_PER_BLOCK) throw new Error('Bloco com mais de ' + MAX_PER_BLOCK + ' skills: ' + count);
  const cols = count <= 2 ? count : count <= 6 ? 3 : 4;
  const rows = Math.ceil(count / cols);
  // As fileiras ficam a 16 m uma da outra, mesmo com três fileiras: o bloco tem 50 m e as
  // casas chegam a 18,1 m da borda. Esse vão é o que permite ao ponto de chegada ficar a
  // 7,5 m do próprio prédio, para a fachada inteira entrar no quadro até em celular em pé.
  const usable = BLOCK;
  const sx = Math.min(11, usable / cols), sz = Math.min(16, usable / rows);
  const slots = [];
  for (let i = 0; i < count; i++) {
    const c = i % cols, r = Math.floor(i / cols);
    slots.push({x: (c - (cols - 1) / 2) * sx, z: (r - (rows - 1) / 2) * sz, step: sz});
  }
  return slots;
}

export function createPlace(THREE) {
  const kit = createVoxelKit(THREE, {name: 'Vila pstack'});
  const mapPolygons = [{points: rect(-BOUND, -BOUND, BOUND, BOUND), color: '#6f9252'}];
  const mapPaths = [], mapPoints = [], pois = [], sites = [], blocks = [];
  const animated = {markers: [], couriers: [], beacon: null, orbiters: []};

  // Terreno e ruas
  kit.box(0, -.4, 0, BOUND * 2, .8, BOUND * 2, '#6f9252', {role: 'terrain'});
  kit.box(0, -1.15, 0, BOUND * 2 + 1, .7, BOUND * 2 + 1, '#92744f', {role: 'terrain'});
  for (const s of [-PITCH / 2, PITCH / 2]) {
    kit.path([[s, -BOUND + 2], [s, BOUND - 2]], STREET, '#b9ae96');
    kit.path([[-BOUND + 2, s], [BOUND - 2, s]], STREET, '#b9ae96');
    mapPaths.push({points: [[s, -BOUND + 2], [s, BOUND - 2]], width: STREET, color: '#b9ae96'});
    mapPaths.push({points: [[-BOUND + 2, s], [BOUND - 2, s]], width: STREET, color: '#b9ae96'});
  }

  // Praça central
  kit.box(0, .03, 0, BLOCK, .06, BLOCK, '#cdbf9f', {role: 'paving'});
  mapPolygons.push({points: rect(-HALF, -HALF, HALF, HALF), color: '#cdbf9f'});
  kit.box(0, .3, 0, 11, .6, 11, '#b8ab93', {collide: true});
  kit.box(0, .62, 0, 9.6, .1, 9.6, '#5aa7c7', {role: 'water'});
  kit.box(0, 3.2, 0, 3.2, 5.6, 3.2, '#2f5d57', {collide: true});
  kit.box(0, 7.2, 0, 2.4, 2.6, 2.4, '#3b7a70');
  kit.box(0, 9.0, 0, 3.0, .5, 3.0, '#e0a33e');
  kit.box(0, 10.2, 0, 1.2, 1.8, 1.2, '#f1d6a2', {role: 'glow'});
  mapPoints.push({x: 0, z: 0, radius: 5.5, color: '#5aa7c7'});
  for (const [bx, bz, yaw] of [[-14, 14, Math.PI / 4], [14, 14, -Math.PI / 4], [-14, -14, Math.PI * .75], [14, -14, -Math.PI * .75]]) {
    kit.bench(bx, bz, yaw);
  }
  for (const [lx, lz] of [[-20, -20], [20, -20], [-20, 20], [20, 20]]) kit.lamp(lx, lz);
  for (const [tx, tz] of [[-20, -7], [20, -7], [-20, 7], [20, 7]]) {
    kit.tree(tx, tz, {height: 6.5});
    mapPoints.push({x: tx, z: tz, radius: 1.6, color: '#3f6a3a'});
  }
  pois.push({id: 'praca', name: 'Praça do pstack', description: 'O ponto de partida: o monumento e o mapa de interações.', x: SPAWN.x, z: SPAWN.z, yaw: 0});

  // Bairros
  BLOCOS.slice(0, SLOTS.length).forEach((bloco, index) => {
    const [sx, sz] = SLOTS[index];
    const cx = sx * PITCH, cz = sz * PITCH;
    const pal = makePalette(THREE, bloco.cor);
    kit.box(cx, .03, cz, BLOCK, .06, BLOCK, pal.tint, {role: 'paving'});
    mapPolygons.push({points: rect(cx - HALF, cz - HALF, cx + HALF, cz + HALF), color: pal.tint});
    const slots = layoutBlock(bloco.skills.length);
    const siteById = {};
    bloco.skills.forEach((id, i) => {
      const skill = SKILLS[id];
      if (!skill) throw new Error('Skill sem dados: ' + id);
      const bx = cx + slots[i].x, bz = cz + slots[i].z;
      const works = skill.funciona !== 'nao';
      const top = works ? ARCH[skill.grupo]?.(kit, bx, bz, pal) ?? ARCH.playbook(kit, bx, bz, pal) : ARCH.obras(kit, bx, bz);
      kit.colliders.push({minX: bx - 2.1, maxX: bx + 2.1, minZ: bz - 2.1, maxZ: bz + 2.1});
      const site = {id, x: bx, z: bz, h: top, blockId: bloco.id, funciona: skill.funciona || 'sim', color: bloco.cor};
      sites.push(site); siteById[id] = site;
      // O ponto de chegada fica o mais longe possível do próprio prédio sem ficar mais perto
      // do prédio da fileira seguinte: a 7,5 m do centro (8,5 m do vizinho), a fachada inteira
      // cabe na tela mesmo em celular em pé e a tecla E continua abrindo a casa certa. A
      // câmera olha de frente e mira o meio do prédio.
      const reach = Math.min(7.5, slots[i].step / 2 - .5);
      const poiZ = Math.min(bz + reach, cz + HALF - 1.2);
      pois.push({
        id, name: id, description: skill.pt.slice(0, 90),
        x: bx, z: poiZ, yaw: 0, pitch: centerPitch(kit.boxesNear(bx, bz, 4, FRAME_ROLES), bx, poiZ, EYE)
      });
      animated.markers.push({site, phase: i * .7});
    });
    // Totem do bairro e cantos vivos
    kit.box(cx - HALF + 2, 1.6, cz + HALF - 2, .5, 3.2, .5, pal.deep, {collide: true});
    kit.box(cx - HALF + 2, 3.6, cz + HALF - 2, 1.6, .9, .2, pal.base);
    kit.box(cx - HALF + 2, 4.4, cz + HALF - 2, .3, .7, .3, pal.accent, {role: 'glow'});
    kit.lamp(cx + HALF - 2, cz + HALF - 2);
    kit.lamp(cx - HALF + 2, cz - HALF + 2);
    kit.tree(cx + HALF - 2, cz - HALF + 2, {height: 6 + (index % 3)});
    mapPoints.push({x: cx + HALF - 2, z: cz - HALF + 2, radius: 1.6, color: '#3f6a3a'});
    blocks.push({id: bloco.id, nome: bloco.nome, cor: bloco.cor, resumo: bloco.resumo, icone: bloco.icone, x: cx, z: cz, skills: bloco.skills, siteById});
  });

  // Bairros livres viram parques
  for (let index = BLOCOS.length; index < SLOTS.length; index++) {
    const [sx, sz] = SLOTS[index];
    const cx = sx * PITCH, cz = sz * PITCH;
    kit.box(cx, .03, cz, BLOCK, .06, BLOCK, '#7fa35f', {role: 'paving'});
    mapPolygons.push({points: rect(cx - HALF, cz - HALF, cx + HALF, cz + HALF), color: '#7fa35f'});
    kit.box(cx, .25, cz, 9, .5, 9, '#b8ab93', {collide: true});
    kit.box(cx, .52, cz, 7.8, .1, 7.8, '#5aa7c7', {role: 'water'});
    mapPoints.push({x: cx, z: cz, radius: 4.5, color: '#5aa7c7'});
    for (const [tx, tz] of [[-12, -12], [12, -12], [-12, 12], [12, 12], [0, -14], [-14, 0], [14, 0]]) {
      kit.tree(cx + tx, cz + tz, {height: 6 + ((tx + tz) % 4)});
      mapPoints.push({x: cx + tx, z: cz + tz, radius: 1.6, color: '#3f6a3a'});
    }
    kit.bench(cx, cz + 8, Math.PI);
  }

  const assembled = kit.finalize();
  const group = assembled.group;

  // Camada animada: marcadores, mensageiros e o farol da praça
  const cube = (size, color, glow) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(size, size, size),
      new THREE.MeshStandardMaterial({color, roughness: .55, ...(glow ? {emissive: color, emissiveIntensity: .6} : {})})
    );
    mesh.userData.voxelRole = glow ? 'glow' : 'detail';
    mesh.userData.voxelPreserve = true;
    return mesh;
  };
  for (const marker of animated.markers) {
    const {site} = marker;
    const color = site.funciona === 'nao' ? '#e04b3a' : site.funciona === 'parcial' ? '#e8b33e' : site.color;
    marker.mesh = cube(.55, color, true);
    marker.baseY = site.h + 1.3;
    marker.mesh.position.set(site.x, marker.baseY, site.z);
    group.add(marker.mesh);
  }
  const byId = Object.fromEntries(sites.map(s => [s.id, s]));
  const edges = ARESTAS.filter(e => byId[e.de] && byId[e.para] && e.de !== e.para);
  const seen = new Set();
  const chosen = [];
  for (const edge of edges) {
    const key = [edge.de, edge.para].sort().join('>');
    if (seen.has(key)) continue;
    seen.add(key); chosen.push(edge);
    if (chosen.length >= 34) break;
  }
  const edgeColor = {invoca: '#ffd27a', alimenta: '#7fd6c1', exige: '#f08a6b', substitui: '#b9a4f5'};
  chosen.forEach((edge, i) => {
    const a = byId[edge.de], b = byId[edge.para];
    const mesh = cube(.42, edgeColor[edge.tipo] || '#ffd27a', true);
    group.add(mesh);
    animated.couriers.push({
      mesh, ax: a.x, az: a.z, bx: b.x, bz: b.z,
      period: 7 + (i % 5), phase: (i * .37) % 1,
      lift: Math.max(a.h, b.h) + 3.2, color: edgeColor[edge.tipo] || '#ffd27a', tipo: edge.tipo
    });
  });
  animated.beacon = cube(1.1, '#ffe7b0', true);
  animated.beacon.position.set(0, 12.2, 0);
  group.add(animated.beacon);
  for (let i = 0; i < 3; i++) {
    const mesh = cube(.5, ['#e0a33e', '#7fd6c1', '#f08a6b'][i], true);
    group.add(mesh);
    animated.orbiters.push({mesh, phase: i * 2.094});
  }

  // Passeio guiado: uma passada por bairro e depois a descida até a praça
  const keys = [{t: 0, position: [92, 96, 120], target: [0, 0, 0]}];
  const chapters = [{start: 0, kicker: 'A VILA', title: '60 skills, sete bairros e uma praça'}];
  let t = 9;
  blocks.forEach((block, i) => {
    const side = block.x >= 0 ? 1 : -1;
    keys.push({t, position: [block.x + side * 24, 30, block.z + 30], target: [block.x, 4, block.z]});
    chapters.push({start: t - .5, kicker: 'BAIRRO ' + (i + 1) + ' · ' + block.icone, title: block.nome});
    t += 8;
  });
  keys.push({t, position: [0, 30, 32], target: [0, 6, 0]});
  chapters.push({start: t - .5, kicker: 'A PRAÇA', title: 'Onde tudo se conecta'});
  keys.push({t: t + 6, position: [0, 22, 24], target: [0, 3, 4]});
  keys.push({t: t + 11, position: [SPAWN.x, EYE, SPAWN.z], target: [SPAWN.x, EYE, SPAWN.z - 10]});
  const duration = t + 11;

  return {
    ...assembled,
    title: 'Vila pstack', subtitle: 'SKILLS DO PSTACK NO MINIMAX CODE', metersPerUnit: 1,
    bounds: {minX: -BOUND, maxX: BOUND, minZ: -BOUND, maxZ: BOUND},
    isWalkable: (x, z) => Math.abs(x) <= BOUND - .4 && Math.abs(z) <= BOUND - .4,
    groundHeight: () => 0,
    spawn: SPAWN,
    pois,
    poiRadius: 16,
    overview: {position: [110, 115, 144], target: [0, 0, 0], minDistance: 10, maxDistance: 380},
    tour: {duration, keys, chapters},
    navigation: {radius: .28, maxStep: .45, speed: 4.2, runSpeed: 7.5, eyeHeight: EYE},
    map: {title: 'Mapa da vila', northKnown: true, polygons: mapPolygons, paths: mapPaths, points: mapPoints},
    intro: {
      kicker: 'UM PASSEIO PELAS SKILLS',
      title: ['Vila pstack.', 'Cada prédio é uma skill.'],
      description: 'Sessenta skills do pstack viraram uma vila: os prédios coloridos funcionam no MiniMax Code, os canteiros de obra não. Passeie, clique num prédio e veja quem conversa com quem.',
      enterLabel: 'Começar a caminhada', fadeAfter: 9
    },
    appearance: {background: '#cfe0d6', fogColor: '#cfe0d6', fogNear: 190, fogFar: 540, floorY: -5},
    fidelityNote: 'Vila fictícia: os prédios são metáforas das skills, não lugares reais.',
    sources: [{label: 'pstack no GitHub', url: 'https://github.com/cursor/plugins/tree/main/pstack'}],
    skillSites: sites, blocks, edges: chosen,
    stats: {...assembled.stats, skills: sites.length, blocks: blocks.length, couriers: animated.couriers.length},
    update(time) {
      for (const marker of animated.markers) {
        marker.mesh.position.y = marker.baseY + Math.sin(time * 1.6 + marker.phase) * .22;
        marker.mesh.rotation.y = time * .9 + marker.phase;
      }
      for (const courier of animated.couriers) {
        const u = ((time / courier.period) + courier.phase) % 1;
        courier.mesh.position.set(
          courier.ax + (courier.bx - courier.ax) * u,
          3 + Math.sin(Math.PI * u) * courier.lift,
          courier.az + (courier.bz - courier.az) * u
        );
        courier.mesh.rotation.y = time * 2;
      }
      animated.beacon.rotation.y = time * .8;
      animated.orbiters.forEach((orbiter, i) => {
        const angle = time * .7 + orbiter.phase;
        orbiter.mesh.position.set(Math.cos(angle) * 4.2, 11.4 + Math.sin(time * 1.3 + i) * .4, Math.sin(angle) * 4.2);
        orbiter.mesh.rotation.y = angle;
      });
    }
  };
}
