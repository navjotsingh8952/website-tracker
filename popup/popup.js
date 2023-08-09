chrome.tabs.query({ active: true, currentWindow: true }, function (tabs) {
  chrome.scripting.executeScript({
    target: { tabId: tabs[0].id },
    function: extractWords,
  });
});

function extractWords() {
  const textNodes = document.querySelectorAll("body *:not(script)");
  const words = [];

  for (const node of textNodes) {
    const content = node.textContent.trim();
    const wordArray = content.split(/\s+/);
    words.push(...wordArray);
  }

  const uniqueWords = [...new Set(words)]; // Remove duplicates
  const wordList = document.getElementById("wordList");

  for (const word of uniqueWords) {
    const li = document.createElement("li");
    li.textContent = word;
    wordList.appendChild(li);
  }
}
