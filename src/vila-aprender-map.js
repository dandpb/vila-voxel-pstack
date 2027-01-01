import * as THREE from 'three';
import { createVoxelKit } from './voxel-kit.js';
import { SoftwareRenderer } from './software-renderer.js';

const districtsLayout = {
  eve: {
    x: -25, z: -12, color: '#8d79e4', deep: '#413675', light: '#c3adfa', wall: '#eee2cb',
    ground: '#ac9bab', trees: ['#5b6e77', '#779581', '#9db699'],
  },
  openrag: {
    x: 25, z: -12, color: '#369e88', deep: '#245951', light: '#86e0bc', wall: '#e2e6bf',
    ground: '#8eaa8e', trees: ['#346857', '#528d67', '#79a76b'],
  },
  fabrica: {
    x: 0, z: 24, color: '#c67745', deep: '#794635', light: '#f5bf68', wall: '#ecd1a2',
    ground: '#b4a47d', trees: ['#536b48', '#779053', '#9ea462'],
  },
};
const houseSites = [[-8, -4], [0, -5], [8, -4], [-6, 4], [6, 4]];
const markerOffsets = [[0, 0], [0, -28], [-27, -11], [27, -11], [0, 28], [-27, 11], [27, 11], [-30, -29], [30, -29], [0, -44], [0, 44], [-44, 0], [44, 0]];
const waterColor = '#112a2e';
const sand = '#e1c191';
const walkway = '#ebd4a3';
const isDetail = { role: 'detail' };
const isTerrain = { role: 'terrain' };
const isPath = { role: 'paving' };
const cityTarget = new THREE.Vector3(0, 0, 4);
const viewOffset = new THREE.Vector3(31, 63, 76);
const flowStops = {
  eve: [-25, -12],
  mcp: [-10, -4.8],
  openrag: [25, -12],
  cli: [0, 20],
  review: [0, 29],
};

function foundation(kit, x, z, w, d, top) {
  kit.box(x, -3.59, z, w + 1.5, .35, d + 1.5, '#2a6660', isTerrain);
  kit.box(x, -3.32, z, w - 1.2, 1.2, d - 1.2, '#4e6e63', isTerrain);
  kit.box(x, -2.3, z, w - 1, 1.4, d - 1, '#806d58', isTerrain);
  kit.box(x, -1.1, z, w, 1.5, d, sand, isTerrain);
  kit.box(x, -.2, z, w - .2, .4, d - .2, top, isTerrain);
  const shore = ['#6b7a70', '#a29173', '#b59f7d', '#d1b488'];
  for (const side of [-1, 1]) {
    for (let i = 0; i < w / 1.35; i++) {
      const dx = (i - Math.floor(w / 2.7)) * 1.35;
      const height = .58 + (i % 3) * .22;
      kit.box(x + dx, -2.68 + (i % 5) * .30, z + side * (d / 2 - .04), 1.31, height, .39,
        shore[(i + (side > 0 ? 1 : 0)) % shore.length], isDetail);
    }
    for (let i = 0; i < d / 1.3; i++) {
      const dz = (i - Math.floor(d / 2.6)) * 1.3;
      kit.box(x + side * (w / 2 - .04), -2.8 + (i % 6) * .26, z + dz, .32, .75, 1.25,
        shore[(i + 1) % shore.length], isDetail);
    }
  }
}

