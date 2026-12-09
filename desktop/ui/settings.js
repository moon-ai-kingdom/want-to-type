import { drawWhaleOutline } from './walkers.js';

const tauri = window.__TAURI__;

const TYPING_MODES = new Set(['whaleGirl', 'buddies', 'whale', 'flow', 'matrix']);
const PLANT_MODES = new Set(['sakura', 'meadow', 'maple']);

const masterSwitch = document.getElementById('master-switch');
const controlsWrap = document.getElementById('controls-wrap');
const tiles = Array.from(document.querySelectorAll('.effect-tile'));
const posSeg = document.getElementById('pos-seg');
const posBtns = Array.from(posSeg.querySelectorAll('.mac-seg-btn'));

const actionLabel = document.getElementById('action-label');
const actionSingle = document.getElementById('action-single');
const actionBtn = document.getElementById('action-btn');
const actionRain = document.getElementById('action-rain');
const rainSeg = document.getElementById('rain-seg');
const rainBtns = Array.from(rainSeg.querySelectorAll('.mac-seg-btn'));
const lightningBtn = document.getElementById('lightning-btn');
const actionPlant = document.getElementById('action-plant');
const windBtn = document.getElementById('wind-btn');
const regrowBtn = document.getElementById('regrow-btn');

const permDot = document.getElementById('perm-dot');
const permAction = document.getElementById('perm-action');
const permGranted = document.getElementById('perm-granted');
const typingPermPill = document.getElementById('typing-perm-pill');
const typingPermText = document.getElementById('typing-perm-text');
const quitBtn = document.getElementById('quit-btn');

const permModal = document.getElementById('perm-modal');
const permModalDesc = document.getElementById('perm-modal-desc');
const modalOpenSettings = document.getElementById('modal-open-settings');
const modalDemo = document.getElementById('modal-demo');
const modalCancel = document.getElementById('modal-cancel');

const appVersionEl = document.getElementById('app-version');
const updateStatusEl = document.getElementById('update-status');
const updateBtn = document.getElementById('update-btn');
const updateModal = document.getElementById('update-modal');
const updateModalTitle = document.getElementById('update-modal-title');
const updateModalDesc = document.getElementById('update-modal-desc');
const updateProgressWrap = document.getElementById('update-progress-wrap');
const updateProgressFill = document.getElementById('update-progress-fill');
const updateProgressText = document.getElementById('update-progress-text');
const updateInstallBtn = document.getElementById('update-install-btn');
const updateCancelBtn = document.getElementById('update-cancel-btn');

let currentConfig = {
  effect_mode: 'snow',
  dock_anchor: 'above_dock',
  rain_intensity: 'drizzle',
  paused: false,
};

let lastActiveMode = 'snow';
let hasPermission = false;
let availableUpdate = null;
let isCheckingUpdate = false;
let isInstallingUpdate = false;
let statusClearTimer = null;

function prepareCanvas(canvas) {
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(96, Math.round(rect.width || 106));
  const h = Math.max(54, Math.round(rect.height || 60));
  const dpr = Math.min(2, Math.round(window.devicePixelRatio || 1));
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, w, h);
  return { ctx, w, h };
}

