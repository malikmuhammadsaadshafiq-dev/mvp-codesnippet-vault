chrome.runtime.onInstalled.addListener(() => {
  console.log('CodeSnippet Vault installed');
});

chrome.action.onClicked.addListener((tab) => {
  console.log('Extension clicked');
});