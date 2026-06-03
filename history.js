function renderHistory() {
  const list = document.getElementById('historyList');
  const count = document.getElementById('historyCount');
  const history = getHistory();

  if (history.length === 0) {
    count.textContent = '0 diagnoses';
    list.innerHTML = `
      <div class="empty-state">
        <div class="icon">📋</div>
        <p>No diagnosis history yet.</p>
        <p style="margin-top:0.5rem;"><a href="diagnose.html">Run your first diagnosis →</a></p>
      </div>`;
    return;
  }

  count.textContent = `${history.length} diagnosis${history.length !== 1 ? 'es' : ''} saved`;

  const deviceIcons = {
    motor: '🔧', transformer: '🔌', generator: '⚡',
    appliance: '🏠', industrial: '🏭', wiring: '🔋'
  };

  list.innerHTML = history.map(item => `
    <div class="history-item" onclick="showDetail(${item.id})">
      <div class="history-icon">${deviceIcons[item.device] || '⚙'}</div>
      <div class="history-info">
        <h4>${item.fault}</h4>
        <p>${item.device.charAt(0).toUpperCase() + item.device.slice(1)} · ${item.symptoms ? item.symptoms.slice(0, 3).join(', ') : 'No symptoms logged'}${item.symptoms && item.symptoms.length > 3 ? ' +' + (item.symptoms.length - 3) + ' more' : ''}</p>
      </div>
      <div class="severity-dot ${item.severity}"></div>
      <div class="history-date">${item.date}</div>
    </div>
  `).join('');
}

function showDetail(id) {
  const history = getHistory();
  const item = history.find(h => h.id === id);
  if (!item) return;

  const severityLabel = { critical: '🔴 Critical', moderate: '🟡 Moderate', minor: '🟢 Minor' };
  const modal = document.getElementById('historyModal');
  const content = document.getElementById('modalContent');

  content.innerHTML = `
    <div class="fault-badge ${item.severity}" style="margin-bottom:0.8rem;">${severityLabel[item.severity] || item.severity}</div>
    <div class="fault-title" style="font-family:var(--font-mono);font-size:1.1rem;margin-bottom:0.3rem;">${item.fault}</div>
    <div style="font-size:0.8rem;color:var(--text2);margin-bottom:1.2rem;font-family:var(--font-mono);">${item.date}</div>
    ${item.result?.description ? `<p style="font-size:0.88rem;color:var(--text2);margin-bottom:1.2rem;line-height:1.6;">${item.result.description}</p>` : ''}
    ${item.symptoms && item.symptoms.length > 0 ? `
      <div class="section-sep" style="margin-top:0">// Symptoms Reported</div>
      <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:1.2rem;">
        ${item.symptoms.map(s => `<span class="tag tag-amber">${s}</span>`).join('')}
      </div>` : ''}
    ${item.result?.fixes ? `
      <div class="section-sep">// Fix Steps</div>
      <ul class="fix-steps">
        ${item.result.fixes.map((f, i) => `<li><span class="step-dot">${i + 1}</span><span>${f}</span></li>`).join('')}
      </ul>` : ''}
    ${item.result?.safetyWarning ? `<div class="safety-box" style="margin-top:1rem;">${item.result.safetyWarning}</div>` : ''}
    <div style="display:flex;gap:0.8rem;margin-top:1.5rem;">
      <button class="btn btn-outline" style="flex:1;" onclick="closeModal()">Close</button>
      <button class="btn btn-danger" style="flex:1;font-size:0.85rem;" onclick="deleteItem(${id})">Delete</button>
    </div>
  `;

  modal.style.display = 'flex';
}

function closeModal() {
  document.getElementById('historyModal').style.display = 'none';
}

function deleteItem(id) {
  let history = getHistory();
  history = history.filter(h => h.id !== id);
  localStorage.setItem('electrofault_history', JSON.stringify(history));
  closeModal();
  renderHistory();
}

function clearHistory() {
  if (confirm('Clear all diagnosis history? This cannot be undone.')) {
    localStorage.removeItem('electrofault_history');
    renderHistory();
  }
}

document.getElementById('historyModal').addEventListener('click', function (e) {
  if (e.target === this) closeModal();
});

renderHistory();
