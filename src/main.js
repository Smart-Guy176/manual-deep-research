import './style.css';

const icons = {
  grid: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  compass: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2 5.6-5.6 2 2-5.6 5.6-2Z"/></svg>',
  bookmark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.7A1.7 1.7 0 0 1 7.7 3h8.6A1.7 1.7 0 0 1 18 4.7V21l-6-3.5L6 21V4.7Z"/></svg>',
  archive: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M6 7v12h12V7M5 4h14v3H5zM10 11h4"/></svg>',
  settings: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z"/><path d="m19.4 15 .1.1a1.8 1.8 0 1 1-2.6 2.6l-.1-.1a1.8 1.8 0 0 0-3.1 1.3v.2a1.8 1.8 0 1 1-3.6 0v-.2a1.8 1.8 0 0 0-3.1-1.3l-.1.1a1.8 1.8 0 1 1-2.6-2.6l.1-.1A1.8 1.8 0 0 0 4.1 12 1.8 1.8 0 0 0 2.8 8.9h-.1a1.8 1.8 0 1 1 0-3.6h.1a1.8 1.8 0 0 0 1.3-3.1l-.1-.1a1.8 1.8 0 1 1 2.6-2.6l.1.1A1.8 1.8 0 0 0 9.8 1 1.8 1.8 0 0 0 13 2.2v.2a1.8 1.8 0 1 1 3.6 0v-.2a1.8 1.8 0 0 0 3.1 1.3l.1-.1a1.8 1.8 0 1 1 2.6 2.6l-.1.1a1.8 1.8 0 0 0 1.3 3.1h.2a1.8 1.8 0 1 1 0 3.6h-.2a1.8 1.8 0 0 0-1.3 3.1Z" transform="scale(.78) translate(3.4 3.4)"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
  external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8"/><path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>',
  dots: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.5" fill="currentColor" stroke="none"/></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
};

const defaultProjects = [
  { name: 'The future of remote work', tag: 'Strategy', color: 'purple', progress: 72, date: 'Edited 2h ago', sources: 18, active: true },
  { name: 'Climate adaptation in cities', tag: 'Policy', color: 'blue', progress: 38, date: 'Edited yesterday', sources: 11 },
  { name: 'Quiet leadership', tag: 'Personal', color: 'orange', progress: 16, date: 'Edited 4 days ago', sources: 6 }
];
let projects = loadProjects();

function loadProjects() {
  try {
    const saved = JSON.parse(localStorage.getItem('fieldnotes-projects'));
    if (!Array.isArray(saved)) return defaultProjects.map(project => ({ ...project }));
    return saved.filter(project => project && typeof project.name === 'string').map(project => ({
      name: project.name.slice(0, 80), tag: typeof project.tag === 'string' ? project.tag.slice(0, 24) : 'New project',
      color: ['purple', 'blue', 'orange', 'green'].includes(project.color) ? project.color : 'green',
      progress: Math.max(0, Math.min(100, Number(project.progress) || 0)), date: typeof project.date === 'string' ? project.date.slice(0, 40) : 'Edited recently', sources: Math.max(0, Number(project.sources) || 0), active: project.active === true
    }));
  } catch { return defaultProjects.map(project => ({ ...project })); }
}
function saveProjects() { try { localStorage.setItem('fieldnotes-projects', JSON.stringify(projects)); } catch { toast('Could not save this project on this device.'); } }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character])); }
function projectCard(p, i) {
  const progress = Math.max(0, Math.min(100, Number(p.progress) || 0));
  return `<article class="project-card ${p.active ? 'active' : ''}" data-project="${i}">
    <div class="card-top"><span class="tag ${escapeHTML(p.color)}">${escapeHTML(p.tag)}</span><button class="icon-button card-menu" aria-label="More options for ${escapeHTML(p.name)}">${icons.dots}</button></div>
    <h3>${escapeHTML(p.name)}</h3><p class="muted">${Number(p.sources) || 0} sources <span>·</span> ${escapeHTML(p.date)}</p>
    <div class="progress-meta"><span>Research progress</span><strong>${progress}%</strong></div>
    <div class="progress" aria-label="${progress}% complete"><i style="width:${progress}%"></i></div>
  </article>`;
}

