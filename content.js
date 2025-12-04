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
  // First try to find visible search inputs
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

  // If no visible search input found, look for clickable search icons/buttons that might reveal a search box
  const searchIconSelectors = [
    // Common search icon patterns
    'button[aria-label*="search" i]',
    'button[title*="search" i]',
    'button[class*="search" i]',
    'button[id*="search" i]',
    '[role="button"][aria-label*="search" i]',
    '.search-icon',
    '.search-button',
    '#search-button',
    'button:has(svg[class*="search" i])',
    'button:has([class*="magnify" i])',
    'button:has([class*="loupe" i])',

    // Common patterns for search icons
    'button:has(svg)',  // Generic button with SVG (we'll check content)
    '[class*="search"]:has(svg)',
    '[id*="search"]:has(svg)',

    // Site-specific search toggles
    '[data-testid*="search"]',
    '[data-id*="search"]',
    'button[data-action*="search" i]',

    // Generic clickable elements with search context
    'div[role="button"][class*="search" i]',
    'span[role="button"][class*="search" i]',
    'a[class*="search" i]',
    'a[aria-label*="search" i]'
  ];

  for (const selector of searchIconSelectors) {
    const searchIcon = document.querySelector(selector);
    if (searchIcon && searchIcon.offsetParent !== null && isLikelySearchIcon(searchIcon)) {
      searchIcon.click();

      // After clicking, wait a moment and try to focus the revealed search input
      setTimeout(() => {
        // Look for newly visible search inputs
        for (const inputSelector of searchSelectors) {
          const newSearchBox = document.querySelector(inputSelector);
          if (newSearchBox && newSearchBox.offsetParent !== null && !newSearchBox.disabled && !newSearchBox.readOnly) {
            if (isLikelySearchInput(newSearchBox)) {
              newSearchBox.focus();
              newSearchBox.select();
              return;
            }
          }
        }

        // If still no input found, try any newly focused element
        if (document.activeElement && (
          document.activeElement.tagName === 'INPUT' ||
          document.activeElement.tagName === 'TEXTAREA' ||
          document.activeElement.isContentEditable
        )) {
          if (document.activeElement.select) {
            document.activeElement.select();
          }
        }
      }, 100);

      return;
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

function isLikelySearchIcon(element) {
  // Check for search-related attributes
  const searchAttributes = ['search', 'find', 'magnify', 'loupe'];
  const attributesToCheck = [
    element.className,
    element.id,
    element.getAttribute('aria-label'),
    element.getAttribute('title'),
    element.getAttribute('data-testid'),
    element.getAttribute('data-id'),
    element.getAttribute('data-action')
  ];

  for (const attr of attributesToCheck) {
    if (attr && searchAttributes.some(searchTerm => attr.toLowerCase().includes(searchTerm))) {
      return true;
    }
  }

  // Check if it contains search-related text content
  const textContent = element.textContent || '';
  if (textContent.toLowerCase().includes('search') || textContent.toLowerCase().includes('find')) {
    return true;
  }

  // Check for common search icon patterns in SVG or other child elements
  const hasSearchIcon = element.querySelector('svg[class*="search" i], svg[id*="search" i], [class*="magnify" i], [class*="loupe" i]');
  if (hasSearchIcon) {
    return true;
  }

  // Check SVG content for search-related paths or elements
  const svgElement = element.querySelector('svg');
  if (svgElement) {
    const svgContent = svgElement.innerHTML.toLowerCase();
    // Common search icon patterns in SVG paths
    if (svgContent.includes('search') || svgContent.includes('magnify') || svgContent.includes('loupe')) {
      return true;
    }

    // Check for magnifying glass-like SVG patterns (common in search icons)
    // This is a heuristic based on common search icon SVG structures
    const hasCircle = svgContent.includes('circle');
    const hasPath = svgContent.includes('path');
    const hasLine = svgContent.includes('line');

    if ((hasCircle && hasPath) || (hasCircle && hasLine)) {
      // Likely a magnifying glass icon
      return true;
    }
  }

  // Check parent elements for search context
  let parent = element.parentElement;
  let levels = 0;
  while (parent && levels < 2) {
    const parentClass = parent.className || '';
    const parentId = parent.id || '';
    if (parentClass.toLowerCase().includes('search') || parentId.toLowerCase().includes('search')) {
      return true;
    }
    parent = parent.parentElement;
    levels++;
  }

  // If it's a button with an SVG and is positioned prominently, it might be a search icon
  if (element.tagName === 'BUTTON' && element.querySelector('svg')) {
    const rect = element.getBoundingClientRect();
    // Check if it's reasonably sized and positioned in the header area
    if (rect.width >= 20 && rect.width <= 80 && rect.height >= 20 && rect.height <= 80 && rect.top < window.innerHeight / 3) {
      return true;
    }
  }

  return false;
}