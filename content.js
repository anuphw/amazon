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
    // Common search input patterns
    'input[type="search"]',
    'input[name="search"]',
    'input[name="q"]',
    'input[name="query"]',
    'input[placeholder*="search" i]',
    'input[placeholder*="find" i]',
    'input[aria-label*="search" i]',
    'input[title*="search" i]',
    'input[class*="search" i]',
    'input[id*="search" i]',
    '#search',
    '#searchbox',
    '#search-input',
    '.search-input',
    '.searchbox',

    // Site-specific selectors for major websites
    '#twotabsearchtextbox', // Amazon
    'input[name="field-keywords"]', // Amazon
    'input[data-action-type="SEARCH"]', // Amazon
    '#nav-search-bar-form input[type="text"]', // Amazon
    'input[name="q"]', // Google, YouTube
    'input[aria-label="Search"]', // Twitter/X
    'input[placeholder*="Search"]', // Generic
    'input[type="text"][placeholder*="search" i]', // Generic text inputs with search
    '.search-query', // Various sites
    '#searchInput', // Wikipedia
    'input[name="search_query"]', // YouTube
    '[role="searchbox"]', // ARIA searchbox role

    // Fallback - any visible text input (as last resort)
    'input[type="text"]:not([style*="display: none"]):not([style*="display:none"])'
  ];

  for (const selector of searchSelectors) {
    const searchBox = document.querySelector(selector);
    if (searchBox && searchBox.offsetParent !== null && !searchBox.disabled && !searchBox.readOnly) {
      // Check if it's actually a search-related input by examining context
      if (isLikelySearchInput(searchBox)) {
        searchBox.focus();
        searchBox.select();
        return;
      }
    }
  }
}

function isLikelySearchInput(input) {
  // Always accept inputs with search-specific attributes
  const searchAttributes = ['search', 'query', 'find'];
  const attributesToCheck = [input.name, input.id, input.className, input.placeholder, input.title, input.getAttribute('aria-label')];

  for (const attr of attributesToCheck) {
    if (attr && searchAttributes.some(searchTerm => attr.toLowerCase().includes(searchTerm))) {
      return true;
    }
  }

  // Check if input type is search
  if (input.type === 'search') {
    return true;
  }

  // Check parent elements for search context
  let parent = input.parentElement;
  let levels = 0;
  while (parent && levels < 3) {
    const parentClass = parent.className || '';
    const parentId = parent.id || '';
    if (parentClass.toLowerCase().includes('search') || parentId.toLowerCase().includes('search')) {
      return true;
    }
    parent = parent.parentElement;
    levels++;
  }

  // For generic text inputs, only accept if no other search inputs found and it's prominently placed
  if (input.type === 'text') {
    const rect = input.getBoundingClientRect();
    // Check if it's visible and reasonably sized
    return rect.width > 100 && rect.height > 20 && rect.top < window.innerHeight / 2;
  }

  return false;
}