# Amazon Search Focus Extension

A simple Chrome extension that lets you quickly focus on Amazon's search box by pressing the `/` key, just like how you can focus search on websites like GitHub or Reddit.

## Why This Extension?

When browsing Amazon, you often want to search for something new without having to scroll up or click on the search box. This extension provides a keyboard shortcut familiar to developers and power users - simply press `/` to instantly focus the search box and start typing your query.

**Key Features:**
- Press `/` to instantly focus Amazon's search box
- Works across all Amazon domains (amazon.com, amazon.co.uk, amazon.de, etc.)
- Smart detection - won't interfere when you're already typing in input fields
- Automatically selects existing text in the search box for easy replacement
- Lightweight and fast

## Installation

### Method 1: Install from Chrome Web Store
*Coming soon - extension will be published to the Chrome Web Store*

### Method 2: Install as Developer Extension

1. **Download the extension:**
   - Clone this repository: `git clone https://github.com/anuphw/amazon.git`
   - Or download as ZIP and extract

2. **Load in Chrome:**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" in the top right corner
   - Click "Load unpacked" button
   - Select the folder containing the extension files
   - The extension should now appear in your extensions list

3. **Test it out:**
   - Visit any Amazon website (amazon.com, amazon.co.uk, etc.)
   - Press `/` anywhere on the page
   - The search box should be focused and ready for your query!

## Usage

1. Navigate to any Amazon website
2. Press the `/` key on your keyboard
3. Start typing your search query
4. Press Enter to search

**Note:** The `/` shortcut only works when you're not already typing in an input field, text area, or content-editable element.

## Supported Amazon Domains

- amazon.com
- amazon.co.uk
- amazon.ca
- amazon.de
- amazon.fr
- amazon.it
- amazon.es
- amazon.in
- amazon.com.au
- amazon.co.jp

## Technical Details

The extension uses a content script that:
- Listens for the `/` keypress event
- Checks if the user is currently typing in any input field
- Focuses the Amazon search box using multiple selector strategies
- Prevents the default `/` behavior when the shortcut is triggered

## Contributing

Feel free to open issues or submit pull requests if you find bugs or want to add features!

## License

MIT License - feel free to use and modify as needed.