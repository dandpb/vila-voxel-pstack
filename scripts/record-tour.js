async () => {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  while (!window.__VOXEL_EXPLORER__ || !window.__VOXEL_EXPLORER__.state.loaded) await wait(100);
  document.querySelector('button[data-mode="tour"]').click();
  await wait(80);
  const st0 = window.__VOXEL_EXPLORER__.state;
  if (st0.mode !== 'tour' || st0.tourTime > 0.6) return {started: false, mode: st0.mode, t: st0.tourTime};
  const src = document.querySelector('#world');
  const W = 1280, H = 720;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const mime = 'video/webm;codecs=vp9';
  const rec = new MediaRecorder(cv.captureStream(30), {mimeType: mime, videoBitsPerSecond: 2400000});
  const chunks = [];
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  rec.onstop = async () => {
    const blob = new Blob(chunks, {type: mime});
    const buf = new Uint8Array(await blob.arrayBuffer());
    let bin = '';
    for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
    window.__rec = {done: true, size: buf.length, b64: btoa(bin), frames: window.__recFrames || 0, seconds: (performance.now() - started) / 1000};
  };
  delete window.__rec;
  const sx = W / src.clientWidth, sy = H / src.clientHeight;
  const UI = 'Inter, ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
  const rr = (x, y, w, h, r) => {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  };
  const put = (t, x, y, font, color, align, spacing) => {
    ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align || 'left'; ctx.textBaseline = 'alphabetic';
    if ('letterSpacing' in ctx) ctx.letterSpacing = spacing || '0px';
    ctx.fillText(t, x, y);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  };
  const measure = (t, font, spacing) => {
    ctx.font = font;
    if ('letterSpacing' in ctx) ctx.letterSpacing = spacing || '0px';
    const w = ctx.measureText(t).width;
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
    return w;
  };
  const wrapLines = (t, maxW) => {
    const out = []; let line = '';
    for (const word of String(t).split(/\s+/)) {
      const test = line ? line + ' ' + word : word;
      if (line && ctx.measureText(test).width > maxW) { out.push(line); line = word; } else line = test;
    }
    if (line) out.push(line);
    return out;
  };
  const rectOf = el => { const r = el.getBoundingClientRect(); return {x: r.left * sx, y: r.top * sy, w: r.width * sx, h: r.height * sy}; };
  const lineRects = el => {
    const rg = document.createRange(); rg.selectNodeContents(el);
    return [...rg.getClientRects()].filter(r => r.width > 1 && r.height > 1).map(r => ({x: r.left * sx, y: r.top * sy, w: r.width * sx, h: r.height * sy}));
  };
  const base = (r, size) => r.y + (r.h - size) / 2 + size * .8;
  const shown = el => !!el && getComputedStyle(el).display !== 'none' && getComputedStyle(el).visibility !== 'hidden';
  function draw() {
    ctx.globalAlpha = 1;
    ctx.drawImage(src, 0, 0, W, H);
    for (const n of document.querySelectorAll('.site-label')) {
      if (!shown(n)) continue;
      const r = rectOf(n);
      const color = (n.style.getPropertyValue('--c') || '#e0a33e').trim();
      const current = n.classList.contains('current');
      ctx.globalAlpha = Math.max(.3, Math.min(1, Number(n.style.opacity || 1)));
      rr(r.x, r.y, r.w, r.h, r.h / 2);
      ctx.fillStyle = current ? '#f1d6a2' : (n.classList.contains('nao') ? '#4a221dd9' : '#14342fd9');
      ctx.fill();
      ctx.lineWidth = 1; ctx.strokeStyle = current ? '#f1d6a2' : '#ffffff2e'; ctx.stroke();
      ctx.fillStyle = n.classList.contains('nao') ? '#e04b3a' : color;
      ctx.beginPath(); ctx.arc(r.x + 12, r.y + r.h / 2, 3, 0, 6.2832); ctx.fill();
      if (n.classList.contains('parcial')) { ctx.lineWidth = 2; ctx.strokeStyle = '#e8b33e55'; ctx.beginPath(); ctx.arc(r.x + 12, r.y + r.h / 2, 5, 0, 6.2832); ctx.stroke(); }
      put(n.textContent, r.x + 21, r.y + r.h / 2 + 3.5, '10px ' + UI, current ? '#173331' : '#fff8e8');
    }
    ctx.globalAlpha = 1;
    const identity = document.querySelector('.identity');
    if (shown(identity)) {
      const r = rectOf(identity);
      rr(r.x, r.y, r.w, r.h, 7); ctx.fillStyle = '#173c3acc'; ctx.fill();
      const crest = document.querySelector('.crest'), brand = document.querySelector('#place-brand'), sub = document.querySelector('#place-subtitle');
      let x = r.x + 12;
      if (shown(crest)) { put(crest.textContent, x, r.y + r.h / 2 + 13, '40px Georgia, serif', '#eacf9b'); x += 40; }
      put(brand.textContent, x, r.y + r.h / 2 + 4, '600 23px Georgia, serif', '#fff8e8', 'left', '2.3px');
      put(sub.textContent, x, r.y + r.h / 2 + 18, '600 7px ' + UI, '#fff8e8', 'left', '1.6px');
    }
    for (const b of document.querySelectorAll('.top-actions .tool')) {
      if (!shown(b)) continue;
      const r = rectOf(b);
      rr(r.x, r.y, r.w, r.h, r.h / 2); ctx.fillStyle = '#173c3acc'; ctx.fill();
      ctx.lineWidth = 1; ctx.strokeStyle = '#ffffff30'; ctx.stroke();
      const icon = b.querySelector('span'), label = b.querySelector('.tool-label');
      let x = r.x + 14;
      if (icon) { put(icon.textContent, x, r.y + r.h / 2 + 7, '20px ' + UI, '#fff8e8'); x += 26; }
      if (label && shown(label)) put(label.textContent, x, r.y + r.h / 2 + 4, '12px ' + UI, '#fff8e8');
    }
    const title = document.querySelector('.tour-title');
    if (shown(title)) {
      const alpha = Number(getComputedStyle(title).opacity || 1);
      if (alpha > .01) {
        const r = rectOf(title);
        ctx.globalAlpha = alpha;
        const gx0 = r.x - 128 * sx, gx1 = r.x + r.w + 110 * sx, gy0 = r.y - 110 * sy, gy1 = r.y + r.h + 100 * sy;
        const Wb = gx1 - gx0, Hb = gy1 - gy0;
        ctx.save();
        ctx.translate(gx0 + .33 * Wb, gy0 + .65 * Hb);
        ctx.scale(.4556 * Wb, .442 * Hb);
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
        grad.addColorStop(0, 'rgba(23,51,48,0.667)'); grad.addColorStop(.68, 'rgba(23,51,48,0)'); grad.addColorStop(1, 'rgba(23,51,48,0)');
        ctx.fillStyle = grad; ctx.beginPath(); ctx.arc(0, 0, 1.25, 0, 6.2832); ctx.fill();
        ctx.restore();
        const line = document.querySelector('.location-line'), kicker = document.querySelector('#intro-kicker');
        if (shown(line)) { const lr = rectOf(line); ctx.fillStyle = '#ffe7b7'; ctx.fillRect(lr.x, lr.y + lr.h / 2, 27, 1); }
        if (shown(kicker)) { const kr = rectOf(kicker); put(kicker.textContent, kr.x, base(kr, 10), '600 10px ' + UI, '#ffe7b7', 'left', '2px'); }
        const h1 = document.querySelector('#intro-title');
        if (shown(h1)) {
          const rects = lineRects(h1), texts = h1.innerText.split('\n');
          rects.forEach((rect, i) => { if (texts[i] !== undefined) put(texts[i], rect.x, base(rect, 46), '400 46px Georgia, "Times New Roman", serif', '#fffaf0'); });
        }
        const desc = document.querySelector('#intro-description');
        if (shown(desc)) {
          const rects = lineRects(desc), dr = rectOf(desc);
          ctx.font = '14px ' + UI;
          const texts = wrapLines(desc.textContent, dr.w);
          rects.forEach((rect, i) => { if (texts[i] !== undefined) put(texts[i], rect.x, base(rect, 14), '14px ' + UI, 'rgba(255,243,223,0.867)'); });
        }
        const enter = document.querySelector('#enter');
        if (shown(enter)) {
          const b = rectOf(enter);
          rr(b.x, b.y, b.w, b.h, 5); ctx.fillStyle = 'rgb(241,214,162)'; ctx.fill();
          const label = document.querySelector('#enter-label');
          put(label ? label.textContent : '', b.x + 22, b.y + b.h / 2 + 5, '650 13px ' + UI, 'rgb(32,56,50)');
          put('↗', b.x + b.w - 34, b.y + b.h / 2 + 6, '400 18px ' + UI, 'rgb(32,56,50)');
        }
        const videoBtn = document.querySelector('#video-open');
        if (shown(videoBtn)) {
          const b = rectOf(videoBtn);
          rr(b.x, b.y, b.w, b.h, 5); ctx.fillStyle = 'rgba(25,56,48,0.85)'; ctx.fill();
          put(videoBtn.textContent.trim(), b.x + 14, b.y + b.h / 2 + 4, '12px ' + UI, 'rgb(255,243,220)');
        }
        const hint = document.querySelector('.enter-hint');
        if (shown(hint)) { const hr = rectOf(hint); put(hint.textContent.trim(), hr.x, base(hr, 10), '10px ' + UI, 'rgba(255,245,227,0.69)'); }
        ctx.globalAlpha = 1;
      }
    }
    const caption = document.querySelector('.cinematic-caption');
    if (shown(caption)) {
      const num = document.querySelector('#chapter-number'), kicker = document.querySelector('#chapter-kicker'), name = document.querySelector('#chapter-title');
      const r = rectOf(caption), right = r.x + r.w, bottom = r.y + r.h;
      const titleW = measure(name.textContent, '400 23px Georgia, serif');
      const kickerW = measure(kicker.textContent, '600 8px ' + UI, '1.6px');
      const blockW = Math.max(titleW, kickerW);
      put(name.textContent, right, bottom - 2, '400 23px Georgia, serif', '#fff', 'right');
      put(kicker.textContent, right, bottom - 32, '600 8px ' + UI, '#ffe4b0', 'right', '1.6px');
      ctx.fillStyle = '#ffffff50'; ctx.fillRect(right - blockW - 22, r.y + 2, 1, r.h - 4);
      put(num.textContent, right - blockW - 36, bottom - 6, '11px ' + UI, '#fff1d5b0', 'right', '1.1px');
    }
    const progress = document.querySelector('#tour-progress');
    if (shown(progress)) {
      const track = progress.querySelector('.track'), fill = document.querySelector('#progress-fill'), time = document.querySelector('#tour-time'), pause = document.querySelector('#tour-pause');
      if (shown(pause)) { const b = rectOf(pause); ctx.beginPath(); ctx.arc(b.x + b.w / 2, b.y + b.h / 2, b.w / 2, 0, 6.2832); ctx.fillStyle = '#173c3a88'; ctx.fill(); ctx.lineWidth = 1; ctx.strokeStyle = '#ffffff30'; ctx.stroke(); put(pause.textContent.trim(), b.x + b.w / 2, b.y + b.h / 2 + 4, '12px ' + UI, '#fff8e8', 'center'); }
      if (shown(track)) { const t = rectOf(track); ctx.fillStyle = '#ffffff40'; ctx.fillRect(t.x, t.y + t.h / 2 - 1, t.w, 2); ctx.fillStyle = '#ffe3a9'; ctx.fillRect(t.x, t.y + t.h / 2 - 1, t.w * (Number(fill.style.width.replace('%', '')) || 0) / 100, 2); }
      if (shown(time)) { const t = rectOf(time); put(time.textContent, t.x + t.w / 2, t.y + t.h / 2 + 4, '10px ' + UI, '#fff3dd', 'center'); }
    }
    for (const b of document.querySelectorAll('.mode-switch button')) {
      if (!shown(b)) continue;
      const r = rectOf(b), on = b.getAttribute('aria-pressed') === 'true';
      rr(r.x, r.y, r.w, r.h, 5); ctx.fillStyle = on ? '#e9ce9c' : 'transparent'; ctx.fill();
      const span = b.querySelector('span');
      put(span ? span.textContent : '', r.x + 16, r.y + r.h / 2 + 6, '20px ' + UI, on ? '#213b34' : '#f5ecdae0');
      put(b.textContent.replace(span ? span.textContent : '', '').trim(), r.x + 38, r.y + r.h / 2 + 4, '12px ' + UI, on ? '#213b34' : '#f5ecdae0');
    }
  }
  const started = performance.now();
  window.__recFrames = 0;
  function loop() {
    const st = window.__VOXEL_EXPLORER__ && window.__VOXEL_EXPLORER__.state;
    if (!st || st.mode !== 'tour' || performance.now() - started > 150000) { draw(); rec.stop(); return; }
    draw();
    window.__recFrames++ ;
    requestAnimationFrame(loop);
  }
  rec.start(1000);
  requestAnimationFrame(loop);
  return {started: true, mime, tourTime: st0.tourTime};
}