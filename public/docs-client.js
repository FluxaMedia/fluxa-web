(function () {
const labels = document.currentScript.dataset;
const root = document.documentElement;
const BASE = root.dataset.base || '';
const LOCALE = root.dataset.locale || 'en';
const PREFIX = LOCALE === 'en' ? '' : '/' + LOCALE;

const esc = s => String(s ?? '').replace(/[&<>"]/g, c =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function initSidebar() {
  const btn = document.getElementById('side-toggle');
  const tree = document.getElementById('tree');
  if (!btn || !tree) return;
  btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(tree.classList.toggle('open')));
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !tree.classList.contains('open')) return;
    tree.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    btn.focus();
  });
}

function highlight(text, terms) {
  let out = esc(text);
  for (const t of terms) {
    if (t.length < 2) continue;
    out = out.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
  }
  return out;
}

function excerpt(text, terms) {
  const lower = text.toLowerCase();
  let at = -1;
  for (const t of terms) {
    const i = lower.indexOf(t);
    if (i >= 0 && (at < 0 || i < at)) at = i;
  }
  if (at < 0) return text.slice(0, 120);
  const start = Math.max(0, at - 40);
  return (start > 0 ? '…' : '') + text.slice(start, start + 140) + (text.length > start + 140 ? '…' : '');
}

let searchIndex = null;
const loadIndex = async () => {
  if (!searchIndex) searchIndex = await (await fetch(BASE + PREFIX + '/search.json')).json();
  return searchIndex;
};

function initSearch(input, results) {
  if (!input || !results) return;

  let selected = -1;

  function place() {
    const box = input.getBoundingClientRect();
    results.style.top = `${box.bottom + 6}px`;
    results.style.left = `${box.left}px`;
    results.style.width = `${Math.max(box.width, Math.min(352, window.innerWidth - box.left - 16))}px`;
  }
  window.addEventListener('scroll', place, { passive: true });
  window.addEventListener('resize', place);

  function render(matches, terms) {
    selected = -1;
    place();
    if (!matches.length) {
      results.innerHTML =
        '<div class="search-empty">' +
        `<div class="search-empty-title">${esc(results.dataset.empty || 'No matches')}</div>` +
        `<div class="search-empty-sub">${esc(results.dataset.emptyHint || 'Try a shorter or different term.')}</div>` +
        '</div>';
    } else {
      results.innerHTML = matches.slice(0, 8).map(r =>
        `<a class="search-result" href="${BASE}${PREFIX}/docs/${esc(r.slug)}${r.anchor ? '#' + esc(r.anchor) : ''}">` +
          `<div class="search-result-title">${highlight(r.title, terms)}</div>` +
          `<div class="search-result-page">${esc(r.pageTitle)}</div>` +
          `<div class="search-result-snippet">${highlight(r.excerpt, terms)}</div>` +
        '</a>').join('');
    }
    results.classList.add('visible');
  }

  async function doSearch(raw) {
    const query = raw.trim().toLowerCase();
    if (query.length < 2) { results.classList.remove('visible'); return; }
    const terms = query.split(/\s+/).filter(Boolean);
    const data = await loadIndex();
    const matches = [];

    for (const page of data) {
      const head = (page.title + ' ' + page.description + ' ' + page.intro).toLowerCase();
      if (terms.every(t => head.includes(t))) {
        matches.push({
          slug: page.slug, anchor: '', title: page.title,
          pageTitle: page.section, excerpt: excerpt(page.description || page.intro, terms),
        });
      }
      for (const s of page.sections) {
        const hay = (s.title + ' ' + s.content).toLowerCase();
        if (terms.every(t => hay.includes(t))) {
          matches.push({
            slug: page.slug, anchor: s.anchor, title: s.title,
            pageTitle: page.title, excerpt: excerpt(s.content, terms),
          });
        }
      }
    }
    render(matches, terms);
  }

  function move(delta) {
    const items = [...results.querySelectorAll('.search-result')];
    if (!items.length) return;
    if (selected >= 0) items[selected].classList.remove('selected');
    selected = (selected + delta + items.length) % items.length;
    items[selected].classList.add('selected');
    items[selected].scrollIntoView({ block: 'nearest' });
  }

  input.addEventListener('input', e => doSearch(e.target.value));
  input.addEventListener('focus', e => { if (e.target.value.trim()) doSearch(e.target.value); });
  input.addEventListener('keydown', e => {
    if (!results.classList.contains('visible')) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      move(e.key === 'ArrowDown' ? 1 : -1);
    } else if (e.key === 'Enter') {
      const item = results.querySelectorAll('.search-result')[selected];
      if (item) { e.preventDefault(); location.href = item.href; }
    } else if (e.key === 'Escape') {
      results.classList.remove('visible');
      input.blur();
    }
  });

  document.addEventListener('click', e => {
    if (!results.contains(e.target) && e.target !== input) results.classList.remove('visible');
  });
}

