function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');
  if (!toggle || !menu) return;
  const close = (restoreFocus = false) => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
    if (restoreFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  menu.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) close(true);
  });
  document.addEventListener('click', event => { if (!event.target.closest('.nav')) close(); });
  document.querySelector('.nav').addEventListener('focusout', event => {
    if (!event.currentTarget.contains(event.relatedTarget)) close();
  });
  matchMedia('(min-width: 600px)').addEventListener('change', () => close());
}

function platformForBrowser() {
  const ua = navigator.userAgent.toLowerCase();
  const platform = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
  if (/webos/.test(ua)) return 'webos';
  if (/android/.test(ua)) return /tv|afts|bravia|shield/.test(ua) ? 'android-tv' : 'android';
  if (/tvos|appletv/.test(ua)) return 'tvos';
  if (/iphone|ipad|ipod/.test(ua) || (platform === 'macintel' && navigator.maxTouchPoints > 1)) return 'ios';
  if (/mac/.test(platform)) return 'macos';
  if (/win/.test(platform)) return 'windows';
  if (/linux/.test(platform) || /linux/.test(ua)) return 'linux';
  return null;
}

// Never guess a package when mobile/TV or CPU variants are ambiguous.
function assetsFor(platform, assets) {
  const television = /android[-_. ]?tv|tvos|appletv|(?:^|[-_. ])tv(?:[-_. ]|$)/i;
  const matches = {
    windows: name => /\.exe$/i.test(name),
    macos: name => /\.dmg$/i.test(name),
    deb: name => /\.deb$/i.test(name),
    rpm: name => /\.rpm$/i.test(name),
    appimage: name => /\.appimage$/i.test(name),
    android: name => /\.apk$/i.test(name) && !television.test(name),
    'android-tv': name => /\.apk$/i.test(name) && television.test(name),
    webos: name => /\.ipk$/i.test(name),
    ios: name => /\.ipa$/i.test(name) && !television.test(name),
    tvos: name => /\.ipa$/i.test(name) && television.test(name),
  };
  return assets.filter(asset => typeof asset.name === 'string' && matches[platform]?.(asset.name));
}

const platformNames = {
  windows: 'Windows', macos: 'macOS', appimage: 'Linux', android: 'Android',
  'android-tv': 'Android TV', ios: 'iOS', tvos: 'tvOS', webos: 'webOS',
};
function setAssetLink(link, matches, fallback) {
  if (!link) return;
  const format = link.dataset.format;
  const platformName = platformNames[format] || format;
  const nameNode = link.querySelector('.platform-option-name');
  if (matches.length === 1) {
    const asset = matches[0];
    link.href = asset.browser_download_url;
    if (nameNode) nameNode.textContent = `Download for ${platformName}`;
    link.removeAttribute('aria-label');
    return;
  }
  link.href = fallback;
  if (nameNode) nameNode.textContent = `View ${platformName} releases`;
  link.setAttribute('aria-label', `View ${platformName} releases`);
}

function initDownloadTabs(selectedGroup) {
  const tabs = [...document.querySelectorAll('[data-download-tab]')];
  const panels = [...document.querySelectorAll('[data-download-panel]')];
  if (!tabs.length || !panels.length) return;
  const activate = (group, moveFocus = false) => {
    for (const tab of tabs) {
      const selected = tab.dataset.downloadTab === group;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && moveFocus) tab.focus();
    }
    for (const panel of panels) panel.hidden = panel.dataset.downloadPanel !== group;
  };
  for (const tab of tabs) {
    tab.addEventListener('click', () => activate(tab.dataset.downloadTab));
    tab.addEventListener('keydown', event => {
      const index = tabs.indexOf(tab);
      let next = null;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== null) {
        event.preventDefault();
        activate(tabs[next].dataset.downloadTab, true);
      }
    });
  }
  activate(selectedGroup);
}

async function initDownloads() {
  const releases = 'https://github.com/FluxaMedia/fluxa/releases/latest';
  const platform = platformForBrowser();
  const heroLink = document.querySelector('[data-primary-download="auto"]');
  const groupByPlatform = { windows: 'desktop', macos: 'desktop', linux: 'desktop', android: 'mobile', ios: 'mobile', 'android-tv': 'tv', tvos: 'tv', webos: 'tv' };
  const selectedGroup = groupByPlatform[platform] ?? 'desktop';
  const heroFormat = platform === 'linux' ? 'appimage' : platform;
  initDownloadTabs(selectedGroup);

  const cacheKey = 'fluxa:latest-release';
  let release = null;
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey));
    if (cached && Date.now() - cached.time < 3600000 && Array.isArray(cached.data?.assets)) release = cached.data;
  } catch { /* Storage can be unavailable in private browsing. */ }

  if (!release) {
    try {
      const response = await fetch('https://api.github.com/repos/FluxaMedia/fluxa/releases/latest', { signal: AbortSignal.timeout(8000) });
      if (!response.ok) throw new Error('Release request failed: ' + response.status);
      release = await response.json();
      if (!Array.isArray(release.assets)) throw new Error('Release assets are unavailable');
      try { localStorage.setItem(cacheKey, JSON.stringify({ time: Date.now(), data: release })); } catch { /* Downloads do not require storage. */ }
    } catch { return; }
  }

  const releaseUrl = release.html_url || releases;
  const version = release.tag_name || release.name || 'Latest release';
  const notes = document.querySelector('[data-release-notes]');
  if (notes) notes.href = release.html_url || releases;

  for (const link of document.querySelectorAll('.platform-option[data-format]')) {
    setAssetLink(link, assetsFor(link.dataset.format, release.assets), releaseUrl);
    link.classList.toggle('is-recommended', link.dataset.os === platform);
  }
  for (const link of document.querySelectorAll('.platform-format[data-format]')) {
    const matches = assetsFor(link.dataset.format, release.assets);
    link.href = matches.length === 1 ? matches[0].browser_download_url : releaseUrl;
  }
  document.querySelector('.platform-linux')?.classList.toggle('is-recommended', platform === 'linux');

  const selectedAssets = platform ? assetsFor(heroFormat, release.assets) : [];
  const primaryAsset = selectedAssets.length === 1 ? selectedAssets[0] : null;
  if (heroLink && primaryAsset) {
    heroLink.href = primaryAsset.browser_download_url;
    heroLink.setAttribute('aria-label', `Get Fluxa ${version} for ${platform}`);
  } else if (heroLink) {
    heroLink.href = releaseUrl;
    heroLink.setAttribute('aria-label', 'Choose a Fluxa release for your device');
  }
}

