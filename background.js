function sendDataToServer(data) {
  console.log(data.url);
  const serverUrl =
    "https://api.thingspeak.com/update?api_key=GG3YY6GZX5Q8SXPC&field1=" +
    data.url;
  fetch(serverUrl)
    .then((response) => {
      if (!response.ok) {
        throw new Error("Network response was not ok.");
      }
      return response.json();
    })
    .then((data) => {
      // Process the fetched data here
      // console.log(data);
    })
    .catch((error) => {
      console.error("Error fetching data:" + error.message);
    });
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
