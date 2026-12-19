import { SKILLS, BLOCOS, ARESTAS } from './data/skills.js';
import { DECISION_VIDEO, TRACETOON_VIDEO } from './data/videos.js';
import { $ } from './dom.js';
import { createVideoModal, TOUR_VIDEO } from './video-modal.js';
import { createLabels } from './labels.js';
import { createSkillCard } from './skill-card.js';
import { createSkillsList } from './skills-list.js';
import { createGraphView } from './graph-view.js';

export function createPresentation({ world, overlays, actions }) {
  const { setMode, toast, hideToast, enterRoom, captureSceneSnapshot } = actions;
  const sites = world.skillSites || [];
  const siteById = Object.fromEntries(sites.map((s) => [s.id, s]));
  const blockById = Object.fromEntries(BLOCOS.map((b) => [b.id, b]));
  const poiById = Object.fromEntries((world.pois || []).map((p) => [p.id, p]));
  const edges = ARESTAS.filter((e) => siteById[e.de] && siteById[e.para]);
  const decisionPanel = $('decision-panel');

  let decisionUI = null;
  let decisionLoading = null;

  const videoModal = createVideoModal();

  function goToSkill(id) {
    const poi = poiById[id];
    const skill = SKILLS[id];
    if (!poi || !skill) return;
    const block = blockById[skill.cluster];
    setMode('walk', poi);
    toast(skill.id + ' · ' + (block?.nome || ''));
  }

  const skillCard = createSkillCard({
    sites,
    edges,
    poiById,
    onSelect: (id) => overlays.open('card', id),
    onClose: () => overlays.close('card'),
    onEnterRoom: (id) => enterRoom?.(id),
    onOpenGraph: (id) => overlays.open('graph', id),
    onOpenVideo: (cfg) => videoModal.open(cfg),
    onGoToSkill: goToSkill,
  });

  const skillsList = createSkillsList({
    onSelect: (id) => {
      const poi = poiById[id];
      if (poi) setMode('walk', poi);
      overlays.open('card', id);
    },
    onClose: () => overlays.close('skills'),
  });

  const graphView = createGraphView({
    edges,
    linkButton: (id) => skillCard.linkButton(id),
    onOpenCard: (id) => overlays.open('card', id),
    onClose: () => overlays.close('graph'),
  });

  const labels = createLabels({
    sites,
    onSelect: (id) => overlays.open('card', id),
  });

  async function ensureDecisionUI() {
    if (decisionUI) return decisionUI;
    if (!decisionLoading) {
      decisionLoading = import('./decision/index.js')
        .then((mod) => {
          decisionUI = mod.initDecisionUI({
            root: decisionPanel,
            actions: {
              openCard: (id) => overlays.open('card', id),
              goToSkill,
              openGraphWithHighlight: (ids) => {
                overlays.open('graph', Array.isArray(ids) ? ids[0] : undefined);
                graphView.openHighlight(ids);
              },
              closeDecision: () => overlays.close('decision'),
              captureSceneSnapshot,
              toast,
            },
          });
          return decisionUI;
        })
        .catch((err) => {
          decisionLoading = null;
          toast('Erro ao carregar módulo Gemini Decision: ' + (err?.message || String(err)));
          throw err;
        });
    }
    return decisionLoading;
  }

  overlays.register('card', {
    open: (id) => skillCard.open(id),
    close: () => skillCard.close(),
  });
  overlays.register('skills', {
    open: () => {
      hideToast?.();
      skillsList.open();
    },
    close: () => skillsList.close(),
  });
  overlays.register('graph', {
    open: (focusId) => {
      hideToast?.();
      graphView.open(focusId);
    },
    close: () => graphView.close(),
  });
  overlays.register('decision', {
    open: (initialTab = null) => {
      if (!decisionPanel) return;
      hideToast?.();
      decisionPanel.hidden = false;
      $('decision-toggle')?.setAttribute('aria-expanded', 'true');
      ensureDecisionUI()
        .then((ui) => {
          if (initialTab) ui.setTab?.(initialTab);
          ui.refreshStatus?.();
        })
        .catch(() => {
          // Toast already surfaced in ensureDecisionUI
        });
    },
    close: () => {
      if (!decisionPanel) return;
      decisionPanel.hidden = true;
      $('decision-toggle')?.setAttribute('aria-expanded', 'false');
    },
  });

  $('skills-toggle')?.addEventListener('click', () => overlays.toggle('skills'));
  $('graph-toggle')?.addEventListener('click', () => overlays.toggle('graph', skillCard.current));
  $('decision-toggle')?.addEventListener('click', () => overlays.toggle('decision'));
  $('decision-close')?.addEventListener('click', () => overlays.close('decision'));
  decisionPanel?.addEventListener('click', (event) => {
    if (event.target === decisionPanel) overlays.close('decision');
  });
  $('graph-decision-open')?.addEventListener('click', () => overlays.open('decision', 'router'));
  $('decision-video-open')?.addEventListener('click', () => videoModal.open(DECISION_VIDEO));
  $('tracetoon-open')?.addEventListener('click', () => videoModal.open(TRACETOON_VIDEO));
  $('video-open')?.addEventListener('click', () => videoModal.open(TOUR_VIDEO));
  $('location-chip')?.addEventListener('click', () => {
    const nearest = labels.nearestPoi();
    if (nearest) overlays.open('card', nearest);
  });

  return {
    frame: (args) => labels.frame({ ...args, current: skillCard.current }),
    openVideo: (cfg, opts) => videoModal.open(cfg, opts),
    closeVideo: () => videoModal.close(),
    trapVideoFocus: (e) => videoModal.trapFocus(e),
    isVideoOpen: () => videoModal.isOpen(),
    get current() {
      return skillCard.current;
    },
    get nearest() {
      return labels.nearestPoi();
    },
  };
}
