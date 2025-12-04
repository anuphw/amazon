document.addEventListener('keydown', function(event) {
  if (event.key === '/' && !isInputFocused()) {
    event.preventDefault();
    focusSearchBox();
  }
});

function isInputFocused() {
  const activeElement = document.activeElement;
  return activeElement && (
    activeElement.tagName === 'INPUT' ||
    activeElement.tagName === 'TEXTAREA' ||
    activeElement.isContentEditable
  );
}

function focusSearchBox() {
  const searchSelectors = [
    '#twotabsearchtextbox',
    'input[name="field-keywords"]',
    'input[data-action-type="SEARCH"]',
    '#nav-search-bar-form input[type="text"]',
    'input[placeholder*="Search"]'
  ];

  for (const selector of searchSelectors) {
    const searchBox = document.querySelector(selector);
    if (searchBox && searchBox.offsetParent !== null) {
      searchBox.focus();
      searchBox.select();
      return;
    }
  }
}