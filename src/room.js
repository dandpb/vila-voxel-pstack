import {createVoxelKit} from './voxel-kit.js';
import {SKILLS, BLOCOS} from './data/skills.js';
import {exemplosDe} from './data/exemplos.js';
import {videoDe} from './data/videos.js';

/**
 * Sala de uma skill: o que a casa guarda por dentro.
 * Três painéis na parede do fundo (quando usar, exemplo, com quem conversa), três pedestais
 * no chão com os passos do exemplo e um pequeno robô que caminha de um pedestal ao outro.
 * O texto dos painéis é desenhado em canvas, então muda junto com o exemplo.
 */
const PX = 128; // pixels por metro nos painéis
const STEP_TIME = 6; // segundos entre um passo e outro
const SPOTS = [-3.7, 0, 3.7];
const STATUS = {
  sim: 'Funciona no MiniMax Code',
  parcial: 'Funciona em parte',
  nao: 'Não funciona aqui'
};

function palette(THREE, hex) {
  const base = new THREE.Color(hex), hsl = {};
  base.getHSL(hsl);
  const clamp = v => Math.min(1, Math.max(0, v));
  const tone = (dh, ds, dl) => '#' + new THREE.Color()
    .setHSL((hsl.h + dh + 1) % 1, clamp(hsl.s + ds), clamp(hsl.l + dl)).getHexString();
  return {
    base: tone(0, 0, 0), light: tone(0, -0.04, 0.16), dark: tone(0, 0.02, -0.12),
    deep: tone(0.04, 0.04, -0.26), accent: tone(0.09, 0.12, 0.14),
    pad: tone(0.02, -0.24, 0.24), tint: tone(0, -0.3, 0.02), wall: tone(0, -0.34, 0.1)
  };
}