function landscape(kit) {
  const water = new THREE.Color(waterColor);
  const u = new THREE.Color('#78c5b0');
  for (let i = 0; i < 120; i++) {
    const x = ((i * 37.31) % 115) - 58;
    const z = ((i * 46.17) % 95) - 41;
    const inside = Object.values(districtsLayout).some(d => Math.abs(d.x - x) < 16 && Math.abs(d.z - z) < 13);
    if (!inside) {
      const opacity = .10 + (i % 6) * .025;
      kit.box(x, -3.72, z, .7 + (i % 4) * 1.2, .028, .06 + (i % 3) * .035,
        water.clone().lerp(u, opacity), isDetail);
    }
  }
  for (const [x, z, height] of [[-42, 8, 2], [39, 11, 1.3], [-24, 31, 1.8], [24, 33, 1.25], [9, -24, 1.55]]) {
    kit.box(x, -3.48, z, 4.8, .27, 3.8, '#2d6a63', isTerrain);
    kit.box(x, -3.18, z, 3.2, .55, 2.8, '#4e736a', isTerrain);
    kit.box(x, -2.93 + height / 2, z, 2.15, height, 2.02, '#8e9990', isTerrain);
    kit.box(x + .22, -2.81 + height, z - .19, 1.38, .4, 1.42, '#b8b4a2', isTerrain);
  }
  foundation(kit, 0, 0, 15.5, 13.5, '#c9ae82');
  kit.box(0, .05, 0, 12.7, .1, 10.7, walkway, isPath);
  for (let x = -5; x <= 5; x += 1) {
    for (let z = -4; z <= 4; z += 1) {
      if ((x * x + z * z) % 5 > 0) continue;
      kit.box(x, .11, z, .87, .025, .87, '#d5b988', isDetail);
    }
  }
  kit.box(0, .38, 0, 5.1, .65, 4.9, '#9f8c6a', isPath);
  kit.box(0, .78, 0, 4.6, .18, 4.4, '#d9c6a0');
  kit.box(0, .91, 0, 3.84, .09, 3.65, '#649a8d');
  kit.box(0, 1.28, 0, 1.75, .66, 1.75, '#436d69');
  kit.box(0, 2.37, 0, 1.08, 1.52, 1.08, '#60958d');
  kit.box(0, 3.2, 0, 1.35, .15, 1.35, '#e5bb76');
  kit.lamp(-5, 4.6, { height: 2.1, collide: false });
  kit.lamp(5, 4.6, { height: 2.1, collide: false });
}

function bridge(kit, endX, endZ) {
  const delta = new THREE.Vector2(endX, endZ);
  const length = delta.length();
  const direction = delta.normalize();
  const start = 6.4;
  const yaw = Math.atan2(direction.x, direction.y);
  for (const side of [-1, 1]) {
    const middle = (start + length - .9) / 2;
    kit.box(direction.x * middle + direction.y * 1.43 * side, .35,
      direction.y * middle - direction.x * 1.43 * side, .16, .17, length - start - .9,
      '#b99262', { ...isDetail, rotation: yaw });
  }
  for (let distance = start; distance < length; distance += .65) {
    const x = direction.x * distance, z = direction.y * distance;
    const color = Math.round((distance - start) / .65) % 4 === 0 ? '#d1a574' : '#dfb784';
    kit.box(x, -.17, z, 3.1, .48, .68, color, { ...isPath, rotation: yaw });
    if (Math.round((distance - start) / .65) % 4 !== 0) continue;
    for (const sign of [-1, 1]) {
      const dx = direction.y * 1.42 * sign, dz = -direction.x * 1.42 * sign;
      kit.box(x + dx, -.98, z + dz, .34, 2.55, .34, '#876850', isDetail);
      kit.box(x + dx, .31, z + dz, .27, .22, .31, '#a37f55', isDetail);
    }
  }
}

function garden(kit, district) {
  const { x, z, ground, trees } = district;
  foundation(kit, x, z, 29.2, 21.2, ground);
  for (const side of [-1, 1]) {
    kit.box(x + side * 13.2, -1.04, z + side * 7.6, 3.7, 1.22, 6.2, '#c7aa7b', isTerrain);
    kit.box(x + side * 11.3, -.08, z + side * 7.6, 5.5, .04, 4.3, ground, isTerrain);
    kit.path([[x + side * 10.4, z - 7.7], [x + side * 10.4, z + 7.3]], 1.1, walkway);
  }
  kit.path([[x - 11, z], [x + 11, z]], 2.15, walkway);
  kit.path([[x, z - 1], [x, z + 8.8]], 1.8, walkway);
  for (let i = -12; i <= 12; i++) {
    const tint = i % 3 === 0 ? '#ccb48c' : '#e5d2aa';
    kit.box(x + i * .81, .075, z - .48, .77, .03, .75, tint, isDetail);
    kit.box(x + i * .81 + .18, .075, z + .39, .77, .03, .82, tint, isDetail);
  }
  for (const [dx, dz, height] of [[-12.6, -7.5, 3.4], [12, -7.1, 4.1], [-12.2, 6.3, 3.7], [12.3, 6.7, 4.5], [1.8, 8, 3.3]]) {
    kit.tree(x + dx, z + dz, { height, foliage: trees, collide: false });
  }
  for (const [dx, dz] of [[-10.8, 1.8], [10.8, 1.8]]) {
    kit.lamp(x + dx, z + dz, {height: 2, collide: false});
  }
  kit.bench(x + 2.6, z + 6.3, Math.PI, {width: 1.7, collide: false});
}

