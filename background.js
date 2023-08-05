function sendDataToServer(data) {
  console.log(data.url);
  const serverUrl =
    "https://api.thingspeak.com/update?api_key=11WB8MX47AWF8CQG&field1=" +
    data.url;
  try {
    fetch(serverUrl, {
      method: "GET",
    });
  } catch (err) {
    console.error(err);
  }
}

chrome.tabs.onCreated.addListener((tab) => {
  const tabData = {
    eventType: "created",
    url: tab.url,
    title: tab.title,
    timestamp: new Date().toISOString(),
  };
  sendDataToServer(tabData);
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  const tabData = {
    eventType: "updated",
    url: tab.url,
    title: tab.title,
    timestamp: new Date().toISOString(),
  };
  sendDataToServer(tabData);
});

chrome.tabs.onRemoved.addListener((tabId, removeInfo) => {
  // Track tab removal
  const tabData = {
    eventType: "removed",
    url: removeInfo.url,
    timestamp: new Date().toISOString(),
  };
  sendDataToServer(tabData);
});

chrome.runtime.onMessage.addListener(function (message, sender, sendResponse) {
  if (message.action === "search") {
    const searchTerm = message.term;
    chrome.storage.sync.get("words", function (data) {
      const words = data.words || [];
      const regex = new RegExp("\\b" + searchTerm + "\\b", "gi");
      let count = 0;

      chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
        const currentTab = tabs[0];
        chrome.scripting.executeScript({
          target: { tabId: currentTab.id },
          func: searchWord,
          args: [regex.toString(), words],
        });
      });

      function searchWord(regexString, words) {
        const regex = new RegExp(regexString.slice(1, -3));
        const matches = document.body.innerText.match(regex);
        count = matches ? matches.length : 0;

        chrome.runtime.sendMessage({ action: "updateResult", count: count });
      }
    });
  }
});
