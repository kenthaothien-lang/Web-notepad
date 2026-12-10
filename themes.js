const THEME_DIR = 'themes/'
const ThemeSelect = document.getElementById('Theme')
const ThemeLink = document.getElementById('theme_link')

// certified Claude coded
// Fallback list: used if the server can't list the folder.
// Add your theme file names here.
const FALLBACK_THEMES = ['design.css', 'noborder.css']

// Try to read the folder listing (works with `python -m http.server`).
async function getThemeFiles() {
    try {
        const res = await fetch(THEME_DIR)
        if (!res.ok) throw new Error('no listing')
        const html = await res.text()
        const doc = new DOMParser().parseFromString(html, 'text/html')
        const files = []
        for (const a of doc.querySelectorAll('a')) {
            const href = decodeURIComponent(a.getAttribute('href') || '')
            if (href.endsWith('.css')) files.push(href.split('/').pop())
        }
        if (files.length) return files
    } catch (e) {}
    return FALLBACK_THEMES
}

function applyTheme(file) {
    ThemeLink.href = THEME_DIR + file
    try { localStorage.setItem('theme', file) } catch (e) {}
}

async function loadThemes() {
    const files = await getThemeFiles()

    // the "for i in" part
    for (const file of files) {
        const opt = document.createElement('option')
        opt.value = file
        opt.textContent = file.replace('.css', '')
        ThemeSelect.appendChild(opt)
    }

    let saved = null
    try { saved = localStorage.getItem('theme') } catch (e) {}
    if (saved && files.includes(saved)) {
        ThemeSelect.value = saved
        applyTheme(saved)
    }
}

ThemeSelect.addEventListener('change', () => applyTheme(ThemeSelect.value))
loadThemes()