async function initRepositoryProof() {
  const section = document.querySelector('[data-repo-proof]');
  if (!section) return;
  const cacheKey = 'fluxa:repo-proof';
  let data = null;
  try {
    const cached = JSON.parse(localStorage.getItem(cacheKey));
    if (cached && Date.now() - cached.time < 3600000 && cached.data?.contributors) data = cached.data;
  } catch { /* Storage can be unavailable in private browsing. */ }

  if (!data) {
    try {
      const headers = { Accept: 'application/vnd.github+json' };
      const [repoResponse, contributorsResponse] = await Promise.all([
        fetch('https://api.github.com/repos/FluxaMedia/fluxa', { headers, signal: AbortSignal.timeout(8000) }),
        fetch('https://api.github.com/repos/FluxaMedia/fluxa/contributors?per_page=8', { headers, signal: AbortSignal.timeout(8000) }),
      ]);
      if (!repoResponse.ok || !contributorsResponse.ok) throw new Error('Repository metadata unavailable');
      const [repo, contributors] = await Promise.all([repoResponse.json(), contributorsResponse.json()]);
      if (!Array.isArray(contributors) || !contributors.length) throw new Error('Contributor metadata unavailable');
      const pagination = contributorsResponse.headers.get('Link') || '';
      const lastPage = pagination.match(/[?&]page=(\d+)>; rel="last"/);
      data = {
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        contributorCount: lastPage ? Number(lastPage[1]) : contributors.length,
        contributors: contributors.slice(0, 8).map(({ login, html_url, avatar_url }) => ({ login, html_url, avatar_url })),
      };
      try { localStorage.setItem(cacheKey, JSON.stringify({ time: Date.now(), data })); } catch { /* Stats do not require storage. */ }
    } catch { return; }
  }

  const number = value => new Intl.NumberFormat('en-US', { notation: value >= 1000 ? 'compact' : 'standard', maximumFractionDigits: 1 }).format(value);
  const setCount = (selector, value, singular, plural) => {
    const count = section.querySelector(selector);
    count.textContent = number(value);
    count.nextElementSibling.textContent = value === 1 ? singular : plural;
  };
  setCount('[data-repo-stars]', data.stars, 'star', 'stars');
  setCount('[data-repo-forks]', data.forks, 'fork', 'forks');
  setCount('[data-repo-contributors]', data.contributorCount, 'contributor', 'contributors');
  const list = section.querySelector('[data-contributor-list]');
  for (const contributor of data.contributors) {
    const link = document.createElement('a');
    link.href = contributor.html_url;
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = contributor.login;
    const image = document.createElement('img');
    image.src = contributor.avatar_url;
    image.alt = contributor.login;
    image.loading = 'lazy';
    link.append(image);
    list.append(link);
  }
  section.hidden = false;
}

initNav();
document.querySelector('[data-copy-install]')?.addEventListener('click', async event => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(button.previousElementSibling.textContent);
    button.classList.add('copied');
    setTimeout(() => button.classList.remove('copied'), 1600);
  } catch {}
});
initDownloads();
initRepositoryProof();

function initSkipDemo(player) {
  const video = player.querySelector('video');
  const progress = player.querySelector('[data-progress]');
  const time = player.querySelector('[data-time]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const introEnd = 6;
  const filmAt = t => (t < introEnd ? 13 + t : 82 + t - introEnd);
  const clock = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  let visible = false;
  let skipped = false;
  let frame = 0;

  const tick = () => {
    const t = video.currentTime;
    if (t < 1 && skipped) skipped = false;
    const intro = t < introEnd && !skipped;
    player.classList.toggle('is-intro', intro);
    player.classList.toggle('is-aiming', intro && t > 1.4);
    player.classList.toggle('is-pressed', intro && t > 2.6);
    if (intro && t > 2.8) {
      skipped = true;
      video.currentTime = introEnd;
    }
    const film = filmAt(video.currentTime);
    progress.style.width = `${(film / 596) * 100}%`;
    time.textContent = `${clock(film)} / 9:56`;
    frame = video.paused ? 0 : requestAnimationFrame(tick);
  };

  const update = () => {
    if (visible && !reduced.matches && !document.hidden) {
      video.loop = true;
      video.play().then(() => { cancelAnimationFrame(frame); frame = requestAnimationFrame(tick); }).catch(() => {});
    } else {
      video.pause();
    }
  };

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; update(); }, { threshold: 0.35 }).observe(player);
  document.addEventListener('visibilitychange', update);
  reduced.addEventListener('change', update);
}

document.querySelectorAll('[data-skip-demo]').forEach(initSkipDemo);