function render() {
  document.querySelector('#app').innerHTML = `<div class="shell">
    <aside class="sidebar" aria-label="Main navigation">
      <div class="brand"><span class="brand-mark">F</span><span>fieldnotes</span></div>
      <button class="new-project" id="newProject">${icons.plus}<span>New project</span><kbd>N</kbd></button>
      <nav class="nav"><div class="nav-label">Workspace</div>
        <a class="nav-item selected" href="#projects" data-view="projects">${icons.grid}<span>All projects</span><b>${projects.length}</b></a>
        <a class="nav-item" href="#explore" data-view="explore">${icons.compass}<span>Explore</span></a>
        <a class="nav-item" href="#saved" data-view="saved">${icons.bookmark}<span>Saved sources</span><b>12</b></a>
        <div class="nav-label second">Library</div>
        <a class="nav-item" href="#archive" data-view="archive">${icons.archive}<span>Archive</span></a>
      </nav>
      <div class="sidebar-bottom"><a class="nav-item" href="#settings" data-view="settings">${icons.settings}<span>Settings</span></a><div class="profile"><div class="avatar">JD</div><div><strong>Jamie Doe</strong><small>Personal workspace</small></div><button class="icon-button" aria-label="Account options">${icons.dots}</button></div></div>
    </aside>
    <main class="main"><header class="topbar"><button class="mobile-menu" aria-label="Open navigation">☰</button><div class="breadcrumbs"><span>Workspace</span><span>/</span><strong>All projects</strong></div><div class="top-actions"><button class="search-trigger" id="openSearch">${icons.search}<span>Search your workspace</span><kbd>⌘ K</kbd></button><button class="icon-button theme-toggle" id="themeToggle" aria-label="Toggle theme">${icons.sun}</button><div class="avatar small">JD</div></div></header>
      <div class="content" id="content"><div class="eyebrow">${new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date())}</div><div class="heading-row"><div><h1>Good morning, Jamie.</h1><p class="subtitle">Pick up where you left off.</p></div><button class="button primary" id="quickCapture">${icons.plus} Quick capture</button></div>
      <section class="focus-card"><div class="focus-icon">✦</div><div class="focus-copy"><span class="eyebrow">Your focus</span><h2>The future of remote work</h2><p>You've collected 18 sources. Synthesize your findings to move this project forward.</p><div class="focus-actions"><button class="button dark" id="continueBtn">Continue research ${icons.arrow}</button><button class="text-button">View brief</button></div></div><div class="focus-visual"><div class="ring"><strong>72</strong><span>% complete</span></div></div></section>
      <div class="section-heading"><div><h2>Your projects</h2><p class="muted">Keep your questions, sources, and thinking in one place.</p></div><button class="text-button" id="viewAll">View all ${icons.arrow}</button></div>
      <div class="project-grid" id="projectGrid">${projects.map(projectCard).join('')}<button class="add-card" id="addCard">${icons.plus}<strong>Start a new project</strong><span>Turn a question into a clear brief.</span></button></div>
      <section class="bottom-grid"><div class="activity-panel"><div class="section-heading compact"><h2>Recent activity</h2><button class="text-button">See all</button></div><div class="activity"><div class="activity-icon purple">${icons.check}</div><div><p><strong>Research brief</strong> was updated</p><small>The future of remote work <span>·</span> 2 hours ago</small></div><button class="icon-button">${icons.dots}</button></div><div class="activity"><div class="activity-icon blue">${icons.bookmark}</div><div><p><strong>New source</strong> was saved</p><small>Climate adaptation in cities <span>·</span> Yesterday</small></div><button class="icon-button">${icons.dots}</button></div></div><div class="tip-card"><span class="eyebrow">A note for better research</span><h3>Start with a question, not a topic.</h3><p>Specific questions make it easier to spot what's missing and know when you're done.</p><button class="text-button">Read the guide ${icons.arrow}</button></div></section></div></main>
  </div><div class="toast" role="status" aria-live="polite"></div><div class="modal-backdrop" id="modalBackdrop"><div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle"><button class="icon-button close-modal" aria-label="Close">×</button><span class="eyebrow">New project</span><h2 id="modalTitle">What are you curious about?</h2><p class="muted">Give your research a clear starting point. You can refine it later.</p><label for="projectName">Project name</label><input id="projectName" placeholder="e.g. How will AI change education?" maxlength="80"/><div class="modal-actions"><button class="button" id="cancelModal">Cancel</button><button class="button primary" id="createProject">Create project ${icons.arrow}</button></div></div></div><div class="search-backdrop" id="searchBackdrop"><div class="search-modal"><div class="search-input">${icons.search}<input id="searchInput" placeholder="Search projects, sources, notes..." autofocus/><kbd>ESC</kbd></div><div class="search-results" id="searchResults"><p class="muted">Start typing to search your workspace</p></div><div class="search-footer"><span>↑↓ Navigate</span><span>↵ Open</span><span>ESC Close</span></div></div></div>`;
  bindEvents();
}

