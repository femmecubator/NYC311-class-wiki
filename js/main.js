// Map inner section IDs to their page
const innerSections = ['overview','usecase','entrypoints','intents','responses','happypath','edgecases','questions','resources'];

function showPage(pageId, triggerEl) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    if (triggerEl) triggerEl.classList.add('active');
    document.querySelector('.main').scrollTop = 0;
}

function navTo(pageId) {
    // find the sidebar button for this page and activate it
    const btns = document.querySelectorAll('.nav-item');
    let found = null;
    btns.forEach(b => {
        if (b.getAttribute('onclick') && b.getAttribute('onclick').includes("'" + pageId + "'")) found = b;
    });
    showPage(pageId, found);
}

function showInner2(sectionId, triggerEl) {
    const a2 = document.getElementById('pageA');
    a2.querySelectorAll('.inner-section').forEach(s => s.classList.remove('active'));
    a2.querySelectorAll('.inner-tab').forEach(t => t.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    triggerEl.classList.add('active');
    document.querySelector('.main').scrollTop = 0;
}

function showInner(sectionId, triggerEl) {
    innerSections.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('active');
    });
    document.querySelectorAll('.inner-tab').forEach(t => t.classList.remove('active'));
    document.getElementById(sectionId).classList.add('active');
    triggerEl.classList.add('active');
    document.querySelector('.main').scrollTop = 0;
}

function copyCode(button) {
    const pre = button.closest('.code-block').querySelector('pre');
    navigator.clipboard.writeText(pre.textContent).then(() => {
        const orig = button.innerHTML;
        button.innerHTML = `<svg class="copy-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>Copied!`;
        button.classList.add('copied');
        setTimeout(() => { button.innerHTML = orig; button.classList.remove('copied'); }, 2000);
    });
}

// Theme toggle: saved choice wins, otherwise follow the system setting
function currentTheme() {
    return document.documentElement.dataset.theme ||
        (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

function syncThemeButton() {
    const btn = document.getElementById('themeToggle');
    if (!btn) return;
    const dark = currentTheme() === 'dark';
    btn.textContent = dark ? '☀️' : '🌙';
    btn.setAttribute('aria-pressed', String(dark));
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}

function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch (e) {}
    syncThemeButton();
}

document.getElementById('themeToggle').addEventListener('click', () => {
    setTheme(currentTheme() === 'dark' ? 'light' : 'dark');
});
syncThemeButton();