function initSearchShortcut() {
  const input = document.getElementById('search-input');
  if (!input) return;
  document.addEventListener('keydown', e => {
    if (e.key === '/' && !/input|textarea/i.test(document.activeElement.tagName)) {
      e.preventDefault();
      input.focus();
    }
  });
}

function initFallbackLinks() {
  if (root.dataset.fallback !== 'true' || !PREFIX) return;
  document.querySelectorAll('.content a[href]').forEach(a => {
    const href = a.getAttribute('href');
    if (!href.startsWith(BASE + '/docs/')) return;
    a.setAttribute('href', BASE + PREFIX + href.slice(BASE.length));
  });
}

function initHeadingAnchors() {
  document.querySelectorAll('.content h2[id], .content h3[id]').forEach(h => {
    const a = document.createElement('a');
    a.className = 'heading-anchor';
    a.href = '#' + h.id;
    a.setAttribute('aria-label', 'Link to this section');
    a.textContent = '#';
    h.appendChild(a);
  });
}

function initTables() {
  document.querySelectorAll('.content table').forEach(table => {
    if (table.parentElement.classList.contains('table-scroll')) return;
    const wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    table.before(wrap);
    wrap.appendChild(table);
  });
}

function initCopyButtons() {
  document.querySelectorAll('.content pre').forEach(pre => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText.replace(/^Copy\n/, ''));
        btn.textContent = 'Copied';
        setTimeout(() => { btn.textContent = 'Copy'; }, 1500);
      } catch {}
    });
    pre.appendChild(btn);
  });
}

function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  btn.addEventListener('click', () => window.scrollTo({ top: 0 }));
  window.addEventListener('scroll', () => {
    btn.classList.toggle('show', window.scrollY > 900);
  }, { passive: true });
}

function initExternalLinks() {
  document.querySelectorAll('a[target="_blank"]').forEach(a => {
    const rel = (a.getAttribute('rel') || '').split(/\s+/).filter(Boolean);
    if (!rel.includes('noopener')) rel.push('noopener');
    a.setAttribute('rel', rel.join(' '));
  });
}

const PREVIEW_PATIENCE = 60000;

function initPreviews() {
  document.querySelectorAll('.preview').forEach(figure => {
    const box = figure.querySelector('.preview-box');
    const still = box.querySelector('img');
    const { form, screen } = figure.dataset;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn small';
    button.textContent = labels.start;
    figure.querySelector('figcaption').prepend(button);

    const status = document.createElement('p');
    status.setAttribute('role', 'status');
    figure.querySelector('figcaption').append(status);
    let stop = null;

    function start() {
      const frame = document.createElement('iframe');
      frame.title = still.alt;
      frame.width = still.getAttribute('width');
      frame.height = still.getAttribute('height');
      const fit = new ResizeObserver(() => {
        frame.style.transform = `scale(${box.clientWidth / frame.width})`;
      });
      const close = message => {
        clearTimeout(timer);
        fit.disconnect();
        window.removeEventListener('message', receive);
        frame.remove();
        figure.classList.remove('live');
        button.textContent = labels.start;
        status.textContent = message;
        stop = null;
      };
      const timer = setTimeout(close, PREVIEW_PATIENCE, labels.failed);
      const receive = ({ source, data }) => {
        if (source !== frame.contentWindow || data?.from !== 'fluxa-studio') return;
        if (data.failed) close(labels.failed);
        if (!data.ready) return;
        clearTimeout(timer);
        status.textContent = '';
        frame.contentWindow.postMessage({ ask: 'screen', id: 1, route: screen }, new URL(labels.studio).origin);
        figure.classList.add('live');
      };
      window.addEventListener('message', receive);
      frame.src = `${labels.studio}?form=${form}`;
      box.append(frame);
      fit.observe(box);
      button.textContent = labels.stop;
      status.textContent = labels.starting;
      stop = close;
    }

    button.addEventListener('click', () => (stop ? stop('') : start()));
  });
}

function openHashTarget() {
  if (!location.hash) return;
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!target) return;
  const faq = target.closest('details');
  if (faq) faq.open = true;
  target.scrollIntoView({ block: 'start' });
  target.classList.add('jump-highlight');
  setTimeout(() => target.classList.remove('jump-highlight'), 1600);
}

function initTocSpy() {
  const rail = document.querySelector('.toc');
  if (!rail) return;
  const links = new Map(
    [...rail.querySelectorAll('a')].map(a => [decodeURIComponent(a.hash.slice(1)), a])
  );
  const spy = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const link = links.get(entry.target.id);
      if (link) link.classList.toggle('active', entry.isIntersecting);
    }
  }, { rootMargin: '-104px 0px -70% 0px' });
  links.forEach((_, id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initSidebar();
  initSearch(document.getElementById('search-input'), document.getElementById('search-results'));
  initSearchShortcut();
  initFallbackLinks();
  initHeadingAnchors();
  initTables();
  initCopyButtons();
  initExternalLinks();
  initPreviews();
  initBackToTop();
  initTocSpy();
  openHashTarget();
});
})();