function toast(message) { const el = document.querySelector('.toast'); el.textContent = message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2800); }
function openModal() { document.querySelector('#modalBackdrop').classList.add('open'); setTimeout(() => document.querySelector('#projectName').focus(), 50); }
function closeModal() { document.querySelector('#modalBackdrop').classList.remove('open'); }
function bindEvents() {
  document.querySelectorAll('[data-view]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); document.querySelectorAll('.nav-item').forEach(x => x.classList.remove('selected')); a.classList.add('selected'); document.querySelector('.sidebar').classList.remove('open'); if (a.dataset.view !== 'projects') toast(`${a.querySelector('span').textContent} is ready for your notes.`); }));
  ['newProject','addCard'].forEach(id => document.querySelector('#'+id).addEventListener('click', openModal));
  document.querySelector('#cancelModal').addEventListener('click', closeModal); document.querySelector('.close-modal').addEventListener('click', closeModal);
  document.querySelector('#modalBackdrop').addEventListener('click', e => { if (e.target.id === 'modalBackdrop') closeModal(); });
  document.querySelector('#createProject').addEventListener('click', createProject);
  document.querySelector('#projectName').addEventListener('keydown', event => { if (event.key === 'Enter') createProject(); });
  function createProject() { const input = document.querySelector('#projectName'); const name = input.value.trim(); if (!name) { input.focus(); return; } const p = { name, tag: 'New project', color: 'green', progress: 0, date: 'Edited just now', sources: 0 }; projects.unshift(p); saveProjects(); document.querySelector('#projectGrid').insertAdjacentHTML('afterbegin', projectCard(p, 0)); const count = document.querySelector('[data-view="projects"] b'); if (count) count.textContent = projects.length; closeModal(); input.value = ''; toast('Project created. Start with your research question.'); }
  document.querySelector('#continueBtn').addEventListener('click', () => toast('Opening your research brief…')); document.querySelector('#quickCapture').addEventListener('click', () => toast('Quick capture is ready — add a source or thought.')); document.querySelector('#viewAll').addEventListener('click', () => toast('You are already viewing all projects.'));
  document.querySelector('#themeToggle').addEventListener('click', () => { document.body.classList.toggle('dark'); localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light'); });
  document.querySelector('.mobile-menu').addEventListener('click', () => document.querySelector('.sidebar').classList.toggle('open'));
  const search = document.querySelector('#searchBackdrop'); const input = document.querySelector('#searchInput');
  const closeSearch = () => search.classList.remove('open'); document.querySelector('#openSearch').addEventListener('click', () => { search.classList.add('open'); input.focus(); }); search.addEventListener('click', e => { if(e.target === search) closeSearch(); });
  input.addEventListener('input', () => { const q = input.value.trim().toLowerCase(); const results = projects.filter(p => p.name.toLowerCase().includes(q) || p.tag.toLowerCase().includes(q)); document.querySelector('#searchResults').innerHTML = q ? (results.length ? results.map((p, index) => `<button class="result" data-result="${index}" data-project-name="${escapeHTML(p.name)}"><span class="result-dot ${escapeHTML(p.color)}"></span><span><strong>${escapeHTML(p.name)}</strong><small>${escapeHTML(p.tag)} · ${Number(p.sources) || 0} sources</small></span>${icons.arrow}</button>`).join('') : '<p class="muted">No matching projects found.</p>') : '<p class="muted">Start typing to search your workspace</p>'; });
  document.querySelector('#searchResults').addEventListener('click', event => { const result = event.target.closest('.result'); if (result) { closeSearch(); toast(`Opening ${result.dataset.projectName}…`); } });
  input.addEventListener('keydown', event => { const results = [...document.querySelectorAll('.result')]; if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); if (!results.length) return; const current = results.indexOf(document.activeElement); results[(current + (event.key === 'ArrowDown' ? 1 : results.length - 1)) % results.length].focus(); } if (event.key === 'Enter' && document.activeElement.classList.contains('result')) document.activeElement.click(); });
  document.querySelectorAll('.card-menu').forEach(button => button.addEventListener('click', event => { event.stopPropagation(); toast('Project actions are coming soon.'); }));
  document.querySelectorAll('.text-button').forEach(button => button.addEventListener('click', () => { if (!button.id && !button.closest('.focus-actions')) toast('This guide will be available in the next release.'); }));
  document.addEventListener('keydown', e => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search.classList.add('open'); input.focus(); } if (e.key === 'Escape') { closeSearch(); closeModal(); } if (e.key.toLowerCase() === 'n' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) openModal(); });
}

render(); if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark');
