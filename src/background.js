// This script runs in the background and handles tasks like text extraction.

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "extractText") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.scripting.executeScript(
        {
          target: { tabId: tabs[0].id },
          function: () => document.body.innerText,
        },
        (results) => {
          sendResponse({ text: results[0].result });
        }
      );
    });
    return true; // Indicates that the response is sent asynchronously
  }
});
