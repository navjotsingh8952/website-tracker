function sendDataToServer(data) {
  var formdata = new FormData();
  formdata.append("website_url", data.url);
  formdata.append("event_type", data.eventType);
  formdata.append("icon_url", data.iconUrl);
  formdata.append("timestamp", data.timestamp);
  formdata.append("token", "b3fd309c-6c59-4c2d-bc0d-ed0a3e5f6b5f");
  var requestOptions = {
    method: "POST",
    body: formdata,
    redirect: "follow",
  };

  fetch("https://apitrackwebsites.codingprojects.cloud/set.php", requestOptions)
    .then((response) => response.text())
    .then((result) => console.log(result))
    .catch((error) => console.log("error", error));
}

chrome.tabs.onCreated.addListener((tab) => {
  const tabData = {
    eventType: "created",
    url: tab.url,
    iconUrl: tab.favIconUrl,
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
    iconUrl: tab.favIconUrl,
    timestamp: new Date().toISOString(),
  };

  sendDataToServer(tabData);
});

chrome.tabs.onRemoved.addListener((tabId, removeInfo) => {
  // Track tab removal
  const tabData = {
    eventType: "removed",
    url: removeInfo.url,
    iconUrl: tab.favIconUrl,
    timestamp: new Date().toISOString(),
  };
  sendDataToServer(tabData);
});
async function fetchDataFromServer() {
  try {
    const response = await fetch(
      "https://apitrackwebsites.codingprojects.cloud/get_words_to_blur.php"
    );
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching words from the server:", error);
    return [];
  }
}

setInterval(function callback() {
  fetchDataFromServer().then((result) => {
    wordsArrayMap = result.map(function (item) {
      return item.word;
    });
    chrome.storage.local.set({ wordsToBlur: wordsArrayMap }).then(() => {
      console.log("Value is set");
    });
  });
}, 10000);
chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  console.log("Message received from content script:", request);
  var formdata = new FormData();
  formdata.append("href", request.href);
  formdata.append("host", request.host);
  formdata.append("word", request.word);
  formdata.append("timestamp", request.timestamp);
  formdata.append("token", "b3fd309c-6c59-4c2d-bc0d-ed0a3e5f6b5f");
  var requestOptions = {
    method: "POST",
    body: formdata,
    redirect: "follow",
  };

  fetch(
    "https://apitrackwebsites.codingprojects.cloud/add_alert.php",
    requestOptions
  )
    .then((response) => response.text())
    .then((result) => console.log(result))
    .catch((error) => console.log("error", error));
  sendResponse({ farewell: "Goodbye from background script!" });
});
