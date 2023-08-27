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
