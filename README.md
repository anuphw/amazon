# Universal Search Focus Extension

A Chrome extension that lets you quickly focus on any website's search box by pressing the `/` key, just like how you can focus search on websites like GitHub or Reddit.

## Why This Extension?

When browsing any website, you often want to search for something without having to scroll up or click on the search box. This extension provides a keyboard shortcut familiar to developers and power users - simply press `/` to instantly focus the search box and start typing your query.

**Key Features:**
- Press `/` to instantly focus any website's search box
- Works on all websites with intelligent search box detection
- Smart detection - won't interfere when you're already typing in input fields
- Automatically selects existing text in the search box for easy replacement
- Supports common search patterns and major websites (Google, YouTube, Twitter, Wikipedia, Amazon, etc.)
- Lightweight and fast

## Installation

### Method 1: Install from Chrome Web Store
*Coming soon - extension will be published to the Chrome Web Store*

### Method 2: Install as Developer Extension

1. **Download the extension:**
   - Clone this repository: `git clone https://github.com/anuphw/universal-search-focus.git`
   - Or download as ZIP and extract

2. **Load in Chrome:**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" in the top right corner
   - Click "Load unpacked" button
   - Select the folder containing the extension files
   - The extension should now appear in your extensions list

3. **Test it out:**
   - Visit any website (Google, YouTube, Amazon, Wikipedia, etc.)
   - Press `/` anywhere on the page
   - The search box should be focused and ready for your query!

## Usage

1. Navigate to any website
2. Press the `/` key on your keyboard
3. Start typing your search query
4. Press Enter to search

**Note:** The `/` shortcut only works when you're not already typing in an input field, text area, or content-editable element.

## How It Works

The extension intelligently detects search functionality on any website through a two-step approach:

### **Step 1: Direct Search Input Detection**
- Inputs with search-specific types, names, and attributes
- Common search box patterns and ARIA labels
- Site-specific selectors for major websites
- Visual cues like input placement and size

### **Step 2: Click-to-Reveal Search (New!)**
When no visible search input is found, the extension will:
- Detect clickable search icons and buttons (magnifying glass icons, etc.)
- Automatically click them to reveal hidden search boxes
- Focus the newly revealed search input
- Support modern websites with collapsible/hidden search interfaces

**Note:** Some websites may use complex search implementations that aren't detected. The extension works best with standard search patterns and popular websites.

## Supported Websites

Works on virtually any website with a search box, including:
- **Search Engines:** Google, Bing, DuckDuckGo
- **Social Media:** Twitter/X, Reddit, LinkedIn
- **E-commerce:** Amazon, eBay, Etsy
- **Video:** YouTube, Vimeo, Twitch
- **Knowledge:** Wikipedia, Stack Overflow, GitHub
- **News:** CNN, BBC, Reuters
- And thousands more!

## Technical Details

The extension uses a content script that:
- Listens for the `/` keypress event
- Checks if the user is currently typing in any input field
- Intelligently identifies search boxes using multiple strategies
- Focuses the most relevant search input and selects existing text
- Prevents the default `/` behavior when the shortcut is triggered

## Contributing

Feel free to open issues or submit pull requests if you find bugs or want to add features!

## License

MIT License - feel free to use and modify as needed.