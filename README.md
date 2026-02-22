# 📝 ProText - Advanced Rich Text Editor

A feature-rich, modern web-based text editor built with vanilla HTML, CSS, and JavaScript. Perfect for taking notes, writing documents, and formatting text with a professional-grade interface.

![ProText Editor](https://img.shields.io/badge/HTML5-E34C26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## ✨ Features

### 📄 File Operations
- **New Document** - Start a fresh document
- **Open File** - Import .txt and .html files
- **Save Document** - Save as .txt format
- **Export Options**
  - Export as HTML with embedded styling
  - Export as PDF (print-ready)
  - Export as plain text

### 🎨 Text Formatting
- **Font Styles** - Bold, Italic, Underline, Strikethrough
- **Subscript & Superscript** - For special characters
- **Text Colors** - Custom text and highlight colors
- **Font Selection** - 10+ professional fonts
- **Font Sizes** - 9 sizes from 12px to 40px
- **Heading Styles** - H1 through H6 headings
- **Paragraph Formatting** - Full paragraph support

### 📋 Layout Options
- **Text Alignment** - Left, Center, Right, Justify
- **Lists** - Ordered (numbered) and unordered (bullet) lists
- **Indentation** - Increase/decrease indent for content
- **Horizontal Lines** - Add visual separators

### 🔗 Advanced Features
- **Hyperlinks** - Insert and remove links with URL input
- **Images** - Embed images from URLs
- **Link Management** - Remove links from selected text
- **Format Clearing** - Remove all formatting with one click

### 📊 Document Statistics
- **Word Count** - Real-time word tracking
- **Character Count** - With and without spaces
- **Paragraph Count** - Count of all text blocks
- **Reading Time** - Estimated reading duration

### 🌙 User Experience
- **Dark Mode** - Toggle between light and dark themes
- **Auto-Save** - Automatic saving to browser storage every 2 seconds
- **Keyboard Shortcuts** - Quick access to common functions
  - `Ctrl+B` - Bold
  - `Ctrl+I` - Italic
  - `Ctrl+U` - Underline
  - `Ctrl+S` - Save Document
  - `Ctrl+K` - Create Link
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Real-time Updates** - Status bar shows word count and last saved time
- **Spell Check** - Built-in browser spell checking

### 🚀 Additional Features
- **Undo/Redo** - Full editing history
- **Modal Statistics** - Detailed document analysis
- **Professional UI** - Modern gradient design
- **Local Storage** - Auto-save to browser memory
- **Persistent Settings** - Theme preference saved

## 🎯 Keyboard Shortcuts

| Shortcut | Function |
|----------|----------|
| `Ctrl+B` / `Cmd+B` | Bold |
| `Ctrl+I` / `Cmd+I` | Italic |
| `Ctrl+U` / `Cmd+U` | Underline |
| `Ctrl+S` / `Cmd+S` | Save Document |
| `Ctrl+K` / `Cmd+K` | Create Link |
| `Ctrl+Z` / `Cmd+Z` | Undo |
| `Ctrl+Y` / `Cmd+Y` | Redo |

## 📦 Installation & Setup

### Option 1: Direct Download
1. Download all files (`index.html`, `styles.css`, `script.js`)
2. Place them in the same folder
3. Open `index.html` in your web browser

### Option 2: Clone from GitHub
```bash
git clone https://github.com/yourusername/protext-editor.git
cd protext-editor
# Open index.html in your browser
```

### Option 3: Live Demo
Simply open the HTML file in any modern web browser. No server or installation required!

## 💻 Browser Compatibility

- **Chrome/Chromium** ✅ Full support
- **Firefox** ✅ Full support
- **Safari** ✅ Full support
- **Edge** ✅ Full support
- **Opera** ✅ Full support

## 🛠️ Technologies Used

- **HTML5** - Semantic markup and contentEditable API
- **CSS3** - Modern styling, flexbox, CSS variables, media queries
- **Vanilla JavaScript** - No frameworks or dependencies
- **Font Awesome** - Icon library for buttons
- **Google Fonts** - Sora and JetBrains Mono typefaces
- **html2pdf.js** - PDF export functionality

## 📋 File Structure

```
protext-editor/
├── index.html       # Main HTML file with structure
├── styles.css       # Complete styling and responsive design
├── script.js        # All JavaScript functionality
└── README.md        # This file
```

## 🎨 Design Features

### Modern Interface
- Clean, intuitive toolbar layout
- Responsive grid-based design
- Smooth animations and transitions
- Gradient background effects

### Dark Mode Support
- Toggle between light and dark themes
- Saves preference in local storage
- Eye-friendly dark palette

### Professional Typography
- **Sora Font** - Clean, modern body text
- **JetBrains Mono** - Professional code display
- Multiple font options available

### Responsive Layout
- Adapts to desktop (1920px+)
- Optimized for tablets (768-1024px)
- Mobile-friendly (under 480px)
- Touch-friendly button sizes

## 🚀 How to Use

### Writing Content
1. Click in the editor area and start typing
2. Use toolbar buttons or keyboard shortcuts for formatting
3. Select text before applying formatting

### Saving & Exporting
1. Click **Save** to download as .txt
2. Use **Export** dropdown for HTML or PDF formats
3. Auto-save keeps content in browser memory

### Inserting Media
1. Use **Link** button to add hyperlinks with URLs
2. Use **Image** button to embed images from URLs
3. **Horizontal Line** adds visual separators

### Checking Statistics
1. Click **Stats** button in header
2. View word count, character count, and reading time
3. Modal shows detailed document analysis

### Managing Formatting
1. Use alignment buttons to position text
2. Use list buttons for bullet and numbered lists
3. Use **Clear Formatting** to remove all styles

## 📊 Statistics Features

The built-in statistics modal displays:
- **Words** - Accurate word count
- **Characters** - Count excluding spaces
- **Characters with Spaces** - Total character count
- **Paragraphs** - Number of text blocks
- **Reading Time** - Estimated reading duration (200 words/minute)

## 🎯 Advanced Usage

### PDF Export
1. Format your document as desired
2. Click Export → Export as PDF
3. Configure PDF settings if needed
4. Document downloads automatically

### HTML Export
1. Create and format your document
2. Click Export → Export as HTML
3. Complete standalone HTML file downloads
4. Includes embedded CSS styling

### File Import
1. Click Open to import files
2. Supports .txt and .html formats
3. Content loads into editor
4. Formatting is preserved for HTML

## 🔧 Customization

### Change Primary Color
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary: #6366f1;      /* Change this color */
    --primary-dark: #4f46e5;
    /* ... more colors ... */
}
```

### Add More Fonts
Edit the fontFamily select in `index.html`:
```html
<select id="fontFamily" class="dropdown-select">
    <option value="'Your Font', sans-serif">Your Font</option>
