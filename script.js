// ==================== DOM Elements ====================
const editor = document.getElementById('editor');
const fileInput = document.getElementById('fileInput');
const statsModal = document.getElementById('statsModal');
const closeBtn = document.querySelector('.close-btn');

// ==================== State Management ====================
let lastSaveTime = null;
let autoSaveTimer = null;

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    updateStats();
    focusEditor();
});

// ==================== Event Listeners ====================
function initializeEventListeners() {
    // File Operations
    document.getElementById('newDoc').addEventListener('click', newDocument);
    document.getElementById('openFile').addEventListener('click', openFile);
    document.getElementById('saveDoc').addEventListener('click', saveDocument);
    document.getElementById('exportHTML').addEventListener('click', exportHTML);
    document.getElementById('exportPDF').addEventListener('click', exportPDF);
    document.getElementById('exportTXT').addEventListener('click', exportTXT);

    // Format Buttons
    document.getElementById('bold').addEventListener('click', () => execCommand('bold'));
    document.getElementById('italic').addEventListener('click', () => execCommand('italic'));
    document.getElementById('underline').addEventListener('click', () => execCommand('underline'));
    document.getElementById('strikethrough').addEventListener('click', () => execCommand('strikeThrough'));
    document.getElementById('superscript').addEventListener('click', () => execCommand('superscript'));
    document.getElementById('subscript').addEventListener('click', () => execCommand('subscript'));

    // Alignment
    document.getElementById('alignLeft').addEventListener('click', () => execCommand('justifyLeft'));
    document.getElementById('alignCenter').addEventListener('click', () => execCommand('justifyCenter'));
    document.getElementById('alignRight').addEventListener('click', () => execCommand('justifyRight'));
    document.getElementById('alignJustify').addEventListener('click', () => execCommand('justifyFull'));

    // Lists
    document.getElementById('orderedList').addEventListener('click', () => execCommand('insertOrderedList'));
    document.getElementById('unorderedList').addEventListener('click', () => execCommand('insertUnorderedList'));
    document.getElementById('indent').addEventListener('click', () => execCommand('indent'));
    document.getElementById('outdent').addEventListener('click', () => execCommand('outdent'));

    // Colors
    document.getElementById('textColor').addEventListener('change', (e) => {
        document.execCommand('foreColor', false, e.target.value);
    });
    document.getElementById('bgColor').addEventListener('change', (e) => {
        document.execCommand('backColor', false, e.target.value);
    });

    // Font Settings
    document.getElementById('fontFamily').addEventListener('change', (e) => {
        document.execCommand('fontName', false, e.target.value);
    });
    document.getElementById('fontSize').addEventListener('change', (e) => {
        document.execCommand('fontSize', false, e.target.value);
    });

    // Heading Style
    document.getElementById('headingStyle').addEventListener('change', (e) => {
        const value = e.target.value;
        if (value === 'p') {
            document.execCommand('formatBlock', false, '<p>');
        } else {
            document.execCommand('formatBlock', false, `<${value}>`);
        }
    });

    // Links
    document.getElementById('createLink').addEventListener('click', createLink);
    document.getElementById('removeLink').addEventListener('click', () => execCommand('unlink'));

    // Special
    document.getElementById('insertImage').addEventListener('click', insertImage);
    document.getElementById('insertHR').addEventListener('click', () => execCommand('insertHorizontalRule'));
    document.getElementById('clearFormatting').addEventListener('click', clearFormatting);

    // Undo/Redo
    document.getElementById('undo').addEventListener('click', () => execCommand('undo'));
    document.getElementById('redo').addEventListener('click', () => execCommand('redo'));

    // Stats & Theme
    document.getElementById('statsBtn').addEventListener('click', openStatsModal);
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);

    // Modal
    closeBtn.addEventListener('click', closeStatsModal);
    statsModal.addEventListener('click', (e) => {
        if (e.target === statsModal) closeStatsModal();
    });

    // Editor Events
    editor.addEventListener('input', () => {
        updateStats();
        autoSave();
    });

    editor.addEventListener('mouseup', updateButtonStates);
    editor.addEventListener('keyup', updateButtonStates);

    // File Input
    fileInput.addEventListener('change', handleFileUpload);

    // Keyboard Shortcuts
    document.addEventListener('keydown', handleKeyboardShortcuts);

    // Prevent losing focus when clicking toolbar
    document.querySelectorAll('.tool-btn, .format-btn, .dropdown-select').forEach(btn => {
        btn.addEventListener('mousedown', (e) => e.preventDefault());
    });
}

// ==================== File Operations ====================
function newDocument() {
    if (editor.innerText.trim() && !confirm('Clear current document? Unsaved changes will be lost.')) {
        return;
    }
    editor.innerHTML = '';
    lastSaveTime = null;
    updateStats();
    focusEditor();
}

function openFile() {
    fileInput.click();
}

function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        const content = event.target.result;
        if (file.name.endsWith('.html')) {
            editor.innerHTML = content;
        } else {
            editor.innerHTML = `<p>${content.replace(/\n/g, '<br>')}</p>`;
        }
        updateStats();
    };
    reader.readAsText(file);
    fileInput.value = '';
}