function renderWhalePreview() {
  const canvas = document.querySelector('canvas[data-preview="whale"]');
  if (!canvas) return;
  const { ctx, w, h } = prepareCanvas(canvas);

  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
  ctx.beginPath();
  ctx.ellipse(w * 0.45, h + 10, w * 0.65, 18, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
  ctx.beginPath();
  ctx.ellipse(w * 0.55, h + 13, w * 0.65, 18, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  const unit = 1.62;
  ctx.translate(w * 0.52, h * 0.52);
  ctx.scale(-unit, -unit);
  ctx.rotate(0.12);
  ctx.fillStyle = '#4d6bfe';
  ctx.shadowBlur = 2.4;
  ctx.shadowColor = 'rgba(77, 107, 254, 0.2)';
  drawWhaleOutline(ctx, 0.4, 0.45);
  ctx.restore();

  const bubbles = [
    [w * 0.25, h * 0.34, 2.5, 0.55],
    [w * 0.31, h * 0.23, 1.6, 0.45],
    [w * 0.76, h * 0.46, 2.0, 0.42],
  ];
  for (const [bx, by, br, alpha] of bubbles) {
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    ctx.fill();
    ctx.strokeStyle = `rgba(77, 107, 254, ${alpha})`;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }
}

function renderFlowPreview() {
  const canvas = document.querySelector('canvas[data-preview="flow"]');
  if (!canvas) return;
  const { ctx, w, h } = prepareCanvas(canvas);
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, '#131b35');
  bg.addColorStop(1, '#3c3167');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const teal = ctx.createRadialGradient(w * 0.15, h, 2, w * 0.15, h, w * 0.68);
  teal.addColorStop(0, '#2d697b');
  teal.addColorStop(1, 'rgba(45, 105, 123, 0)');
  ctx.fillStyle = teal;
  ctx.fillRect(0, 0, w, h);

  const ground = h - 4;
  const count = 28;
  const bands = Array.from({ length: count }, (_, i) => {
    const u = (i + 0.5) / count;
    const peak1 = Math.exp(-(((u - 0.36) / 0.17) ** 2)) * 0.78;
    const peak2 = Math.exp(-(((u - 0.68) / 0.21) ** 2)) * 0.92;
    return { level: Math.min(0.96, 0.08 + peak1 + peak2) };
  });

  const gradient = ctx.createLinearGradient(0, 0, w, 0);
  ['#5eead4', '#60a5fa', '#a78bfa', '#f472b6', '#fbbf24', '#6ee7b7'].forEach((c, i) =>
    gradient.addColorStop(i / 5, c),
  );

  for (let layer = 2; layer >= 0; layer--) {
    const points = bands.map((b, i) => ({
      x: (w * i) / (bands.length - 1),
      y: ground - b.level * (h * 0.54) * (0.6 + layer * 0.21) * (0.86 + 0.14 * Math.sin(i * 0.35 + layer)),
    }));
    const crest = () => {
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length - 1; i++) {
        ctx.quadraticCurveTo(
          points[i].x,
          points[i].y,
          (points[i].x + points[i + 1].x) / 2,
          (points[i].y + points[i + 1].y) / 2,
        );
      }
      const end = points[points.length - 1];
      ctx.lineTo(end.x, end.y);
    };
    ctx.save();
    crest();
    ctx.lineTo(w, ground);
    ctx.lineTo(0, ground);
    ctx.closePath();
    ctx.globalAlpha = layer === 0 ? 0.22 : 0.1;
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.restore();

    ctx.save();
    crest();
    ctx.strokeStyle = gradient;
    ctx.lineWidth = layer === 0 ? 1.4 : 0.8;
    ctx.globalAlpha = layer === 0 ? 0.92 : 0.45;
    ctx.stroke();
    ctx.restore();
  }
}

function renderMatrixPreview() {
  const canvas = document.querySelector('canvas[data-preview="matrix"]');
  if (!canvas) return;
  const { ctx, w, h } = prepareCanvas(canvas);
  const levels = [0.28, 0.48, 0.72, 0.6, 0.92, 0.74, 0.5, 0.38, 0.62, 0.82, 0.46, 0.26];
  const cols = levels.length;
  const padX = w * 0.1;
  const usableW = w - padX * 2;
  const pitch = usableW / cols;
  const cellWidth = Math.min(5.2, pitch * 0.62);
  const rows = 6;
  const bottom = h - 6;
  const topSpace = h - 16;
  const step = topSpace / rows;

  levels.forEach((level, i) => {
    const x = padX + pitch * (i + 0.5);
    const cells = level * rows;
    for (let row = 0; row < Math.ceil(cells); row++) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, cells - row) * 0.92;
      ctx.fillStyle = `hsl(${165 + (i / cols) * 200} 84% ${65 + row * 2}%)`;
      ctx.fillRect(x - cellWidth / 2, bottom - (row + 1) * step, cellWidth, Math.max(1.5, step * 0.58));
      ctx.restore();
    }
    ctx.save();
    ctx.globalAlpha = Math.min(0.75, level * 2.2);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillRect(x - cellWidth / 2, bottom - Math.min(rows - 0.2, level * rows + 0.35) * step, cellWidth, 1.1);
    ctx.restore();
  });
}

