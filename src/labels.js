import * as THREE from 'three';
import { SKILLS } from './data/skills.js';
import { $, el } from './dom.js';

export function createLabels({ sites, layer = $('labels'), onSelect }) {
  const projected = new THREE.Vector3();
  const anchor = new THREE.Vector3();
  const candidates = [];
  const toastEl = $('toast');

  let cachedToastBottom = 0;
  let lastToastMeasure = 0;
  let lastPlayer = null;

  const boxes = sites.map((site) => ({
    site,
    minX: site.x - 2,
    maxX: site.x + 2,
    minZ: site.z - 2,
    maxZ: site.z + 2,
    top: site.h,
  }));

  function hiddenBy(from, to, own) {
    for (const box of boxes) {
      if (box.site === own) continue;
      let t0 = 0;
      let t1 = 1;
      let hit = true;
      for (const [o, d, min, max] of [
        [from.x, to.x - from.x, box.minX, box.maxX],
        [from.y, to.y - from.y, 0, box.top],
        [from.z, to.z - from.z, box.minZ, box.maxZ],
      ]) {
        if (Math.abs(d) < 1e-6) {
          if (o < min || o > max) {
            hit = false;
            break;
          }
          continue;
        }
        const a = (min - o) / d;
        const b = (max - o) / d;
        t0 = Math.max(t0, Math.min(a, b));
        t1 = Math.min(t1, Math.max(a, b));
        if (t0 > t1) {
          hit = false;
          break;
        }
      }
      if (hit) return true;
    }
    return false;
  }

  function getToastBottom(now) {
    if (!toastEl || toastEl.hidden || !toastEl.classList.contains('show')) {
      cachedToastBottom = 0;
      return 0;
    }
    if (now - lastToastMeasure > 120) {
      lastToastMeasure = now;
      const style = getComputedStyle(toastEl);
      cachedToastBottom =
        style.display !== 'none' && style.visibility !== 'hidden' && Number(style.opacity) > 0.05
          ? toastEl.getBoundingClientRect().bottom
          : 0;
    }
    return cachedToastBottom;
  }

  const labels = sites.map((site) => {
    const node = el('button', 'site-label ' + site.funciona, site.id);
    node.type = 'button';
    node.style.setProperty('--c', site.color);
    node.title = SKILLS[site.id]?.pt || site.id;
    node.addEventListener('click', () => onSelect?.(site.id));
    layer.append(node);
    return {
      site,
      node,
      width: site.id.length * 6.2 + 34,
      position: new THREE.Vector3(site.x, site.h, site.z),
    };
  });

  function nearestPoi() {
    const source = lastPlayer;
    if (!source) return null;
    let best = null;
    let distance = Infinity;
    for (const site of sites) {
      const d = Math.hypot(source.x - site.x, source.z - site.z);
      if (d < distance) {
        distance = d;
        best = site.id;
      }
    }
    return distance < 9 ? best : null;
  }

  function frame({ camera, mode, player, width, height, intro, current }) {
    lastPlayer = mode === 'walk' ? player : null;
    if (!layer.classList.contains('ready')) layer.classList.add('ready');
    // Dentro da casa os rótulos da vila não fazem sentido.
    layer.hidden = mode === 'room';
    if (mode === 'room') return;

    candidates.length = 0;
    const focusId = mode === 'walk' ? nearestPoi() : null;
    const focusFloor = Math.max(175, getToastBottom(performance.now()) + 34);

    for (const item of labels) {
      const { site, node } = item;
      anchor.set(site.x, site.h + 2.3, site.z);
      projected.copy(anchor).project(camera);
      const distance = camera.position.distanceTo(item.position);
      const front = projected.z < 1 && projected.z > -1 && Math.abs(projected.x) < 1.05;
      const focus = front && site.id === focusId;
      const visible =
        front &&
        distance < 78 &&
        (focus ||
          (Math.abs(projected.y) < 1.05 &&
            (site.id === current || !hiddenBy(camera.position, anchor, site))));
      const x = (projected.x * 0.5 + 0.5) * width;
      let y = (-projected.y * 0.5 + 0.5) * height;
      if (focus) y = Math.min(Math.max(y, focusFloor), height - 110);

      const half = item.width / 2;
      const inside =
        x - half > 10 &&
        x + half < width - 10 &&
        y - 26 > 96 &&
        y < height - 96 &&
        !(
          intro &&
          x + half > intro.left &&
          x - half < intro.right &&
          y > intro.top &&
          y - 26 < intro.bottom
        );
      if (!visible || !inside) {
        if (node.style.display !== 'none') node.style.display = 'none';
        continue;
      }
      candidates.push({ item, x, y, distance, focus });
    }

    candidates.sort((a, b) => a.distance - b.distance);
    const placed = [];
    for (const { item, x, y, distance, focus } of candidates) {
      const { site, node } = item;
      const rect = {
        x1: x - item.width / 2,
        x2: x + item.width / 2,
        y1: y - 24,
        y2: y,
      };
      const overlaps = placed.some(
        (p) => !(rect.x2 < p.x1 || rect.x1 > p.x2 || rect.y2 < p.y1 || rect.y1 > p.y2)
      );
      if (overlaps && site.id !== current && !focus) {
        if (node.style.display !== 'none') node.style.display = 'none';
        continue;
      }
      placed.push(rect);
      node.style.display = '';
      node.style.transform =
        'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) translate(-50%,-100%)';
      node.style.opacity = String(Math.max(0.3, Math.min(1, (78 - distance) / 30)));
      node.classList.toggle('current', current === site.id);
    }
  }

  return {
    frame,
    nearestPoi,
  };
}