function wrap(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  for (const word of String(text || '').split(/\s+/).filter(Boolean)) {
    const test = line ? line + ' ' + word : word;
    if (line && ctx.measureText(test).width > maxWidth) { lines.push(line); line = word; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function createRoom(THREE, id, { software = false, reducedMotion = false } = {}) {
  const skill = SKILLS[id];
  if (!skill) throw new Error('Skill sem dados: ' + id);
  const block = BLOCOS.find(b => b.id === skill.cluster);
  const pal = palette(THREE, block?.cor || '#e0a33e');
  const exemplos = exemplosDe(id);
  const FONT = getComputedStyle(document.body).fontFamily;

  // Casca da sala: piso, três paredes e os pedestais dos passos.
  const kit = createVoxelKit(THREE, {name: 'Sala ' + id});
  kit.box(0, -.06, 0, 14.4, .12, 10.4, pal.pad, {role: 'paving'});
  kit.box(0, 3.6, -5.2, 14.8, 7.2, .4, pal.wall, {role: 'structure'});
  kit.box(-7.2, 3.6, 0, .4, 7.2, 10.4, pal.wall, {role: 'structure'});
  kit.box(7.2, 3.6, 0, .4, 7.2, 10.4, pal.wall, {role: 'structure'});
  kit.box(0, .2, -4.94, 14, .4, .12, pal.deep, {role: 'structure'});
  kit.box(-6.94, .2, 0, .12, .4, 10, pal.deep, {role: 'structure'});
  kit.box(6.94, .2, 0, .12, .4, 10, pal.deep, {role: 'structure'});
  for (const x of SPOTS) {
    kit.box(x, .2, -1.6, 3.2, .4, 1.5, pal.dark, {role: 'structure'});
    kit.box(x, .45, -1.6, 3.0, .1, 1.3, pal.light, {role: 'structure'});
  }
  // Um tapete liga os pedestais e mostra o caminho do robô.
  kit.box(0, .02, -.85, 10.4, .05, .9, pal.tint, {role: 'paving'});
  const group = new THREE.Group();
  group.name = 'Sala de ' + id;
  group.add(kit.finalize().group);

  const disposables = [];
  function panel(w, h, draw) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(w * PX);
    canvas.height = Math.round(h * PX);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    const material = new THREE.MeshBasicMaterial({map: texture, transparent: true, toneMapped: false});
    material.userData.softwareColor = new THREE.Color('#14312d');
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    mesh.userData.voxelRole = 'detail';
    mesh.userData.voxelPreserve = true;
    disposables.push(texture, material, mesh.geometry);
    group.add(mesh);
    return {mesh, canvas, ctx: canvas.getContext('2d'), w: canvas.width, h: canvas.height, draw};
  }
  const repaint = p => { p.draw(p.ctx, p.w, p.h); p.mesh.material.map.needsUpdate = true; };

  const ink = (ctx, size, weight = 400) => { ctx.font = weight + ' ' + size + 'px ' + FONT; };
  const text = (ctx, value, x, y, maxWidth, lineHeight, maxLines = 99) => {
    const lines = wrap(ctx, value, maxWidth).slice(0, maxLines);
    lines.forEach((line, i) => ctx.fillText(line, x, y + i * lineHeight));
    return y + lines.length * lineHeight;
  };

  const videoInfo = videoDe(id);
  const panelW = videoInfo ? 3.45 : 4.3;
  const panelXs = videoInfo ? [-5.05, -1.4, 2.25] : [-4.6, 0, 4.6];

  const banner = panel(11.4, 1.1, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    roundRect(ctx, 2, 2, w - 4, h - 4, 26);
    ctx.fillStyle = 'rgba(17,44,40,.94)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = pal.base; ctx.stroke();
    ctx.textBaseline = 'middle';
    let size = 46;
    do { ink(ctx, size, 700); size -= 2; } while (ctx.measureText(skill.id).width > w - 90 && size > 22);
    ctx.fillStyle = '#fff8e8';
    ctx.fillText(skill.id, 40, h / 2 - 16);
    ink(ctx, 24, 500);
    ctx.fillStyle = pal.light;
    ctx.fillText((block?.icone || '') + ' ' + (block?.nome || '') + ' · ' + STATUS[skill.funciona], 40, h / 2 + 28);
  });
  banner.mesh.position.set(0, 5.75, -4.96);

  const quando = panel(panelW, 3.1, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    roundRect(ctx, 2, 2, w - 4, h - 4, 22);
    ctx.fillStyle = 'rgba(17,44,40,.94)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.stroke();
    ctx.textBaseline = 'alphabetic';
    ink(ctx, 22, 700); ctx.fillStyle = pal.accent;
    ctx.fillText('QUANDO USAR', 30, 48);
    let y = 84;
    const allTriggers = skill.gatilho || [];
    const triggers = allTriggers.slice(0, 3);
    if (!triggers.length) { ink(ctx, 24); ctx.fillStyle = 'rgba(255,248,232,.7)'; ctx.fillText('Sem gatilho registrado.', 30, y); y += 36; }
    const maxPillW = w - 60;
    const maxTextW = maxPillW - 30;
    for (const trigger of triggers) {
      // Sem corte: reduz a fonte ou quebra em 2 linhas para caber dentro da pílula em painéis estreitos.
      let size = 20;
      do { ink(ctx, size, 500); size--; } while (ctx.measureText(trigger).width > maxTextW && size >= 13);
      if (ctx.measureText(trigger).width <= maxTextW) {
        const width = ctx.measureText(trigger).width + 30;
        roundRect(ctx, 30, y - 26, width, 38, 19);
        ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.fill();
        ctx.fillStyle = '#fff8e8';
        ctx.fillText(trigger, 45, y, maxTextW);
        y += 46;
      } else {
        const lines = wrap(ctx, trigger, maxTextW).slice(0, 2);
        if (lines.length === 1) {
          // Token único sem espaços (ex.: /principle-separate-before-serializing-shared-state): reduz até caber.
          let fit = 13;
          while (fit > 9 && ctx.measureText(trigger).width > maxTextW) { fit--; ink(ctx, fit, 500); }
          const width = Math.min(maxPillW, ctx.measureText(trigger).width + 30);
          roundRect(ctx, 30, y - 26, width, 38, 19);
          ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.fill();
          ctx.fillStyle = '#fff8e8';
          ctx.fillText(trigger, 45, y, maxTextW);
          y += 46;
        } else {
          const pillW = Math.min(maxPillW, Math.max(...lines.map(l => ctx.measureText(l).width)) + 30);
          roundRect(ctx, 30, y - 22, pillW, 18 + lines.length * 18, 16);
          ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.fill();
          ctx.fillStyle = '#fff8e8';
          lines.forEach((l, idx) => ctx.fillText(l, 45, y + idx * 18, maxTextW));
          y += 26 + lines.length * 18;
        }
      }
    }
    if (allTriggers.length > triggers.length) {
      ink(ctx, 18); ctx.fillStyle = 'rgba(255,248,232,.6)';
      ctx.fillText('+' + (allTriggers.length - triggers.length) + ' no cartão', 30, y);
    }
    if (skill.funciona !== 'sim') {
      y += 8;
      ink(ctx, 20, 700); ctx.fillStyle = skill.funciona === 'nao' ? '#ff8f7d' : '#f0c463';
      ctx.fillText(skill.funciona === 'nao' ? 'POR QUE NÃO FUNCIONA AQUI' : 'O QUE NÃO SE APLICA AQUI', 30, y);
      y += 30;
      ink(ctx, 20); ctx.fillStyle = 'rgba(255,248,232,.86)';
      text(ctx, skill.motivo || (skill.cursor_only || []).join('; '), 30, y, w - 60, 26, 4);
    }
  });
  quando.mesh.position.set(panelXs[0], 3.55, -4.96);

  const conversa = panel(panelW, 3.1, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    roundRect(ctx, 2, 2, w - 4, h - 4, 22);
    ctx.fillStyle = 'rgba(17,44,40,.94)'; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.stroke();
    ctx.textBaseline = 'alphabetic';
    ink(ctx, 22, 700); ctx.fillStyle = pal.accent;
    ctx.fillText('COM QUEM CONVERSA', 30, 48);
    const column = (title, list, y) => {
      ink(ctx, 19, 700); ctx.fillStyle = 'rgba(255,248,232,.6)';
      ctx.fillText(title, 30, y);
      y += 28;
      ink(ctx, 18, 500);
      if (!list.length) { ctx.fillStyle = 'rgba(255,248,232,.55)'; ctx.fillText('nenhuma', 30, y); return y + 30; }
      const shown = list.slice(0, 3);
      for (const other of shown) {
        const label = '• ' + other;
        let sz = 18;
        ink(ctx, sz, 500);
        while (sz > 13 && ctx.measureText(label).width > w - 54) {
          sz -= 1;
          ink(ctx, sz, 500);
        }
        ctx.fillStyle = pal.light;
        ctx.fillText(label, 30, y, w - 54);
        y += 26;
      }
      if (list.length > shown.length) {
        ink(ctx, 17); ctx.fillStyle = 'rgba(255,248,232,.6)';
        ctx.fillText('+' + (list.length - shown.length) + ' no cartão', 30, y);
        y += 24;
      }
      return y + 12;
    };
    let y = column('USA OU CHAMA', skill.chama || [], 86);
    column('É USADA POR', skill.chamado_por || [], y + 6);
  });
  conversa.mesh.position.set(panelXs[2], 3.55, -4.96);

  const exemplo = panel(panelW, 3.1, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    roundRect(ctx, 2, 2, w - 4, h - 4, 22);
    ctx.fillStyle = 'rgba(17,44,40,.94)'; ctx.fill();
    ctx.lineWidth = 3; ctx.strokeStyle = pal.base; ctx.stroke();
    ctx.textBaseline = 'alphabetic';
    const item = exemplos[state.example];
    if (!item) {
      ink(ctx, 24, 700); ctx.fillStyle = pal.accent;
      ctx.fillText('EXEMPLOS DE USO', 30, 48);
      ink(ctx, 22); ctx.fillStyle = 'rgba(255,248,232,.8)';
      text(ctx, 'Esta skill ainda não tem exemplos escritos.', 30, 90, w - 60, 30, 3);
      return;
    }
    ink(ctx, 20, 700); ctx.fillStyle = pal.accent;
    ctx.fillText('EXEMPLO ' + (state.example + 1) + ' DE ' + exemplos.length, 30, 46);
    let titleSize = 30;
    ink(ctx, titleSize, 700);
    while (titleSize > 20 && wrap(ctx, item.titulo, w - 60).length > 2) {
      titleSize -= 2;
      ink(ctx, titleSize, 700);
    }
    ctx.fillStyle = '#fff8e8';
    const y = text(ctx, item.titulo, 30, 86, w - 60, titleSize + 5, 2);
    // O contexto acompanha os passos; quando eles terminam, o resultado toma o lugar.
    if (state.step >= 3) {
      ctx.fillStyle = 'rgba(255,255,255,.22)';
      ctx.fillRect(30, y + 2, w - 60, 2);
      ink(ctx, 20, 700); ctx.fillStyle = pal.accent;
      ctx.fillText('RESULTADO', 30, y + 34);
      ink(ctx, 22); ctx.fillStyle = '#fff8e8';
      text(ctx, item.resultado, 30, y + 66, w - 60, 29, 5);
    } else {
      ink(ctx, 21); ctx.fillStyle = 'rgba(255,248,232,.82)';
      text(ctx, item.contexto, 30, y + 8, w - 60, 27, 5);
    }
  });
  exemplo.mesh.position.set(panelXs[1], 3.55, -4.96);

  const plaques = SPOTS.map((x, i) => {
    const p = panel(3.0, 1.45, (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      roundRect(ctx, 2, 2, w - 4, h - 4, 20);
      ctx.fillStyle = 'rgba(17,44,40,.95)'; ctx.fill();
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,.2)'; ctx.stroke();
      ctx.beginPath(); ctx.arc(46, 48, 28, 0, Math.PI * 2);
      ctx.fillStyle = pal.base; ctx.fill();
      ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
      ink(ctx, 30, 700); ctx.fillStyle = '#17302b';
      ctx.fillText(String(i + 1), 46, 50);
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      const item = exemplos[state.example];
      const step = item?.passos?.[i];
      ink(ctx, 23, 500); ctx.fillStyle = '#fff8e8';
      if (step) text(ctx, step, 88, 44, w - 112, 29, 5);
      else { ctx.fillStyle = 'rgba(255,248,232,.5)'; ctx.fillText('—', 88, 46); }
    });
    p.mesh.position.set(x, 1.7, -1.75);
    p.mesh.rotation.x = -0.25;
    const frame = new THREE.Mesh(
      new THREE.PlaneGeometry(3.16, 1.61),
      new THREE.MeshBasicMaterial({color: pal.accent, transparent: true, opacity: .12, toneMapped: false})
    );
    frame.position.set(x, 1.7, -1.78);
    frame.rotation.x = -0.25;
    frame.userData.voxelRole = 'glow';
    frame.userData.voxelPreserve = true;
    disposables.push(frame.geometry, frame.material);
    group.add(frame);
    return {...p, frame};
  });

  // Robô que caminha entre os pedestais.
  const bot = new THREE.Group();
  const part = (w, h, d, color, x, y, z) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({color, roughness: .7}));
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    disposables.push(mesh.geometry, mesh.material);
    bot.add(mesh);
    return mesh;
  };
  part(.62, .58, .44, pal.base, 0, .78, 0);
  part(.5, .4, .44, '#fff3dc', 0, 1.28, 0);
  part(.1, .1, .06, '#17302b', -.12, 1.3, .22);
  part(.1, .1, .06, '#17302b', .12, 1.3, .22);
  const legL = part(.2, .48, .22, '#33443f', -.16, .24, 0);
  const legR = part(.2, .48, .22, '#33443f', .16, .24, 0);
  // Baixo o bastante para não tapar o texto da placa que está atrás dele.
  bot.scale.setScalar(.68);
  bot.position.set(SPOTS[0], 0, -.85);
  group.add(bot);

  // Tela vertical 9:16 montada na parede do fundo quando a skill possui vídeo curto.
  let videoCtrl = null;
  let onVideoLoaded = null, onVideoError = null;
  if (videoInfo) {
    const totem = new THREE.Group();
    totem.position.set(5.35, 3.68, -4.84);
    const tBox = (w, h, d, color, x, y, z, role = 'structure') => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({color, roughness: .78}));
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      m.userData.voxelRole = role;
      m.userData.voxelPreserve = true;
      disposables.push(m.geometry, m.material);
      totem.add(m);
      return m;
    };
    // Moldura voxel vertical (tela 9:16: 1.44 m x 2.56 m, abaixo do banner e acima do pedestal 3)
    tBox(1.62, 2.74, .16, '#142624', 0, 0, -.04);
    tBox(1.72, 2.84, .08, pal.accent, 0, 0, -.09, 'glow');

    // Capa inicial (também usada no fallback de erro ou modo software sem desperdício de rede)
    const coverCv = document.createElement('canvas');
    coverCv.width = 540; coverCv.height = 960;
    const cctx = coverCv.getContext('2d');
    const coverTex = new THREE.CanvasTexture(coverCv);
    coverTex.colorSpace = THREE.SRGBColorSpace;
    const drawCover = (statusText) => {
      cctx.fillStyle = '#14312d'; cctx.fillRect(0, 0, 540, 960);
      cctx.strokeStyle = pal.accent; cctx.lineWidth = 10; cctx.strokeRect(14, 14, 512, 932);
      cctx.beginPath(); cctx.arc(270, 390, 82, 0, Math.PI * 2);
      cctx.fillStyle = pal.base; cctx.fill();
      cctx.fillStyle = '#17302b';
      cctx.beginPath(); cctx.moveTo(246, 352); cctx.lineTo(312, 390); cctx.lineTo(246, 428); cctx.closePath(); cctx.fill();
      cctx.fillStyle = '#fff8e8'; cctx.textAlign = 'center'; cctx.textBaseline = 'middle';
      cctx.font = '700 32px ' + FONT;
      const titleLines = wrap(cctx, videoInfo.title || skill.id, 440).slice(0, 3);
      titleLines.forEach((l, i) => cctx.fillText(l, 270, 540 + i * 44));
      cctx.font = '600 24px ' + FONT; cctx.fillStyle = pal.light;
      cctx.fillText(statusText, 270, 740);
      coverTex.needsUpdate = true;
    };
    drawCover(software || reducedMotion ? 'Clique para assistir' : 'Carregando vídeo…');

    const screenMat = new THREE.MeshBasicMaterial({map: coverTex, toneMapped: false});
    screenMat.userData.softwareColor = new THREE.Color('#183530');
    const screenGeo = new THREE.PlaneGeometry(1.44, 2.56);
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 0, .06);
    screenMesh.userData.voxelRole = 'detail';
    screenMesh.userData.voxelPreserve = true;
    disposables.push(coverTex, screenMat, screenGeo);
    totem.add(screenMesh);

    let videoEl = null, videoTex = null;
    if (!software) {
      videoEl = document.createElement('video');
      videoEl.crossOrigin = 'anonymous';
      videoEl.loop = true;
      videoEl.muted = true;
      videoEl.playsInline = true;
      videoEl.preload = 'metadata';
      videoEl.src = videoInfo.src;
      videoTex = new THREE.VideoTexture(videoEl);
      videoTex.colorSpace = THREE.SRGBColorSpace;
      videoTex.minFilter = THREE.LinearFilter;
      videoTex.magFilter = THREE.LinearFilter;
      disposables.push(videoTex);

      onVideoLoaded = () => {
        screenMat.map = videoTex;
        screenMat.needsUpdate = true;
      };
      onVideoError = () => {
        drawCover('Vídeo indisponível');
        screenMat.map = coverTex;
        screenMat.needsUpdate = true;
      };
      videoEl.addEventListener('loadeddata', onVideoLoaded);
      videoEl.addEventListener('error', onVideoError);
      if (!reducedMotion) videoEl.play().catch(() => {});
    }

    // Etiqueta na base da moldura (sem encostar no banner do topo)
    const badgeCv = document.createElement('canvas');
    badgeCv.width = 480; badgeCv.height = 84;
    const bctx = badgeCv.getContext('2d');
    bctx.fillStyle = '#14312d'; bctx.fillRect(0, 0, 480, 84);
    bctx.strokeStyle = pal.accent; bctx.lineWidth = 6; bctx.strokeRect(4, 4, 472, 76);
    bctx.fillStyle = '#fff8e8'; bctx.font = '700 30px ' + FONT; bctx.textAlign = 'center'; bctx.textBaseline = 'middle';
    bctx.fillText('▶ VÍDEO 9:16 · CLIQUE', 240, 44);
    const badgeTex = new THREE.CanvasTexture(badgeCv);
    badgeTex.colorSpace = THREE.SRGBColorSpace;
    const badgeMat = new THREE.MeshBasicMaterial({map: badgeTex, toneMapped: false});
    badgeMat.userData.softwareColor = new THREE.Color('#14312d');
    const badgeGeo = new THREE.PlaneGeometry(1.60, .28);
    const badgeMesh = new THREE.Mesh(badgeGeo, badgeMat);
    badgeMesh.position.set(0, -1.58, .06);
    badgeMesh.userData.voxelRole = 'detail';
    badgeMesh.userData.voxelPreserve = true;
    disposables.push(badgeTex, badgeMat, badgeGeo);
    totem.add(badgeMesh);

    group.add(totem);
    videoCtrl = {
      info: videoInfo,
      element: videoEl,
      mesh: totem,
      play() { if (videoEl && !reducedMotion) videoEl.play().catch(() => {}); },
      pause() { videoEl?.pause(); },
    };
  }

  const state = {example: 0, step: 0, timer: 0, auto: true, botX: SPOTS[0]};
  function refresh() {
    repaint(exemplo);
    for (const plaque of plaques) repaint(plaque);
  }
  function next() {
    if (!exemplos.length) return;
    if (state.step < 3) state.step++;
    else { state.example = (state.example + 1) % exemplos.length; state.step = 0; }
    state.timer = 0;
    refresh();
  }
  function prev() {
    if (!exemplos.length) return;
    if (state.step > 0) state.step--;
    else { state.example = (state.example - 1 + exemplos.length) % exemplos.length; state.step = 3; }
    state.timer = 0;
    refresh();
  }
  function goTo(example, step = 0) {
    if (!exemplos.length) return;
    state.example = Math.min(exemplos.length - 1, Math.max(0, example));
    state.step = Math.min(3, Math.max(0, step));
    state.timer = 0;
    refresh();
  }
  function setAuto(on) { state.auto = !!on; state.timer = 0; }

  // Os painéis fixos são pintados uma vez; o do exemplo e as placas mudam a cada passo.
  for (const p of [banner, quando, conversa]) repaint(p);
  refresh();

  return {
    group,
    id,
    video: videoCtrl,
    camera: {position: [0, 3.9, 7.6], target: [0, 2.4, -2], fov: 50},
    get example() { return state.example; },
    get step() { return state.step; },
    get auto() { return state.auto; },
    get total() { return exemplos.length; },
    get item() { return exemplos[state.example] || null; },
    next, prev, goTo, setAuto,
    update(time, dt, camera) {
      if (state.auto && exemplos.length) {
        state.timer += dt;
        if (state.timer >= STEP_TIME) next();
      }
      const target = SPOTS[Math.min(state.step, 2)];
      const delta = target - state.botX;
      state.botX += delta * Math.min(1, dt * 2.6);
      const moving = Math.abs(delta) > .05;
      bot.position.set(state.botX, moving ? Math.abs(Math.sin(time * 9)) * .09 : Math.sin(time * 2.2) * .03, -.85);
      legL.rotation.x = moving ? Math.sin(time * 9) * .6 : 0;
      legR.rotation.x = moving ? -Math.sin(time * 9) * .6 : 0;
      plaques.forEach((plaque, i) => {
        const goal = !exemplos.length ? .12 : i === state.step ? 1 : i < state.step ? .5 : .12;
        plaque.frame.material.opacity += (goal - plaque.frame.material.opacity) * Math.min(1, dt * 6);
      });
      if (camera) {
        camera.position.set(Math.sin(time * .22) * .45, 3.9 + Math.sin(time * .31) * .08, 7.6);
        camera.lookAt(0, 2.4, -2);
      }
    },
    dispose() {
      if (videoCtrl?.element) {
        if (onVideoLoaded) videoCtrl.element.removeEventListener('loadeddata', onVideoLoaded);
        if (onVideoError) videoCtrl.element.removeEventListener('error', onVideoError);
        videoCtrl.pause();
        videoCtrl.element.removeAttribute('src');
        videoCtrl.element.load();
      }
      for (const item of disposables) item.dispose?.();
      group.traverse(object => {
        if (object.isInstancedMesh) { object.geometry.dispose(); object.material.dispose(); }
      });
    }
  };
}