function house(kit, x, z, index, palette) {
  const { color, deep, light, wall } = palette;
  const widths = [4.8, 4.1, 5.3, 3.8, 4.8];
  const depths = [4.4, 4.4, 4.1, 4.0, 4.8];
  const heights = [3.4, 4.4, 3.3, 5.9, 3.6];
  const w = widths[index], d = depths[index], h = heights[index];
  const front = z + d / 2;
  kit.box(x, .13, z, w + 1.05, .27, d + 1, '#dfc5a0', isPath);
  kit.box(x, h / 2 + .25, z, w, h, d, wall);
  kit.box(x, .53, z, w + .1, .41, d + .1, color);
  kit.box(x, 1.34, front + .03, 1.15, 2.23, .11, deep);
  kit.box(x, .28, front + .39, 1.62, .18, .68, '#eee1be', isPath);
  for (const dx of [-(w / 2 - .8), w / 2 - .8]) {
    kit.box(x + dx, 1.82, front + .07, .72, .85, .15, deep, isDetail);
    kit.box(x + dx, 1.82, front + .16, .51, .62, .04, light, isDetail);
  }
  const floors = h > 4 ? [3.36, ...(h > 5.3 ? [4.7] : [])] : [2.15];
  for (const y of floors) {
    kit.box(x + w / 2 + .06, y, z, .22, .90, d - 1.22, color);
    for (const dz of [-.88, .88]) kit.box(x + w / 2 + .2, y, z + dz, .08, .58, .54, light, isDetail);
  }

  const roof = h + .33;
  kit.box(x, roof, z, w + .62, .31, d + .7, deep);
  if (index === 0 || index === 2) {
    const strips = index === 0 ? 5 : 4;
    for (let step = 0; step < strips; step++) {
      kit.box(x, roof + .36 + step * .34, z, w + .4 - step * .78, .35, d + .58, step % 2 ? color : deep);
    }
    if (index === 2) {
      kit.box(x - 1.72, roof + .58, z - 1.02, .51, 1.45, .57, color);
      kit.box(x - 1.72, roof + 1.33, z - 1.02, .7, .17, .72, light);
    }
    return roof + .6 + (strips - 1) * .34;
  }
  if (index === 1) {
    for (let step = 0; step < 4; step++) {
      const span = 3.5 - step * .63;
      kit.box(x, roof + .46 + step * .45, z - step * .14, span, .48, span, step % 2 ? deep : color);
    }
    kit.box(x, roof + 2.14, z - .42, .85, .23, .85, light);
    return roof + 2.3;
  }
  if (index === 3) {
    kit.box(x, roof + .75, z, 2.9, 1.26, 2.9, color);
    kit.box(x, roof + 1.52, z, 3.31, .25, 3.31, deep);
    kit.box(x, roof + 1.24, z + 1.51, 1.34, .49, .13, light);
    kit.box(x, roof + 2.04, z, .18, .98, .18, deep);
    kit.box(x, roof + 2.57, z, .57, .24, .57, light);
    return roof + 2.72;
  }
  kit.box(x, roof + .45, z, w + .22, .56, d + .25, color);
  for (let i = 0; i < 3; i++) {
    kit.box(x - 1.26 + i * 1.25, roof + .9, z, .96, .36, d - 1.42, deep);
    kit.box(x - 1.26 + i * 1.25, roof + 1.11, z, .73, .105, d - 1.65, light, isDetail);
  }
  return roof + 1.17;
}

