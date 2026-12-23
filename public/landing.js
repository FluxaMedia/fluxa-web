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
  const heroLink = document.querySelector('[data-primary-download]');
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
  const version = release.tag_name || release.name || 'latest release';
  const notes = document.querySelector('[data-release-notes]');
  if (notes) notes.href = releaseUrl;

  for (const link of document.querySelectorAll('[data-format]')) {
    const matches = assetsFor(link.dataset.format, release.assets);
    link.href = matches.length === 1 ? matches[0].browser_download_url : releaseUrl;
    link.classList.toggle('is-recommended', link.dataset.os === platform);
  }

  const assets = platform ? assetsFor(heroFormat, release.assets) : [];
  if (heroLink && assets.length === 1) {
    heroLink.href = assets[0].browser_download_url;
    heroLink.setAttribute('aria-label', `Download Fluxa ${version} for ${platform}`);
  }
}

initDownloads();