function saveDocument() {
    const text = editor.innerText;
    const filename = `document_${new Date().toISOString().slice(0, 10)}.txt`;
    downloadFile(text, filename, 'text/plain');
    lastSaveTime = new Date();
    updateLastSavedTime();
}

function exportHTML() {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            max-width: 900px;
            margin: 0 auto;
            padding: 2rem;
            line-height: 1.8;
            color: #333;
        }
        h1, h2, h3, h4, h5, h6 { color: #222; margin-top: 1.5rem; }
    </style>
</head>
<body>
    ${editor.innerHTML}
</body>
</html>`;
    const filename = `document_${new Date().toISOString().slice(0, 10)}.html`;
    downloadFile(html, filename, 'text/html');
}

function exportTXT() {
    const text = editor.innerText;
    const filename = `document_${new Date().toISOString().slice(0, 10)}.txt`;
    downloadFile(text, filename, 'text/plain');
}

function exportPDF() {
    const element = document.createElement('div');
    element.innerHTML = editor.innerHTML;
    element.style.padding = '20px';
    
    const opt = {
        margin: 10,
        filename: `document_${new Date().toISOString().slice(0, 10)}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().set(opt).from(element).save();
}

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// ==================== Formatting ====================
function execCommand(command, value = false) {
    document.execCommand(command, false, value);
    updateButtonStates();
    focusEditor();
}

function createLink() {
    const url = prompt('Enter URL:');
    if (url) {
        document.execCommand('createLink', false, url);
    }
    focusEditor();
}

function insertImage() {
    const url = prompt('Enter image URL:');
    if (url) {
        document.execCommand('insertImage', false, url);
    }
    focusEditor();
}

function clearFormatting() {
    document.execCommand('removeFormat', false);
    focusEditor();
}

// ==================== Button States ====================
function updateButtonStates() {
    const formatButtons = {
        'bold': 'bold',
        'italic': 'italic',
        'underline': 'underline',
        'strikethrough': 'strikeThrough',
        'superscript': 'superscript',
        'subscript': 'subscript',
        'orderedList': 'insertOrderedList',
        'unorderedList': 'insertUnorderedList',
        'alignLeft': 'justifyLeft',
        'alignCenter': 'justifyCenter',
        'alignRight': 'justifyRight',
        'alignJustify': 'justifyFull'
    };

    Object.keys(formatButtons).forEach(buttonId => {
        const button = document.getElementById(buttonId);
        const command = formatButtons[buttonId];
        const isActive = document.queryCommandState(command);
        
        if (isActive) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
}

// ==================== Statistics ====================
function updateStats() {
    const text = editor.innerText;
    const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
    const charCount = text.replace(/\s/g, '').length;
    const charCountWithSpaces = text.length;

    document.getElementById('wordCount').textContent = 
        `Words: ${wordCount} | Characters: ${charCount}`;

    // Update stats modal
    document.getElementById('statsWords').textContent = wordCount;
    document.getElementById('statsCharacters').textContent = charCount;
    document.getElementById('statsCharactersWithSpaces').textContent = charCountWithSpaces;
    
    const paragraphs = editor.querySelectorAll('p, h1, h2, h3, h4, h5, h6').length;
    document.getElementById('statsParagraphs').textContent = paragraphs;
    
    const readingTime = Math.ceil(wordCount / 200);
    document.getElementById('statsReadingTime').textContent = `${readingTime} min`;
}

function openStatsModal() {
    updateStats();
    statsModal.classList.add('active');
}

function closeStatsModal() {
    statsModal.classList.remove('active');
}

// ==================== Theme ====================
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
    updateThemeIcon();
}

function updateThemeIcon() {
    const icon = document.querySelector('#themeToggle i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// Load saved theme
function loadSavedTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        updateThemeIcon();
    }
}

// ==================== Auto Save ====================
function autoSave() {
    if (autoSaveTimer) clearTimeout(autoSaveTimer);
    
    autoSaveTimer = setTimeout(() => {
        const content = editor.innerHTML;
        localStorage.setItem('autoSaveContent', content);
        lastSaveTime = new Date();
        updateLastSavedTime();
    }, 2000);
}

function updateLastSavedTime() {
    if (lastSaveTime) {
        const timeStr = lastSaveTime.toLocaleTimeString();
        document.getElementById('lastSaved').textContent = `Last saved: ${timeStr}`;
    }
}

function loadAutoSavedContent() {
    const saved = localStorage.getItem('autoSaveContent');
    if (saved) {
        editor.innerHTML = saved;
        updateStats();
    }
}

// ==================== Keyboard Shortcuts ====================
function handleKeyboardShortcuts(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key.toLowerCase()) {
            case 'b':
                e.preventDefault();
                document.getElementById('bold').click();
                break;
            case 'i':
                e.preventDefault();
                document.getElementById('italic').click();
                break;
            case 'u':
                e.preventDefault();
                document.getElementById('underline').click();
                break;
            case 's':
                e.preventDefault();
                saveDocument();
                break;
            case 'k':
                e.preventDefault();
                document.getElementById('createLink').click();
                break;
        }
    }
}

// ==================== Utilities ====================
function focusEditor() {
    editor.focus();
}

// ==================== Initialize on Load ====================
loadSavedTheme();
loadAutoSavedContent();