function showPermModal() {
  permModalDesc.textContent = '在系统设置中勾选 WantToType 即可';
  modalOpenSettings.textContent = '前往设置';
  permModal.classList.remove('hidden');
}

function closePermModal() {
  permModal.classList.add('hidden');
}

function formatBytesMB(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function showUpdateStatus(text, isError = false, titleText = '') {
  if (statusClearTimer) {
    clearTimeout(statusClearTimer);
    statusClearTimer = null;
  }
  updateStatusEl.textContent = text;
  updateStatusEl.title = titleText || '';
  updateStatusEl.classList.toggle('is-err', !!isError);
  updateStatusEl.classList.remove('hidden');
  if (!isError) {
    statusClearTimer = setTimeout(() => {
      updateStatusEl.classList.add('hidden');
    }, 4000);
  }
}

function applyAvailableUpdate(info) {
  availableUpdate = info;
  if (statusClearTimer) {
    clearTimeout(statusClearTimer);
    statusClearTimer = null;
  }
  updateStatusEl.classList.add('hidden');
  updateBtn.classList.remove('mac-btn');
  updateBtn.classList.add('mac-btn-primary');
  updateBtn.textContent = `更新至 v${info.version}`;
}

function showUpdateModal() {
  if (!availableUpdate) return;
  updateModalTitle.textContent = `发现新版本 v${availableUpdate.version}`;
  const notes = (availableUpdate.notes || '').trim();
  updateModalDesc.textContent =
    notes || `当前版本 v${availableUpdate.current_version}，可立即下载并重启完成更新。`;
  if (!isInstallingUpdate) {
    updateProgressWrap.classList.add('hidden');
    updateProgressFill.style.width = '0%';
    updateProgressText.textContent = '正在准备下载...';
    updateInstallBtn.disabled = false;
    updateInstallBtn.textContent = '立即更新并重启';
    updateCancelBtn.disabled = false;
  }
  updateModal.classList.remove('hidden');
}

function closeUpdateModal() {
  if (isInstallingUpdate) return;
  updateModal.classList.add('hidden');
}

async function runUpdateCheck(openSheetOnFind = false) {
  if (isCheckingUpdate || isInstallingUpdate) return;
  if (!tauri || !tauri.core) return;
  isCheckingUpdate = true;
  updateBtn.disabled = true;
  updateBtn.textContent = '检查中...';
  updateStatusEl.classList.add('hidden');

  try {
    const res = await tauri.core.invoke('check_for_update');
    if (res && res.available && res.version) {
      applyAvailableUpdate(res);
      if (openSheetOnFind) {
        showUpdateModal();
      }
    } else {
      availableUpdate = null;
      updateBtn.classList.remove('mac-btn-primary');
      updateBtn.classList.add('mac-btn');
      updateBtn.textContent = '检查更新';
      showUpdateStatus('已是最新', false);
    }
  } catch (err) {
    availableUpdate = null;
    updateBtn.classList.remove('mac-btn-primary');
    updateBtn.classList.add('mac-btn');
    updateBtn.textContent = '重试';
    showUpdateStatus('检查失败', true, String(err || ''));
  } finally {
    isCheckingUpdate = false;
    updateBtn.disabled = false;
  }
}

function renderActionRow(selectedMode, rainIntensity) {
  actionSingle.classList.add('hidden');
  actionRain.classList.add('hidden');
  actionPlant.classList.add('hidden');

  if (selectedMode === 'snow') {
    actionLabel.textContent = '积雪';
    actionBtn.textContent = '铲雪车清扫';
    actionSingle.classList.remove('hidden');
  } else if (selectedMode === 'rain') {
    actionLabel.textContent = '雨势';
    const storm = rainIntensity === 'storm';
    rainSeg.dataset.index = storm ? '1' : '0';
    for (const btn of rainBtns) {
      btn.setAttribute('aria-checked', String(btn.dataset.intensity === (storm ? 'storm' : 'drizzle')));
    }
    actionRain.classList.remove('hidden');
  } else if (PLANT_MODES.has(selectedMode)) {
    actionLabel.textContent = '植物';
    actionPlant.classList.remove('hidden');
  } else if (selectedMode === 'glowLine') {
    actionLabel.textContent = '预览';
    actionBtn.textContent = '加速演示';
    actionSingle.classList.remove('hidden');
  } else {
    actionLabel.textContent = '预览';
    actionBtn.textContent = '试看效果';
    actionSingle.classList.remove('hidden');
  }
}

function renderConfig(cfg) {
  if (!cfg) return;
  currentConfig = { ...cfg };
  if (cfg.effect_mode && cfg.effect_mode !== 'none') {
    lastActiveMode = cfg.effect_mode;
  }

  const isEnabled = !cfg.paused && cfg.effect_mode !== 'none';
  masterSwitch.setAttribute('aria-checked', String(isEnabled));
  controlsWrap.classList.toggle('is-paused', !isEnabled);

  const selectedMode = cfg.effect_mode === 'none' ? lastActiveMode : cfg.effect_mode;
  for (const tile of tiles) {
    const active = tile.dataset.mode === selectedMode;
    tile.classList.toggle('is-selected', active);
    tile.setAttribute('aria-checked', String(active));
  }

  const anchorIdx = cfg.dock_anchor === 'screen_bottom' ? 1 : 0;
  posSeg.dataset.index = String(anchorIdx);
  for (const btn of posBtns) {
    btn.setAttribute('aria-checked', String(btn.dataset.anchor === cfg.dock_anchor));
  }

  renderActionRow(selectedMode, cfg.rain_intensity || 'drizzle');
}

function renderPermission(granted) {
  hasPermission = !!granted;
  permDot.classList.toggle('is-ok', hasPermission);
  permAction.classList.toggle('hidden', hasPermission);
  permGranted.classList.toggle('hidden', !hasPermission);

  typingPermPill.classList.toggle('is-ok', hasPermission);
  typingPermPill.classList.toggle('is-warn', !hasPermission);
  typingPermText.textContent = hasPermission ? '已开启输入监控' : '需开启输入监控';

  if (hasPermission) {
    closePermModal();
  }
}

async function savePatch(patch) {
  const next = { ...currentConfig, ...patch };
  renderConfig(next);
  if (!tauri || !tauri.core) return;
  try {
    const saved = await tauri.core.invoke('set_config', { config: next });
    renderConfig(saved);
  } catch (err) {
    console.warn('[want-to-type] set_config failed:', err);
  }
}

masterSwitch.addEventListener('click', () => {
  const currentlyOn = masterSwitch.getAttribute('aria-checked') === 'true';
  if (currentlyOn) {
    savePatch({ paused: true });
  } else {
    const restoreMode = currentConfig.effect_mode === 'none' ? lastActiveMode : currentConfig.effect_mode;
    savePatch({ paused: false, effect_mode: restoreMode || 'snow' });
  }
});

for (const tile of tiles) {
  tile.addEventListener('click', async () => {
    const mode = tile.dataset.mode;
    await savePatch({ effect_mode: mode, paused: false });
    if (TYPING_MODES.has(mode)) {
      if (tauri && tauri.core) {
        try {
          const granted = await tauri.core.invoke('get_permission_status');
          renderPermission(granted);
        } catch (_) {}
      }
      if (!hasPermission) {
        showPermModal();
      }
    }
  });
}

typingPermPill.addEventListener('click', () => {
  if (!hasPermission) showPermModal();
});

for (const btn of posBtns) {
  btn.addEventListener('click', () => {
    savePatch({ dock_anchor: btn.dataset.anchor });
  });
}

for (const btn of rainBtns) {
  btn.addEventListener('click', () => {
    savePatch({ rain_intensity: btn.dataset.intensity });
  });
}

actionBtn.addEventListener('click', () => {
  if (!tauri || !tauri.core) return;
  const cmd = currentConfig.effect_mode === 'snow' ? 'trigger_clear_snow' : 'trigger_demo_typing';
  tauri.core.invoke(cmd).catch(() => {});
});

lightningBtn.addEventListener('click', () => {
  if (tauri && tauri.core) tauri.core.invoke('trigger_lightning').catch(() => {});
});

windBtn.addEventListener('click', () => {
  if (tauri && tauri.core) tauri.core.invoke('trigger_plant_wind').catch(() => {});
});

regrowBtn.addEventListener('click', () => {
  if (tauri && tauri.core) tauri.core.invoke('trigger_plant_regrow').catch(() => {});
});

permAction.addEventListener('click', () => {
  if (tauri && tauri.core) tauri.core.invoke('open_input_monitoring').catch(() => {});
});

modalOpenSettings.addEventListener('click', () => {
  if (tauri && tauri.core) tauri.core.invoke('open_input_monitoring').catch(() => {});
  modalOpenSettings.textContent = '已打开设置';
});

modalDemo.addEventListener('click', () => {
  closePermModal();
  if (tauri && tauri.core) tauri.core.invoke('trigger_demo_typing').catch(() => {});
});

modalCancel.addEventListener('click', closePermModal);

permModal.addEventListener('click', (event) => {
  if (event.target === permModal) closePermModal();
});

updateBtn.addEventListener('click', () => {
  if (availableUpdate) {
    showUpdateModal();
  } else {
    runUpdateCheck(true);
  }
});

updateInstallBtn.addEventListener('click', async () => {
  if (isInstallingUpdate || !tauri || !tauri.core) return;
  isInstallingUpdate = true;
  updateInstallBtn.disabled = true;
  updateInstallBtn.textContent = '正在更新...';
  updateCancelBtn.disabled = true;
  updateProgressWrap.classList.remove('hidden');
  updateProgressFill.style.width = '0%';
  updateProgressText.textContent = '正在准备下载...';

  try {
    await tauri.core.invoke('install_update');
  } catch (err) {
    isInstallingUpdate = false;
    updateInstallBtn.disabled = false;
    updateInstallBtn.textContent = '重试更新';
    updateCancelBtn.disabled = false;
    updateProgressText.textContent = `更新失败：${String(err || '未知错误')}`;
  }
});

updateCancelBtn.addEventListener('click', closeUpdateModal);

updateModal.addEventListener('click', (event) => {
  if (event.target === updateModal) closeUpdateModal();
});

window.addEventListener('contextmenu', (event) => {
  event.preventDefault();
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    if (!permModal.classList.contains('hidden')) {
      closePermModal();
    } else if (!updateModal.classList.contains('hidden')) {
      closeUpdateModal();
    }
  }
});