export function createLearningMap({ canvas, labels, districts, onSelect }) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const params = new URLSearchParams(location.search);
  const context = params.get('render') === 'software' ? null : canvas.getContext('webgl2', { antialias: true });
  const renderer = context
    ? new THREE.WebGLRenderer({ canvas, context, antialias: true })
    : new SoftwareRenderer(THREE, { canvas });
  canvas.dataset.renderer = context ? 'webgl' : 'software';
  renderer.setPixelRatio(context ? Math.min(devicePixelRatio, 1.5) : 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.16;
  renderer.setClearColor(waterColor);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(waterColor);
  const sun = new THREE.DirectionalLight('#fff0c9', 2.5);
  sun.position.set(-42, 74, 35);
  if (context) {
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    Object.assign(sun.shadow.camera, { left: -60, right: 60, top: 54, bottom: -54, near: .5, far: 170 });
    sun.shadow.normalBias = .10;
    sun.shadow.bias = -.00025;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;
  }
  scene.add(new THREE.HemisphereLight('#fff4dd', '#44766d', 1.5), sun);
  const fill = new THREE.DirectionalLight('#bec6ff', .4);
  fill.position.set(45, 28, -50);
  scene.add(fill);

  const kit = createVoxelKit(THREE, { name: 'Vila Eve, OpenRAG e fábrica' });
  landscape(kit);
  for (const district of Object.values(districtsLayout)) {
    bridge(kit, district.x, district.z);
    garden(kit, district);
  }
  const buildings = new Map();
  const overlays = [];
  const hitTargets = [];
  const cube = new THREE.BoxGeometry(1, 1, 1);
  const hitMaterial = new THREE.MeshBasicMaterial({ visible: false });
  const makeButton = (name, className, district, lesson, position, label) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = className;
    button.dataset.district = district;
    button.dataset.lesson = lesson.id;
    button.dataset.active = 'false';
    button.setAttribute('aria-pressed', 'false');
    button.setAttribute('aria-label', label);
    button.title = label;
    button.textContent = name;
    button.addEventListener('click', () => onSelect(lesson.id));
    labels.append(button);
    overlays.push({ button, position });
  };

  for (const district of districts) {
    const palette = districtsLayout[district.id];
    if (!palette || !district.lessons.length) continue;
    const { x, z } = palette;
    makeButton(district.name, 'voxel-district-label', district.id, district.lessons[0],
      new THREE.Vector3(x, .25, z + 11.5), 'Visitar ' + district.name);
    for (const [i, lesson] of district.lessons.entries()) {
      const site = houseSites[i] ?? [0, 4 + (i - houseSites.length) * 3];
      const bx = x + site[0], bz = z + site[1];
      const h = house(kit, bx, bz, i % houseSites.length, palette);
      const anchor = new THREE.Vector3(bx, h + 1.8, bz);
      buildings.set(lesson.id, { anchor, x: bx, z: bz, district: district.id });
      makeButton(String(i + 1), 'voxel-building-label', district.id, lesson, anchor, 'Abrir ' + lesson.title);
      const target = new THREE.Mesh(cube, hitMaterial);
      target.position.set(bx, h / 2, bz);
      target.scale.set(5.6, h, 5.1);
      target.userData.lesson = lesson.id;
      target.updateMatrixWorld();
      hitTargets.push(target);
    }
  }
  scene.add(kit.finalize().group);

  const packetMaterial = new THREE.MeshBasicMaterial({ color: '#ffdd9b' });
  const packet = new THREE.Mesh(cube, packetMaterial);
  packet.scale.setScalar(.78);
  scene.add(packet);
  const selectionMaterial = new THREE.MeshBasicMaterial({ color: '#fff4ba', transparent: true, opacity: .9 });
  const selectedMarker = new THREE.Mesh(cube, selectionMaterial);
  selectedMarker.scale.setScalar(.74);
  selectedMarker.visible = false;
  scene.add(selectedMarker);

  const camera = new THREE.OrthographicCamera(-50, 50, 40, -40, .1, 240);
  const actualTarget = cityTarget.clone();
  const target = cityTarget.clone();
  const projected = new THREE.Vector3();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let bounds, frameId, lastFrame, selected, stage, clock = 0, zoom = 1;
  let azimuth = 0, wantedAzimuth = 0;
  let wantedZoom = 1;
  let routeFrom = [0, 0], routeTo = flowStops.eve, routeStarted = 0;
  let drag, needsRender = true;

  const districtDimensions = new Map();

  function resize() {
    districtDimensions.clear();
    bounds = canvas.getBoundingClientRect();
    const aspect = Math.max(.1, bounds.width / Math.max(1, bounds.height));
    const halfHeight = Math.max(37, 49 / aspect);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(bounds.width, bounds.height, false);
    needsRender = true;
  }

  function syncOverlays() {
    const placed = [];
    const markers = [];
    for (const { button, position } of overlays) {
      projected.copy(position).project(camera);
      const inside = Math.abs(projected.x) < .97 && Math.abs(projected.y) < .97;
      if (button.hidden === inside) button.hidden = !inside;
      if (!inside) continue;

      const x = (projected.x + 1) * bounds.width / 2;
      const y = (1 - projected.y) * bounds.height / 2;
      if (button.classList.contains('voxel-building-label')) {
        markers.push({ button, x, y });
      } else {
        if (!districtDimensions.has(button)) {
          districtDimensions.set(button, [button.offsetWidth, button.offsetHeight]);
        }
        const [width, height] = districtDimensions.get(button);
        placed.push({ x, y, width, height });
        positionButton(button, x, y);
      }
    }

    for (const { button, x, y } of markers) {
      const [dx, dy] = markerOffsets.find(([dx, dy]) => {
        const left = x + dx, top = y + dy;
        return left >= 13 && left <= bounds.width - 13 && top >= 13 && top <= bounds.height - 13
          && placed.every((item) => Math.abs(item.x - left) >= item.width / 2 + 14
            || Math.abs(item.y - top) >= item.height / 2 + 14);
      }) ?? [0, 0];
      const left = x + dx, top = y + dy;
      placed.push({ x: left, y: top, width: 24, height: 24 });
      positionButton(button, left, top);
    }
  }

  function positionButton(button, x, y) {
    const left = x.toFixed(1) + 'px';
    const top = y.toFixed(1) + 'px';
    if (button.style.left !== left) button.style.left = left;
    if (button.style.top !== top) button.style.top = top;
  }

  function frame(now) {
    frameId = requestAnimationFrame(frame);
    const elapsed = Math.min(.08, (now - (lastFrame ?? now)) / 1000);
    const softwareSpeed = elapsed < 1 / 22;
    if (!context && softwareSpeed && lastFrame !== undefined) return;
    lastFrame = now;
    if (!bounds?.width || !bounds.height || document.visibilityState === 'hidden') return;
    const still = motion.matches;
    if (still && !needsRender) return;
    needsRender = false;
    clock += elapsed;
    const smoothing = still ? 1 : 1 - Math.exp(-elapsed * 6);
    actualTarget.lerp(target, smoothing);
    azimuth = THREE.MathUtils.lerp(azimuth, wantedAzimuth, smoothing);
    zoom = THREE.MathUtils.lerp(zoom, wantedZoom, smoothing);
    camera.position.copy(viewOffset).applyAxisAngle(THREE.Object3D.DEFAULT_UP, azimuth).add(actualTarget);
    camera.lookAt(actualTarget);
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();

    const activeHouse = buildings.get(selected);
    selectedMarker.visible = Boolean(activeHouse);
    if (activeHouse) {
      selectedMarker.position.copy(activeHouse.anchor);
      selectedMarker.position.y -= .8 + (still ? 0 : Math.sin(clock * 3) * .22);
      selectedMarker.rotation.y = still ? 0 : clock;
    }
    if (stage) {
      const u = still ? 1 : Math.min(1, (clock - routeStarted) * 1.35);
      const lift = Math.sin(Math.PI * u) * 4;
      packet.position.set(THREE.MathUtils.lerp(routeFrom[0], routeTo[0], u), 4.6 + lift,
        THREE.MathUtils.lerp(routeFrom[1], routeTo[1], u));
      packet.scale.setScalar(1.25 + (still ? 0 : Math.sin(clock * 5) * .2));
    } else {
      const stops = Object.values(flowStops);
      const transit = still ? 0 : (clock * .21) % stops.length;
      const [a, b] = [stops[Math.floor(transit)], stops[(Math.floor(transit) + 1) % stops.length]];
      const progress = transit % 1;
      packet.position.set(THREE.MathUtils.lerp(a[0], b[0], progress), 3.7 + Math.sin(progress * Math.PI) * 2.7,
        THREE.MathUtils.lerp(a[1], b[1], progress));
      packet.scale.setScalar(.78);
    }
    packet.rotation.y = still ? Math.PI / 4 : clock * 1.1;
    renderer.render(scene, camera);
    syncOverlays();
  }

  function highlight() {
    for (const { button } of overlays) {
      const { lesson, district } = button.dataset;
      const active = button.classList.contains('voxel-district-label')
        ? buildings.get(selected)?.district === district
        : selected === lesson;
      button.dataset.active = String(active);
      button.setAttribute('aria-pressed', String(active));
    }
  }

  function select(lessonId) {
    const house = buildings.get(lessonId);
    if (!house) return;
    selected = lessonId;
    target.set(house.x * .48, .45, (house.z - cityTarget.z) * .45 + cityTarget.z);
    wantedZoom = 1.30;
    needsRender = true;
    highlight();
  }

  function overview() {
    selected = undefined;
    wantedZoom = 1;
    wantedAzimuth = 0;
    target.copy(cityTarget);
    needsRender = true;
    highlight();
  }

  function setRoute(stageId) {
    needsRender = true;
    if (!flowStops[stageId]) {
      stage = undefined;
      packetMaterial.color.set('#ffdd9b');
      return;
    }
    const next = flowStops[stageId];
    routeFrom = stageId === 'cli' ? flowStops.eve : [packet.position.x, packet.position.z];
    routeTo = next;
    stage = stageId;
    routeStarted = clock;
    const district = stage === 'eve' ? 'eve' : stage === 'openrag' ? 'openrag' : ['cli', 'review'].includes(stage) ? 'fabrica' : undefined;
    const tint = districtsLayout[district]?.light ?? '#ffe7a2';
    packetMaterial.color.set(tint);
    if (district) {
      target.set(next[0] * .35, .5, (next[1] - cityTarget.z) * .30 + cityTarget.z);
      wantedZoom = 1.15;
    }
  }

  function dragStart(event) {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { x: event.clientX, azimuth: wantedAzimuth, moved: false };
    canvas.setPointerCapture(event.pointerId);
  }
  function dragMove(event) {
    if (!drag || !event.isPrimary) return;
    const offset = event.clientX - drag.x;
    if (Math.abs(offset) > 6) drag.moved = true;
    if (!drag.moved) return;
    canvas.style.cursor = 'grabbing';
    wantedAzimuth = THREE.MathUtils.clamp(drag.azimuth - offset * .0045, -.75, .75);
    needsRender = true;
  }
  function dragEnd(event) {
    if (!drag || !event.isPrimary) return;
    const moved = drag.moved;
    drag = undefined;
    canvas.style.cursor = '';
    if (event.type !== 'pointerup' || moved || !bounds?.width || !bounds.height) return;
    bounds = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(hitTargets)[0];
    if (hit) onSelect(hit.object.userData.lesson);
  }

  const previousTouchAction = canvas.style.touchAction;
  canvas.style.touchAction = 'pan-y';
  function motionChange() { needsRender = true; }
  motion.addEventListener('change', motionChange);
  canvas.addEventListener('pointerdown', dragStart);
  canvas.addEventListener('pointermove', dragMove);
  canvas.addEventListener('pointerup', dragEnd);
  canvas.addEventListener('pointercancel', dragEnd);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();
  frameId = requestAnimationFrame(frame);

  function dispose() {
    observer.disconnect();
    motion.removeEventListener('change', motionChange);
    canvas.style.touchAction = previousTouchAction;
    cancelAnimationFrame(frameId);
    canvas.removeEventListener('pointerdown', dragStart);
    canvas.removeEventListener('pointermove', dragMove);
    canvas.removeEventListener('pointerup', dragEnd);
    canvas.removeEventListener('pointercancel', dragEnd);
    for (const { button } of overlays) button.remove();
    const geometries = new Set([cube]);
    const materials = new Set([hitMaterial]);
    scene.traverse(object => {
      if (!object.isMesh) return;
      geometries.add(object.geometry);
      materials.add(object.material);
    });
    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    renderer.dispose();
  }

  return { select, overview, setRoute, dispose };
}
