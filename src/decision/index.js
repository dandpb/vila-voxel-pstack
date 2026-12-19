import {
  DEFAULT_MODEL,
  MEDIA_LIMITS,
  detectMediaBlockType,
  checkServerStatus,
} from '../decision-lab.js';
import { readFileAsBase64 } from './helpers.js';
import { setupRouterTab } from './router-tab.js';
import { setupPrinciplesTab } from './principles-tab.js';
import { setupCompareTab } from './compare-tab.js';
import { setupCustomTab } from './custom-tab.js';

const SESSION_KEY_STORAGE = 'vila_gemini_api_key';

export function initDecisionUI({ root, actions = {} }) {
  const $ = (id) => root.querySelector(`#${id}`) || document.getElementById(id);

  const modelSelect = $('decision-model');
  const connStatus = $('decision-conn-status');
  const keyToggle = $('decision-key-toggle');
  const keyBar = $('decision-key-bar');
  const keyInput = $('decision-api-key');
  const keySaveBtn = $('decision-key-save');
  const keyClearBtn = $('decision-key-clear');

  const fileInput = $('decision-file');
  const captureBtn = $('decision-capture-3d');
  const resSelect = $('decision-resolution');
  const attachPill = $('decision-attachment-pill');
  const attachName = $('decision-attachment-name');
  const attachRemove = $('decision-attachment-remove');

  const tabs = [...root.querySelectorAll('.decision-tab')];
  const panes = [...root.querySelectorAll('.decision-pane')];

  let serverAvailable = false;
  let attachment = null;

  function getApiKey() {
    try {
      return sessionStorage.getItem(SESSION_KEY_STORAGE) || '';
    } catch {
      return '';
    }
  }

  function setApiKey(val) {
    try {
      if (val) sessionStorage.setItem(SESSION_KEY_STORAGE, val);
      else sessionStorage.removeItem(SESSION_KEY_STORAGE);
    } catch {
      // ignore storage failure in restricted contexts
    }
  }

  function updateConnectionStatus() {
    const hasKey = Boolean(getApiKey().trim());
    if (hasKey) {
      connStatus.dataset.state = 'ready';
      connStatus.textContent = 'Chave BYOK ativa (direto do navegador)';
    } else if (serverAvailable) {
      connStatus.dataset.state = 'ready';
      connStatus.textContent = 'Proxy local ativo (GEMINI_API_KEY)';
    } else {
      connStatus.dataset.state = 'missing';
      connStatus.textContent = 'Sem chave no servidor — informe sua chave BYOK';
    }
  }

  async function refreshStatus() {
    const status = await checkServerStatus();
    serverAvailable = status.available;
    updateConnectionStatus();
  }

  const initialKey = getApiKey();
  if (initialKey) keyInput.value = initialKey;
  refreshStatus();

  keyToggle.addEventListener('click', () => {
    const opening = keyBar.hidden;
    keyBar.hidden = !opening;
    keyToggle.setAttribute('aria-expanded', String(opening));
    if (opening) keyInput.focus();
  });

  keySaveBtn.addEventListener('click', () => {
    const val = keyInput.value.trim();
    setApiKey(val);
    updateConnectionStatus();
    if (val) {
      keyBar.hidden = true;
      keyToggle.setAttribute('aria-expanded', 'false');
      actions.toast?.('Chave API salva nesta sessão.');
    }
  });

  keyClearBtn.addEventListener('click', () => {
    keyInput.value = '';
    setApiKey('');
    updateConnectionStatus();
    actions.toast?.('Chave API removida da sessão.');
  });

  function syncAttachmentUI() {
    const ultraOpt = resSelect.querySelector('option[value="ultra_high"]');
    if (!attachment) {
      attachPill.hidden = true;
      attachName.textContent = '';
      resSelect.disabled = false;
      if (ultraOpt) ultraOpt.disabled = false;
      return;
    }

    const blockType = detectMediaBlockType(attachment.mimeType);
    attachPill.hidden = false;
    attachName.textContent = `${attachment.name} (${blockType || attachment.mimeType})`;
    if (ultraOpt) ultraOpt.disabled = blockType !== 'image';
    if (blockType !== 'image' && resSelect.value === 'ultra_high') {
      resSelect.value = 'high';
    }
    resSelect.disabled = blockType === 'audio';
  }

  fileInput.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    fileInput.value = '';
    if (!file) return;
    if (file.size > MEDIA_LIMITS.maxClientBytes) {
      actions.toast?.('Arquivo acima de 15 MB. Escolha um arquivo menor.');
      return;
    }
    const mimeType = file.type || (file.name.toLowerCase().endsWith('.pdf') ? 'application/pdf' : '');
    if (!detectMediaBlockType(mimeType)) {
      actions.toast?.(`Formato não suportado: ${mimeType || file.name}`);
      return;
    }
    try {
      const data = await readFileAsBase64(file);
      attachment = { data, mimeType, name: file.name, resolution: resSelect.value };
      syncAttachmentUI();
    } catch (err) {
      actions.toast?.(err.message);
    }
  });

  captureBtn.addEventListener('click', () => {
    const snap = actions.captureSceneSnapshot?.();
    if (!snap) {
      actions.toast?.('Não foi possível capturar o canvas 3D.');
      return;
    }
    attachment = {
      data: snap.data,
      mimeType: snap.mimeType,
      name: snap.name || 'cena-vila-3d.jpg',
      resolution: resSelect.value,
    };
    syncAttachmentUI();
    actions.toast?.('Cena 3D capturada como anexo multimodal.');
  });

  resSelect.addEventListener('change', () => {
    if (attachment) attachment.resolution = resSelect.value;
  });

  attachRemove.addEventListener('click', () => {
    attachment = null;
    syncAttachmentUI();
  });

  function setActiveTab(tabName) {
    for (const btn of tabs) {
      const isMatch = btn.dataset.tab === tabName;
      btn.setAttribute('aria-selected', String(isMatch));
      btn.classList.toggle('active', isMatch);
    }
    for (const pane of panes) {
      pane.hidden = pane.dataset.pane !== tabName;
    }
  }

  function setTab(tabName) {
    if (['router', 'principles', 'compare', 'playground'].includes(tabName)) {
      setActiveTab(tabName);
    }
  }

  for (const btn of tabs) {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  }

  const ctx = {
    $,
    actions,
    getModel: () => modelSelect.value || DEFAULT_MODEL,
    getApiKey,
    getAttachment: () => (attachment ? { ...attachment, resolution: resSelect.value } : null),
  };

  setupRouterTab(ctx);
  setupPrinciplesTab(ctx);
  setupCompareTab(ctx);
  setupCustomTab(ctx);

  return {
    setTab,
    refreshStatus,
  };
}