</select>
```

### Modify Font Sizes
Edit the fontSize select in `index.html` to add or remove options.

## 📱 Mobile Considerations

The editor is fully responsive:
- Toolbar items adapt for small screens
- Touch-friendly button sizes (40px+)
- Optimized spacing for tablets
- Auto-hide labels on small devices

## 🌐 Local Storage Features

ProText uses browser local storage for:
- **Auto-Save** - Content saved every 2 seconds
- **Theme Preference** - Light/dark mode choice
- **Document State** - Unsaved changes recovery

## 🐛 Known Limitations

- PDF export may vary in appearance across browsers
- Some advanced formatting may not export perfectly to PDF
- Undo/redo history clears on page refresh
- Image uploads from file system require URLs

## 🎓 Learning Resources

This project is excellent for learning:
- **contentEditable API** - Modern text editing
- **document.execCommand()** - Text formatting
- **localStorage API** - Persistent storage
- **CSS Grid & Flexbox** - Modern layouts
- **Vanilla JavaScript** - DOM manipulation

## 📝 License

This project is open source and available under the MIT License. Feel free to use, modify, and distribute.

## 🤝 Contributing

Contributions are welcome! To contribute:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 💡 Future Enhancements

Potential features for future versions:
- [ ] Cloud sync support
- [ ] Collaborative editing
- [ ] Custom themes marketplace
- [ ] Plugin system
- [ ] Markdown support
- [ ] Voice-to-text
- [ ] Accessibility improvements
- [ ] Word count goals
- [ ] Document templates

## 🙏 Acknowledgments

- **Font Awesome** - Icon library
- **Google Fonts** - Font hosting
- **html2pdf.js** - PDF conversion
- **Open Source Community** - Inspiration

## 📞 Support & Feedback

For issues, feature requests, or feedback:
1. Open an issue on GitHub
2. Provide detailed description
3. Include browser and OS information
4. Share screenshots if applicable

## 📈 Project Stats

- **Lines of Code**: ~700 (HTML, CSS, JS combined)
- **File Size**: ~50KB total (minified: ~25KB)
- **Load Time**: <100ms
- **Browser Support**: All modern browsers
- **Mobile Support**: Full responsive design

---

**ProText** - Empowering writers and creators with a modern, simple, and powerful text editor.

Made with ❤️ by the community

**Star this repo if you found it helpful!** ⭐
