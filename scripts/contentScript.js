// const wordsToBlur = ["Top 50 Tree Problems", "word2", "word3"]; // Replace these with the words you want to blur.

// function blurWords(node) {
//   if (node.nodeType === 3) {
//     // Text node
//     let content = node.nodeValue;
//     console.log(content);
//     for (let word of wordsToBlur) {
//       const regex = new RegExp("\\b" + word + "\\b", "gi");
//       content = content.replace(
//         regex,
//         (match) => `<span class="blur-word">${match}</span>`
//       );
//     }

//     const div = document.createElement("div");
//     div.innerHTML = content;

//     while (div.firstChild) {
//       node.parentNode.insertBefore(div.firstChild, node);
//     }

//     node.parentNode.removeChild(node);
//   } else {
//     node.childNodes.forEach((childNode) => blurWords(childNode));
//   }
// }

// blurWords(document.body);

// Function to fetch the list of words from the server and store them in local storage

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
chrome.storage.local.get(["wordsToBlur"]).then((result) => {
  const currentURL = window.location.href;

  if (!shouldExcludeURL(currentURL)) {
    blurWordsOnPage(result.wordsToBlur);
  }
});
function shouldExcludeURL(url) {
  const excludedURLs = ["https://www.google.com/"];

  return excludedURLs.some((excluded) => url.startsWith(excluded));
}
