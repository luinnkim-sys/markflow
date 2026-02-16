const outputEl = document.getElementById('output');
const tokenInput = document.getElementById('tokenInput');
const dryRunInput = document.getElementById('dryRunInput');
const scopeSelect = document.getElementById('scopeSelect');
const excludedFoldersInput = document.getElementById('excludedFoldersInput');
const runBtn = document.getElementById('runBtn');
const undoBtn = document.getElementById('undoBtn');
const saveTokenBtn = document.getElementById('saveTokenBtn');
const saveSettingsBtn = document.getElementById('saveSettingsBtn');
const clearLockBtn = document.getElementById('clearLockBtn');
const statusText = document.getElementById('statusText');
const statusCount = document.getElementById('statusCount');
const progressBar = document.getElementById('progressBar');

function sendMessage(message) {
  return new Promise((resolve) => chrome.runtime.sendMessage(message, resolve));
}

function render(data) {
  outputEl.textContent = JSON.stringify(data, null, 2);
}

function renderStatus(status, lock) {
  const state = status?.state || 'idle';
  const mode = status?.mode ? ` (${status.mode})` : '';
  const processed = Number.isFinite(Number(status?.processed)) ? Number(status.processed) : 0;
  const total = Number.isFinite(Number(status?.total)) ? Number(status.total) : 0;
  const percentage = total > 0 ? Math.min(100, Math.floor((processed / total) * 100)) : 0;

  if (state === 'running') {
    statusText.textContent = `상태: 실행 중${mode} - ${status?.message || ''}`;
  } else {
    statusText.textContent = `상태: 대기${lock?.startedAt ? ' (잠금 잔류 가능)' : ''}${mode}`;
  }
  statusCount.textContent = `${processed} / ${total}`;
  progressBar.style.width = `${percentage}%`;

  const running = state === 'running';
  runBtn.disabled = running;
  undoBtn.disabled = running;
}

async function refreshReport() {
  const data = await sendMessage({ type: 'GET_LAST_REPORT' });
  tokenInput.value = data?.localSharedToken || '';
  scopeSelect.value = data?.runScope || 'inbox-only';
  excludedFoldersInput.value = Array.isArray(data?.excludedFolderNames) ? data.excludedFolderNames.join(', ') : '';
  renderStatus(data?.runStatus || null, null);
  render({
    lastRunReport: data?.lastRunReport || null,
    lastUndoReport: data?.lastUndoReport || null
  });
}

async function refreshStatus() {
  const data = await sendMessage({ type: 'GET_RUN_STATUS' });
  renderStatus(data?.runStatus || null, data?.runLock || null);
}

function getExcludedFolderNames() {
  return excludedFoldersInput.value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

saveTokenBtn.addEventListener('click', async () => {
  const token = tokenInput.value.trim();
  const result = await sendMessage({ type: 'SET_TOKEN', token });
  render({ message: result?.ok ? '토큰 저장 완료' : '토큰 저장 실패', result });
  await refreshReport();
});

saveSettingsBtn.addEventListener('click', async () => {
  const result = await sendMessage({
    type: 'SET_RUN_SETTINGS',
    scope: scopeSelect.value,
    excludedFolderNames: getExcludedFolderNames()
  });
  render({ message: result?.ok ? '실행 설정 저장 완료' : '실행 설정 저장 실패', result });
  await refreshReport();
});

runBtn.addEventListener('click', async () => {
  runBtn.disabled = true;
  try {
    const report = await sendMessage({
      type: 'RUN_NOW',
      dryRun: dryRunInput.checked,
      scope: scopeSelect.value,
      excludedFolderNames: getExcludedFolderNames()
    });
    render(report);
  } finally {
    runBtn.disabled = false;
  }
});

undoBtn.addEventListener('click', async () => {
  undoBtn.disabled = true;
  try {
    const result = await sendMessage({ type: 'UNDO_LAST' });
    render(result);
  } finally {
    undoBtn.disabled = false;
  }
});

clearLockBtn.addEventListener('click', async () => {
  const result = await sendMessage({ type: 'CLEAR_RUN_LOCK' });
  render({ message: result?.ok ? '잠금 해제 완료' : '잠금 해제 실패', result });
  await refreshReport();
  await refreshStatus();
});

refreshReport();
refreshStatus();
setInterval(refreshStatus, 1000);
