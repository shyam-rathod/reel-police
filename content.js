(function () {
  if (window.hasReelPoliceInjected) return;
  window.hasReelPoliceInjected = true;

  const FUNNY_MESSAGES = [
    "Bhai bas kar.",
    "Ye last reel nahi thi.",
    "Jhooth mat bol, tu abhi nahi rukega.",
    "Career is still waiting.",
    "Your thumb is working overtime.",
    "Bro, real life also has content.",
    "Instagram ne tumhe adopt kar liya hai.",
    "Another one? Seriously?",
    "Your attention span has left the chat.",
    "That was definitely not worth watching.",
    "Your future just unfollowed you.",
    "Your thumb deserves a salary.",
    "Bas kar bhai, algorithm jeet gaya.",
    "Screen time is becoming a personality."
  ];

  let reelCount = 0;
  let timerSeconds = 0;
  let timerInterval = null;
  let lastReelId = "";
  let scrollCooldown = false;

  function init() {
    chrome.storage.local.get(['reelCount'], (res) => {
      reelCount = res.reelCount || 0;
      createOverlay();
      startTimer();
      setupReelDetection();
    });
  }

  // 1. Overlay Display
  function createOverlay() {
    if (document.getElementById('reel-police-overlay')) return;

    const style = document.createElement('style');
    style.textContent = `
      #reel-police-overlay {
        position: fixed !important;
        top: 20px !important;
        left: 50% !important;
        transform: translateX(-50%) !important;
        z-index: 2147483647 !important;
        width: 320px !important;
        background: rgba(12, 12, 16, 0.92) !important;
        backdrop-filter: blur(20px) !important;
        -webkit-backdrop-filter: blur(20px) !important;
        border: 1px solid rgba(255, 255, 255, 0.15) !important;
        border-radius: 18px !important;
        padding: 12px 16px !important;
        box-shadow: 0 20px 50px rgba(0,0,0,0.8), 0 0 20px rgba(0, 242, 254, 0.15) !important;
        color: #ffffff !important;
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
      }
      .rp-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
      .rp-title { font-size: 11px; font-weight: 800; color: #00f2fe; letter-spacing: 1px; }
      .rp-status { font-size: 10px; color: #34c759; font-weight: 700; display: flex; align-items: center; gap: 4px; }
      .rp-dot { width: 6px; height: 6px; background: #34c759; border-radius: 50%; box-shadow: 0 0 6px #34c759; }
      .rp-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 8px 0; }
      .rp-box { background: rgba(255, 255, 255, 0.05); padding: 8px; border-radius: 12px; text-align: center; border: 1px solid rgba(255,255,255,0.05); }
      .rp-label { font-size: 9px; color: #8e8e93; font-weight: 700; text-transform: uppercase; }
      .rp-val { font-size: 20px; font-weight: 800; color: #ffffff; margin-top: 2px; }
      .rp-msg { font-size: 12px; color: #00f2fe; text-align: center; min-height: 16px; font-weight: 600; margin-top: 4px; }
    `;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.id = 'reel-police-overlay';
    overlay.innerHTML = `
      <div class="rp-header">
        <span class="rp-title">REEL POLICE</span>
        <div class="rp-status"><span class="rp-dot"></span> SCROLLING DETECTED</div>
      </div>
      <div class="rp-grid">
        <div class="rp-box">
          <div class="rp-label">Reels Watched</div>
          <div class="rp-val" id="rp-count">${reelCount < 10 ? '0' + reelCount : reelCount}</div>
        </div>
        <div class="rp-box">
          <div class="rp-label">Time Wasted</div>
          <div class="rp-val" id="rp-timer" style="font-size: 13px; margin-top: 6px;">00:00:00</div>
        </div>
      </div>
      <div class="rp-msg" id="rp-msg">Scroll down to start session</div>
    `;
    document.body.appendChild(overlay);
  }

  // 2. Trigger Count Increment
  function triggerIncrement() {
    if (scrollCooldown) return;
    scrollCooldown = true;

    reelCount++;
    chrome.storage.local.set({ reelCount });

    const countEl = document.getElementById('rp-count');
    const msgEl = document.getElementById('rp-msg');

    if (countEl) countEl.innerText = reelCount < 10 ? `0${reelCount}` : reelCount;
    if (msgEl) {
      const msg = FUNNY_MESSAGES[Math.floor(Math.random() * FUNNY_MESSAGES.length)];
      msgEl.innerText = msg;
    }

    setTimeout(() => {
      scrollCooldown = false;
    }, 1000);
  }

  // 3. Ultra-Reliable Multi-Trigger Detection
  function setupReelDetection() {
    // A. Check URL changes (Instagram URL me Reel ID update hoti hai)
    setInterval(() => {
      const currentUrl = location.href;
      if (currentUrl !== lastReelId) {
        lastReelId = currentUrl;
        if (currentUrl.includes('/reels/') || currentUrl.includes('/reel/')) {
          triggerIncrement();
        }
      }
    }, 250);

    // B. Detect Video Play Events (Jab nayi Reel screen par play hoti hai)
    document.addEventListener('play', (e) => {
      if (e.target && e.target.tagName === 'VIDEO') {
        const reelUrl = location.href;
        if (reelUrl !== lastReelId && (reelUrl.includes('/reels/') || reelUrl.includes('/reel/'))) {
          lastReelId = reelUrl;
          triggerIncrement();
        }
      }
    }, true);

    // C. Detect Scroll & Arrow keys
    window.addEventListener('wheel', (e) => {
      if (e.deltaY > 20) {
        triggerIncrement();
      }
    }, { passive: true });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === ' ' || e.key === 'PageDown') {
        triggerIncrement();
      }
    }, { passive: true });
  }

  // 4. Timer Logic
  function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      timerSeconds++;
      const hrs = String(Math.floor(timerSeconds / 3600)).padStart(2, '0');
      const mins = String(Math.floor((timerSeconds % 3600) / 60)).padStart(2, '0');
      const secs = String(timerSeconds % 60).padStart(2, '0');
      const timerEl = document.getElementById('rp-timer');
      if (timerEl) timerEl.innerText = `${hrs}:${mins}:${secs}`;
    }, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();