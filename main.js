document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
  }

  const params = new URLSearchParams(window.location.search);
  const device = params.get('device');
  if (device && document.getElementById('deviceCategory')) {
    document.getElementById('deviceCategory').value = device;
    if (typeof updateSymptoms === 'function') updateSymptoms();
  }
});

function saveToHistory(entry) {
  const history = JSON.parse(localStorage.getItem('electrofault_history') || '[]');
  entry.id = Date.now();
  entry.date = new Date().toLocaleString();
  history.unshift(entry);
  if (history.length > 50) history.pop();
  localStorage.setItem('electrofault_history', JSON.stringify(history));
}

function getHistory() {
  return JSON.parse(localStorage.getItem('electrofault_history') || '[]');
}
