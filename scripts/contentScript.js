function extractWords() {
  const textNodes = document.querySelectorAll("body *");
  const words = [];

  for (const node of textNodes) {
    if (node.textContent.trim() !== "") {
      const wordArray = node.textContent.trim().split(/\s+/);
      words.push(...wordArray);
    }
  }

  const uniqueWords = [...new Set(words)];
  console.log(uniqueWords);
  chrome.storage.local.set({ extractedWords: uniqueWords });
}

extractWords();
