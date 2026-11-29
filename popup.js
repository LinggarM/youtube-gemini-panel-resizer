const MODES = [
  { id: 'normal', label: '📏 Normal', desc: 'Default YouTube' },
  { id: 'wide', label: '↔ Wide', desc: '600px' },
  { id: 'xwide', label: '⟷ Extra Wide', desc: '800px' },
  { id: 'max', label: '⛶ Maximize', desc: '50% lebar layar' },
  { id: 'full', label: '⊞ Full Screen', desc: '100% Layar Penuh' }
];

const container = document.getElementById('modes');

function render(active) {
  container.innerHTML = '';
  MODES.forEach(m => {
    const btn = document.createElement('button');
    btn.innerHTML = `<strong>${m.label}</strong><br><small style="opacity:0.7">${m.desc}</small>`;
    if (m.id === active) btn.classList.add('active');
    btn.onclick = () => chrome.storage.local.set({ geminiMode: m.id });
    container.appendChild(btn);
  });
}

chrome.storage.local.get(['geminiMode'], (res) => render(res.geminiMode || 'normal'));
chrome.storage.onChanged.addListener(() => {
  chrome.storage.local.get(['geminiMode'], (res) => render(res.geminiMode || 'normal'));
});