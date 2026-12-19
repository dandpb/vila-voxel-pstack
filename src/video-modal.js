import { $, el } from './dom.js';

export const TOUR_VIDEO = {
  src: './passeio.webm',
  title: 'O passeio pela vila',
  note: 'Gravação da própria vila: o passeio guiado com os rótulos dos prédios. Na página você também vê o cartão de cada skill e o mapa de interações.',
  aspect: '16/9',
};

export function createVideoModal({
  modal = $('video-modal'),
  video = $('tour-video'),
  titleEl = $('video-title'),
  noteEl = $('video-note'),
  closeBtn = $('video-close'),
  comicsEl = $('video-comics'),
} = {}) {
  let onCloseCallback = null;
  let lastFocus = null;

  function renderComics(comics) {
    if (!comicsEl) return;
    comicsEl.replaceChildren();
    if (!Array.isArray(comics) || !comics.length) {
      comicsEl.hidden = true;
      return;
    }
    const grid = el('div', 'video-comics-grid');
    for (const comic of comics) {
      const link = el('a', 'video-comic-card');
      link.href = comic.src;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      const img = el('img');
      img.src = comic.src;
      img.alt = comic.title;
      img.loading = 'lazy';
      const caption = el('span', 'video-comic-caption', `${comic.title} · ${comic.genre}`);
      link.append(img, caption);
      grid.append(link);
    }
    comicsEl.append(el('h3', 'video-comics-title', 'Páginas das HQs (clique para abrir em tamanho real)'), grid);
    comicsEl.hidden = false;
  }

  function open(cfg = TOUR_VIDEO, { onClose = null } = {}) {
    onCloseCallback = onClose;
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const targetSrc = cfg.src || TOUR_VIDEO.src;
    const sameSrc = video.getAttribute('src') === targetSrc;
    if (cfg.poster) video.setAttribute('poster', cfg.poster);
    else video.removeAttribute('poster');
    if (!sameSrc || video.error) {
      video.setAttribute('src', targetSrc);
      video.load();
    } else if (video.readyState > 0) {
      video.currentTime = 0;
    }
    if (titleEl) titleEl.textContent = cfg.title || TOUR_VIDEO.title;
    if (noteEl) noteEl.textContent = cfg.note || TOUR_VIDEO.note;
    renderComics(cfg.comics);
    modal.classList.toggle('portrait', cfg.aspect === '9/16');
    modal.hidden = false;
    closeBtn?.focus();
    video.play().catch(() => {});
  }

  function close() {
    video.pause();
    modal.hidden = true;
    const cb = onCloseCallback;
    const restore = lastFocus;
    onCloseCallback = null;
    lastFocus = null;
    if (restore?.isConnected) restore.focus();
    if (cb) cb();
  }

  function trapFocus(e) {
    if (!modal.contains(document.activeElement)) {
      e.preventDefault();
      closeBtn?.focus();
    }
  }

  modal.querySelector('[data-focus-sentinel="start"]')?.addEventListener('focus', () => {
    if (!modal.hidden) video.focus();
  });
  modal.querySelector('[data-focus-sentinel="end"]')?.addEventListener('focus', () => {
    if (!modal.hidden) closeBtn?.focus();
  });
  closeBtn?.addEventListener('click', close);
  modal.addEventListener('click', (event) => {
    if (event.target === modal) close();
  });
  video.addEventListener('error', () => {
    if (!modal.hidden && noteEl) {
      noteEl.textContent = 'Não foi possível carregar este vídeo. Verifique sua conexão ou tente novamente.';
    }
  });

  return {
    open,
    close,
    trapFocus,
    isOpen: () => !modal.hidden,
  };
}
