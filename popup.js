document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('toggle-btn');
  const statusLabel = document.getElementById('status-label');
  const sessionCount = document.getElementById('session-count');

  function updateUI() {
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      chrome.storage.local.get(['monitoringActive', 'reelCount'], (data) => {
        const active = data.monitoringActive !== false;
        sessionCount.innerText = data.reelCount || 0;
        
        if (active) {
          statusLabel.innerText = "ACTIVE";
          statusLabel.style.color = "#34c759";
          toggleBtn.innerText = "PAUSE MONITORING";
        } else {
          statusLabel.innerText = "PAUSED";
          statusLabel.style.color = "#ff3b30";
          toggleBtn.innerText = "RESUME / OPEN INSTAGRAM";
        }
      });
    } else {
      // Fallback for direct browser file preview
      statusLabel.innerText = "DEMO MODE";
      sessionCount.innerText = "0";
      toggleBtn.innerText = "OPEN INSTAGRAM REELS";
    }
  }

  toggleBtn.addEventListener('click', () => {
    const isExtension = typeof chrome !== 'undefined' && chrome.tabs;

    if (isExtension) {
      // 1. Enable monitoring state
      chrome.storage.local.set({ monitoringActive: true }, () => {
        // 2. Check if Instagram tab is already open
        chrome.tabs.query({ url: "*://*.instagram.com/*" }, (tabs) => {
          if (tabs.length > 0) {
            // Switch to existing Instagram tab & activate
            chrome.tabs.update(tabs[0].id, { active: true });
            chrome.tabs.sendMessage(tabs[0].id, { type: 'TOGGLE_STATE', active: true });
          } else {
            // Open new Instagram Reels tab
            chrome.tabs.create({ url: "https://www.instagram.com/reels/" });
          }
          window.close(); // Close extension popup window
        });
      });
    } else {
      // Open Instagram directly if clicked in standalone file preview
      window.open("https://www.instagram.com/reels/", "_blank");
    }
  });

  updateUI();
});