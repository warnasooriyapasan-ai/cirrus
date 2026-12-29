(() => {
  // 1. Theme toggle (respects system preference + localStorage)
  const root = document.documentElement;
  const savedTheme = localStorage.getItem('cirrus-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.setAttribute('data-theme', savedTheme || (prefersDark ? 'dark' : 'light'));

  const themeBtn = document.getElementById('theme-toggle');
  themeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('cirrus-theme', next);
  });

  // 2. Interactive Cirrus Browser preview
  const browserWin = document.getElementById('browser-window');
  const browserChrome = document.getElementById('browser-chrome');
  const framelessSensor = document.getElementById('frameless-sensor');
  const previewHint = document.getElementById('preview-hint');
  const segBtns = document.querySelectorAll('.seg-btn');
  const tabStrip = document.getElementById('tabstrip-row');
  const tabAdd = document.getElementById('tab-add');
  const urlText = document.getElementById('url-text');
  const screens = document.querySelectorAll('.vp-screen');

  const modeHints = {
    dynamic: 'Dynamic layout: expands a pill tab bar when multiple tabs are open',
    single: 'Single-tab compact: hides the tab strip for an ultra-clean Safari bar',
    frameless: 'Frameless auto-hide: hover the top edge of the browser window to reveal the toolbar',
  };

  let hideTimer = null;
  const revealChrome = () => {
    if (browserWin.getAttribute('data-mode') !== 'frameless') return;
    clearTimeout(hideTimer);
    browserWin.classList.add('chrome-revealed');
  };
  const scheduleHideChrome = () => {
    if (browserWin.getAttribute('data-mode') !== 'frameless') return;
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      browserWin.classList.remove('chrome-revealed');
    }, 240);
  };

  framelessSensor?.addEventListener('mouseenter', revealChrome);
  browserChrome?.addEventListener('mouseenter', revealChrome);
  framelessSensor?.addEventListener('mouseleave', scheduleHideChrome);
  browserChrome?.addEventListener('mouseleave', scheduleHideChrome);

  const setMode = (mode) => {
    clearTimeout(hideTimer);
    segBtns.forEach((b) => b.classList.toggle('active', b.dataset.mode === mode));
    browserWin.setAttribute('data-mode', mode);
    previewHint.textContent = modeHints[mode] || '';
    if (mode === 'frameless') {
      browserWin.classList.add('chrome-revealed');
      hideTimer = setTimeout(() => browserWin.classList.remove('chrome-revealed'), 950);
    } else {
      browserWin.classList.remove('chrome-revealed');
    }
  };

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  const activateTab = (tab) => {
    tabStrip.querySelectorAll('.tab-pill').forEach((t) => t.classList.toggle('active', t === tab));
    urlText.textContent = tab.dataset.url || 'cirrus.start';
    const target = tab.dataset.view || 'start';
    screens.forEach((s) => s.classList.toggle('active', s.dataset.screen === target));
  };

  tabStrip?.addEventListener('click', (e) => {
    const tab = e.target.closest('.tab-pill');
    if (tab) activateTab(tab);
  });

  let extraTabCount = 0;
  tabAdd?.addEventListener('click', () => {
    if (browserWin.getAttribute('data-mode') === 'single') {
      setMode('dynamic');
    }
    if (extraTabCount >= 2) {
      activateTab(tabStrip.querySelector('.tab-pill'));
      return;
    }
    extraTabCount += 1;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tab-pill';
    btn.dataset.url = 'cirrus.start';
    btn.dataset.view = 'start';
    btn.innerHTML = `<img src="assets/favicon.png" alt="" width="14" height="14" class="tab-fav" /><span>New Tab ${extraTabCount}</span>`;
    tabStrip.insertBefore(btn, tabAdd);
    activateTab(btn);
  });

  // 3. Copy-to-clipboard install commands
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const codeEl = document.getElementById(btn.dataset.copy);
      if (!codeEl) return;
      try {
        await navigator.clipboard.writeText(codeEl.textContent.trim());
        const prev = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.textContent = prev; }, 1600);
      } catch {
        btn.textContent = 'Select';
      }
    });
  });

  // 4. Fetch latest Cirrus Linux release dynamically from GitHub API
  const REPO = 'warnasooriyapasan-ai/cirrus-linux';
  const pillText = document.getElementById('release-pill-text');
  const dlStatus = document.getElementById('dl-status');
  const dlDeb = document.getElementById('dl-deb');
  const dlAppImage = document.getElementById('dl-appimage');
  const dlTarball = document.getElementById('dl-tarball');

  fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
    headers: { Accept: 'application/vnd.github+json' },
  })
    .then((res) => (res.ok ? res.json() : null))
    .then((release) => {
      if (!release || !Array.isArray(release.assets) || release.assets.length === 0) {
        return;
      }
      const tag = release.tag_name || release.name;
      if (pillText && tag) {
        pillText.textContent = `Latest ${tag} · Linux x86_64 · Chromium 159`;
      }

      const deb = release.assets.find((a) => a.name.endsWith('.deb'));
      const appimage = release.assets.find((a) => a.name.endsWith('.AppImage'));
      const tarball = release.assets.find((a) => a.name.endsWith('_linux.tar.xz'));

      if (deb && dlDeb) {
        dlDeb.href = deb.browser_download_url;
        dlDeb.textContent = `Download ${tag} (.deb)`;
      }
      if (appimage && dlAppImage) {
        dlAppImage.href = appimage.browser_download_url;
        dlAppImage.textContent = `Download ${tag} (AppImage)`;
      }
      if (tarball && dlTarball) {
        dlTarball.href = tarball.browser_download_url;
        dlTarball.textContent = `Download ${tag} (.tar.xz)`;
      }
      if (dlStatus && release.html_url) {
        dlStatus.innerHTML = `Showing latest release <strong>${tag}</strong> from <a href="${release.html_url}" target="_blank" rel="noopener">GitHub Releases</a>.`;
      }
    })
    .catch(() => {
      // Gracefully keep fallback Releases page links while first build runs
    });
})();