quitBtn.addEventListener('click', () => {
  if (tauri && tauri.core) tauri.core.invoke('quit_app').catch(() => {});
});

async function init() {
  renderConfig(currentConfig);
  renderPermission(false);
  renderWhalePreview();
  renderFlowPreview();
  renderMatrixPreview();

  if (!tauri || !tauri.core || !tauri.event) return;

  try {
    const [cfg, perm, version] = await Promise.all([
      tauri.core.invoke('get_config'),
      tauri.core.invoke('get_permission_status'),
      tauri.core.invoke('get_app_version'),
    ]);
    renderConfig(cfg);
    renderPermission(perm);
    if (version && appVersionEl) {
      appVersionEl.textContent = `v${version}`;
    }
  } catch (err) {
    console.warn('[want-to-type] settings init failed:', err);
  }

  await tauri.event.listen('config-changed', (event) => {
    renderConfig(event.payload);
  });

  await tauri.event.listen('permission-changed', (event) => {
    renderPermission(!!event.payload);
  });

  await tauri.event.listen('update-available', (event) => {
    if (event.payload && event.payload.available && event.payload.version) {
      applyAvailableUpdate(event.payload);
    }
  });

  await tauri.event.listen('update-progress', (event) => {
    const p = event.payload || {};
    const pct = Math.max(0, Math.min(100, Number(p.percent || 0)));
    updateProgressWrap.classList.remove('hidden');
    updateProgressFill.style.width = `${pct}%`;
    if (p.stage === 'installing') {
      updateProgressText.textContent = '正在校验并安装...';
    } else if (p.stage === 'restarting') {
      updateProgressText.textContent = '安装完成，正在重启...';
    } else if (p.total) {
      updateProgressText.textContent = `下载中 ${pct}% (${formatBytesMB(p.downloaded || 0)} / ${formatBytesMB(p.total)})`;
    } else {
      updateProgressText.textContent = `正在下载更新 ${pct}%...`;
    }
  });

  await tauri.event.listen('trigger-update-check', () => {
    if (availableUpdate) {
      showUpdateModal();
    } else {
      runUpdateCheck(true);
    }
  });
}

init();
