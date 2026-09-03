const GH_TTL = 60 * 60 * 1000;

function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const menu = document.getElementById('nav-menu');

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  menu.addEventListener('click', e => {
    if (!e.target.closest('a')) return;
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  });
}

async function gh(path) {
  const key = 'gh:' + path;
  try {
    const hit = JSON.parse(localStorage.getItem(key));
    if (hit && Date.now() - hit.t < GH_TTL) return hit.data;
  } catch {}

  const res = await fetch('https://api.github.com/' + path);
  if (!res.ok) {
    try {
      const stale = JSON.parse(localStorage.getItem(key));
      if (stale) return stale.data;
    } catch {}
    throw new Error(String(res.status));
  }
  const data = await res.json();
  try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), data })); } catch {}
  return data;
}
initNav();

function initSwitch() {
  const tabs = [...document.querySelectorAll('.switch button')];
  const shots = [...document.querySelectorAll('.stage img')];
  if (!tabs.length) return;

  for (const tab of tabs) {
    tab.addEventListener('click', () => {
      for (const t of tabs) {
        const on = t === tab;
        t.classList.toggle('active', on);
        t.setAttribute('aria-selected', String(on));
      }
      for (const shot of shots) shot.classList.toggle('hidden', shot.dataset.view !== tab.dataset.view);
    });
  }
}

initSwitch();

function platformForBrowser() {
  const ua = navigator.userAgent.toLowerCase();
  const platform = (navigator.userAgentData?.platform || navigator.platform || '').toLowerCase();
  if (/webos/.test(ua)) return 'webos';
  if (/android/.test(ua)) return /tv|afts|bravia|shield/.test(ua) ? 'android-tv' : 'android';
  if (/iphone|ipad|ipod/.test(ua) || (platform === 'macintel' && navigator.maxTouchPoints > 1)) return 'ios';
  if (/tvos|appletv/.test(ua)) return 'tvos';
  if (/mac/.test(platform)) return 'macos';
  if (/win/.test(platform)) return 'windows';
  if (/linux/.test(platform) || /linux/.test(ua)) return 'linux';
  return null;
}

function assetFor(platform, assets) {
  const names = {
    windows: [/\.exe$/i, /windows/i],
    macos: [/\.dmg$/i, /macos|darwin|universal/i],
    linux: [/\.appimage$/i],
    deb: [/\.deb$/i],
    rpm: [/\.rpm$/i],
    appimage: [/\.appimage$/i],
    webos: [/\.ipk$/i, /webos/i],
    android: [/\.apk$/i, /android(?!.*tv)/i],
    'android-tv': [/\.apk$/i, /android.?tv|tv/i],
    ios: [/\.ipa$/i, /ios(?!.*tv)/i],
    tvos: [/\.ipa$/i, /tvos|tvos/i],
  };
  const tests = names[platform] || [];
  return assets.find(asset => tests.every(test => test.test(asset.name)))
    || assets.find(asset => tests.some(test => test.test(asset.name)));
}

async function initDownloads() {
  const status = document.getElementById('download-status');
  const current = platformForBrowser();
  const buttons = [...document.querySelectorAll('[data-download]')];
  const linuxOptions = document.querySelector('[data-linux-options]');
  const smart = document.getElementById('smart-download');
  const smartTitle = document.getElementById('smart-download-title');
  const smartMeta = document.getElementById('smart-download-meta');
  const primary = document.getElementById('primary-download');
  const labels = {
    windows: 'Windows', macos: 'macOS', linux: 'Linux', webos: 'webOS',
    android: 'Android', 'android-tv': 'Android TV', ios: 'iOS', tvos: 'tvOS',
  };
  const extensions = {
    windows: '.exe', macos: '.dmg', linux: '.deb · .rpm · AppImage', webos: '.ipk',
    android: '.apk', 'android-tv': '.apk', ios: '.ipa', tvos: '.ipa',
  };
  let assets = [];
  let releaseUrl = 'https://github.com/FluxaMedia/fluxa/releases/latest';

  if (current) {
    const card = document.querySelector(`[data-platform="${current}"]`);
    card?.classList.add('recommended');
    status.textContent = current === 'linux'
      ? 'Linux detected. Choose the package that fits your distribution.'
      : `${labels[current]} detected. The right package is ready.`;
    smartTitle.textContent = `${labels[current]} · ${extensions[current]}`;
    smartMeta.textContent = current === 'linux' ? 'Choose a Linux package' : 'Latest release on GitHub';
    primary.lastChild.textContent = ` Download for ${labels[current]}`;
  } else {
    status.textContent = 'Choose a build for your device.';
  }

  try {
    const release = await gh('repos/FluxaMedia/fluxa/releases/latest');
    assets = release.assets || [];
    releaseUrl = release.html_url || releaseUrl;
  } catch {
    status.textContent = current ? 'Your device was detected. Release downloads will open on GitHub.' : 'Choose a build on GitHub.';
  }

  const download = platform => {
    const asset = assetFor(platform, assets);
    window.location.assign(asset?.browser_download_url || releaseUrl);
  };

  const toggleLinux = () => {
    linuxOptions.hidden = !linuxOptions.hidden;
    smart?.setAttribute('aria-expanded', String(!linuxOptions.hidden));
  };

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const platform = button.dataset.download;
      if (platform === 'linux') {
        return toggleLinux();
      }
      download(platform);
    });
  }
  for (const option of document.querySelectorAll('[data-linux-format]')) {
    option.addEventListener('click', () => download(option.dataset.linuxFormat));
  }

  if (primary) {
    primary.addEventListener('click', () => {
      if (!current) return document.getElementById('download')?.scrollIntoView({ behavior: 'smooth' });
      if (current === 'linux') {
        document.getElementById('download')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        if (linuxOptions.hidden) toggleLinux();
        return;
      }
      download(current);
    });
  }

  if (smart) {
    smart.addEventListener('click', () => {
      if (!current) return document.querySelector('[data-platform]')?.focus();
      if (current === 'linux') return toggleLinux();
      download(current);
    });
  }
}

initDownloads();

function initDemo() {
  const video = document.getElementById('demo-video');
  const skip = document.getElementById('demo-skip');
  const fill = document.getElementById('demo-fill');
  if (!video || !skip || !fill) return;
  const INTRO_END = 5.2;
  skip.hidden = false;
  const paint = () => {
    const shown = video.currentTime < INTRO_END;
    skip.classList.toggle('on', shown);
    skip.tabIndex = shown ? 0 : -1;
    if (video.duration) fill.style.width = (video.currentTime / video.duration) * 100 + '%';
  };
  video.addEventListener('timeupdate', paint);
  video.addEventListener('loadedmetadata', paint);
  skip.addEventListener('click', () => { video.currentTime = INTRO_END; paint(); });
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) entry.isIntersecting ? video.play().catch(() => {}) : video.pause();
  }, { threshold: 0.35 });
  observer.observe(video);
}

initDemo();
