// This script runs in the context of the web page and can interact with the DOM.

// Example: Listen for messages from the popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getText") {
    sendResponse({ text: document.body.innerText });
  }
});
