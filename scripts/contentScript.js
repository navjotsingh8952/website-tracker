// Function to blur words on the page
function blurWordsOnPage(wordsToBlur) {
  function blurWords(node) {
    if (node.nodeType === 3) {
      // Text node
      let content = node.nodeValue;

      for (let word of wordsToBlur) {
        const regex = new RegExp("\\b" + word + "\\b", "gi");
        content = content.replace(
          regex,
          (match) => `<span class="blur-word">${match}</span>`
        );
      }

      const div = document.createElement("div");
      div.innerHTML = content;

      while (div.firstChild) {
        node.parentNode.insertBefore(div.firstChild, node);
      }

      node.parentNode.removeChild(node);
    } else {
      node.childNodes.forEach((childNode) => blurWords(childNode));
    }
  }
  blurWords(document.body);
}
function searchWordInContent(wordsToBlur) {
  const pageText = document.body.innerText.toLowerCase();
  console.log(pageText);
  for (let word of wordsToBlur) {
    if (pageText.includes(word)) {
      // The word was found in the page's content
      console.log(`The word "${word}" was found in the page.`);
      sendAlert(word, window.location);
    }
  }
}
function sendAlert(word, location) {
  const data = {
    href: location.href,
    host: location.host,
    word: word,
    timestamp: new Date().toISOString(),
  };
  chrome.runtime.sendMessage(data, function (response) {
    console.log("Response from background script:", formdata);
  });
}
chrome.storage.local.get(["wordsToBlur"]).then((result) => {
  const currentURL = window.location.href;
  searchWordInContent(result.wordsToBlur);
  if (!shouldExcludeURL(currentURL)) {
    blurWordsOnPage(result.wordsToBlur);
  }
});
function shouldExcludeURL(url) {
  const excludedURLs = [
    "https://www.google.com/",
    "https://outlook.office.com/",
  ];

  return excludedURLs.some((excluded) => url.startsWith(excluded));
}
