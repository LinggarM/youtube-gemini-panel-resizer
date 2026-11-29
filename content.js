(() => {
  const MODES = ['normal', 'wide', 'xwide', 'max', 'full'];
  const MODE_LABELS = { 
    normal: 'Normal', 
    wide: 'Wide (600px)', 
    xwide: 'Extra Wide (800px)', 
    max: 'Maximize (50vw)',
    full: 'Full Screen (100%)' 
  };
  let currentMode = 'normal';

  // Load saved mode
  chrome.storage.local.get(['geminiMode'], (res) => {
    currentMode = res.geminiMode || 'normal';
    applyMode(currentMode);
  });

  // Listen for popup changes
  chrome.storage.onChanged.addListener((changes) => {
    if (changes.geminiMode) {
      currentMode = changes.geminiMode.newValue;
      applyMode(currentMode);
    }
  });

  function applyMode(mode) {
    document.documentElement.setAttribute('data-gemini-mode', mode);
    markGeminiPanel();
    updateButton();
  }

  // Mark Gemini panel (fallback selector)
  function markGeminiPanel() {
    const panels = document.querySelectorAll('ytd-engagement-panel-section-list-renderer');
    panels.forEach(p => {
      const text = p.innerText || '';
      const targetId = p.getAttribute('target-id') || '';
      if (targetId.includes('loupe') || targetId.includes('gemini') ||
          text.includes('Tanyakan Gemini') || text.includes('Ask Gemini') ||
          p.querySelector('#you-chat-entrypoint-button, yt-you-chat-renderer')) {
        p.classList.add('gemini-panel-target');
      }
    });
  }

  // Create floating button
  function createButton() {
    if (document.getElementById('gemini-resizer-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'gemini-resizer-btn';
    btn.innerHTML = '⇔<span class="tooltip">Gemini: Normal</span>';
    btn.title = 'Cycle Gemini panel width';
    btn.addEventListener('click', () => {
      const idx = MODES.indexOf(currentMode);
      currentMode = MODES[(idx + 1) % MODES.length];
      chrome.storage.local.set({ geminiMode: currentMode });
    });
    document.body.appendChild(btn);
  }

  function updateButton() {
    const btn = document.getElementById('gemini-resizer-btn');
    if (!btn) return;
    const tip = btn.querySelector('.tooltip');
    if (tip) tip.textContent = 'Gemini: ' + MODE_LABELS[currentMode];
    
    // Ganti icon berdasarkan mode
    const icons = { normal: '⇔', wide: '↔', xwide: '⟷', max: '⛶', full: '⊞' };
    btn.textContent = icons[currentMode] || '⇔';
    
    // Re-add tooltip
    let tip2 = document.createElement('span');
    tip2.className = 'tooltip';
    tip2.textContent = 'Gemini: ' + MODE_LABELS[currentMode];
    btn.appendChild(tip2);
  }

  // Init
  function init() {
    createButton();
    markGeminiPanel();
  }

  // Observe DOM for SPA navigation & lazy-loaded panels
  const observer = new MutationObserver(() => {
    markGeminiPanel();
    if (!document.getElementById('gemini-resizer-btn')) createButton();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();