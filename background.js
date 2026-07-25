chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.set({
    monitoringActive: true,
    reelCount: 0,
    startTime: null
  });
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.type === 'GET_STATE') {
    chrome.storage.local.get(['monitoringActive', 'reelCount', 'startTime'], (res) => {
      sendResponse(res);
    });
    return true;
  }
  
  if (message.type === 'SET_MONITORING') {
    chrome.storage.local.set({ monitoringActive: message.active }, () => {
      sendResponse({ status: 'ok' });
    });
    return true;
  }
});