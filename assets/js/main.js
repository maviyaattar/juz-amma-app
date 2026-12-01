/**
 * Juz Amma — Web Companion Scripts
 * Interactive Web Reader (Bismillah + Surah 112 Audio), Ayah Tafseer + 1-Click Translate,
 * Complete 37-Surah Directory, Mobile Preview Tabs & Drawer, SHA-256 Copy.
 */

const FALLBACK_SURAHS = [
  { number: 78, englishName: "An-Naba", name: "سُورَةُ النَّبَإِ", revelationType: "Meccan", numberOfAyahs: 40, englishNameTranslation: "The Announcement" },
  { number: 79, englishName: "An-Naazi'aat", name: "سُورَةُ النَّازِعَاتِ", revelationType: "Meccan", numberOfAyahs: 46, englishNameTranslation: "Those Who Drag Forth" },
  { number: 80, englishName: "Abasa", name: "سُورَةُ عَبَسَ", revelationType: "Meccan", numberOfAyahs: 42, englishNameTranslation: "He Frowned" },
  { number: 81, englishName: "At-Takwir", name: "سُورَةُ التَّكْوِيرِ", revelationType: "Meccan", numberOfAyahs: 29, englishNameTranslation: "The Overthrowing" },
  { number: 82, englishName: "Al-Infitaar", name: "سُورَةُ الانفِطَارِ", revelationType: "Meccan", numberOfAyahs: 19, englishNameTranslation: "The Cleaving" },
  { number: 83, englishName: "Al-Mutaffifin", name: "سُورَةُ المُطَفِّفِينَ", revelationType: "Meccan", numberOfAyahs: 36, englishNameTranslation: "Defrauding" },
  { number: 84, englishName: "Al-Inshiqaaq", name: "سُورَةُ الانشِقَاقِ", revelationType: "Meccan", numberOfAyahs: 25, englishNameTranslation: "The Splitting Open" },
  { number: 85, englishName: "Al-Burooj", name: "سُورَةُ البُرُوجِ", revelationType: "Meccan", numberOfAyahs: 22, englishNameTranslation: "The Constellations" },
  { number: 86, englishName: "At-Taariq", name: "سُورَةُ الطَّارِقِ", revelationType: "Meccan", numberOfAyahs: 17, englishNameTranslation: "The Morning Star" },
  { number: 87, englishName: "Al-A'laa", name: "سُورَةُ الأَعْلَىٰ", revelationType: "Meccan", numberOfAyahs: 19, englishNameTranslation: "The Most High" },
  { number: 88, englishName: "Al-Ghaashiya", name: "سُورَةُ الغَاشِيَةِ", revelationType: "Meccan", numberOfAyahs: 26, englishNameTranslation: "The Overwhelming" },
  { number: 89, englishName: "Al-Fajr", name: "سُورَةُ الفَجْرِ", revelationType: "Meccan", numberOfAyahs: 30, englishNameTranslation: "The Dawn" },
  { number: 90, englishName: "Al-Balad", name: "سُورَةُ البَلَدِ", revelationType: "Meccan", numberOfAyahs: 20, englishNameTranslation: "The City" },
  { number: 91, englishName: "Ash-Shams", name: "سُورَةُ الشَّمْسِ", revelationType: "Meccan", numberOfAyahs: 15, englishNameTranslation: "The Sun" },
  { number: 92, englishName: "Al-Lail", name: "سُورَةُ اللَّيْلِ", revelationType: "Meccan", numberOfAyahs: 21, englishNameTranslation: "The Night" },
  { number: 93, englishName: "Ad-Dhuhaa", name: "سُورَةُ الضُّحَىٰ", revelationType: "Meccan", numberOfAyahs: 11, englishNameTranslation: "The Morning Hours" },
  { number: 94, englishName: "Ash-Sharh", name: "سُورَةُ الشَّرْحِ", revelationType: "Meccan", numberOfAyahs: 8, englishNameTranslation: "The Consolation" },
  { number: 95, englishName: "At-Tin", name: "سُورَةُ التِّينِ", revelationType: "Meccan", numberOfAyahs: 8, englishNameTranslation: "The Fig" },
  { number: 96, englishName: "Al-Alaq", name: "سُورَةُ العَلَقِ", revelationType: "Meccan", numberOfAyahs: 19, englishNameTranslation: "The Clot" },
  { number: 97, englishName: "Al-Qadr", name: "سُورَةُ القَدْرِ", revelationType: "Meccan", numberOfAyahs: 5, englishNameTranslation: "The Power, Fate" },
  { number: 98, englishName: "Al-Bayyina", name: "سُورَةُ البَيِّنَةِ", revelationType: "Medinan", numberOfAyahs: 8, englishNameTranslation: "The Evidence" },
  { number: 99, englishName: "Az-Zalzala", name: "سُورَةُ الزَّلْزَلَةِ", revelationType: "Medinan", numberOfAyahs: 8, englishNameTranslation: "The Earthquake" },
  { number: 100, englishName: "Al-Aadiyaat", name: "سُورَةُ العَادِيَاتِ", revelationType: "Meccan", numberOfAyahs: 11, englishNameTranslation: "The Chargers" },
  { number: 101, englishName: "Al-Qaari'a", name: "سُورَةُ القَارِعَةِ", revelationType: "Meccan", numberOfAyahs: 11, englishNameTranslation: "The Calamity" },
  { number: 102, englishName: "At-Takaathur", name: "سُورَةُ التَّكَاثُرِ", revelationType: "Meccan", numberOfAyahs: 8, englishNameTranslation: "Competition" },
  { number: 103, englishName: "Al-Asr", name: "سُورَةُ العَصْرِ", revelationType: "Meccan", numberOfAyahs: 3, englishNameTranslation: "The Declining Day" },
  { number: 104, englishName: "Al-Humaza", name: "سُورَةُ الهُمَزَةِ", revelationType: "Meccan", numberOfAyahs: 9, englishNameTranslation: "The Traducer" },
  { number: 105, englishName: "Al-Fil", name: "سُورَةُ الفِيلِ", revelationType: "Meccan", numberOfAyahs: 5, englishNameTranslation: "The Elephant" },
  { number: 106, englishName: "Quraish", name: "سُورَةُ قُرَيْشٍ", revelationType: "Meccan", numberOfAyahs: 4, englishNameTranslation: "Quraysh" },
  { number: 107, englishName: "Al-Maa'un", name: "سُورَةُ المَاعُونِ", revelationType: "Meccan", numberOfAyahs: 7, englishNameTranslation: "Almsgiving" },
  { number: 108, englishName: "Al-Kawthar", name: "سُورَةُ الكَوْثَرِ", revelationType: "Meccan", numberOfAyahs: 3, englishNameTranslation: "Abundance" },
  { number: 109, englishName: "Al-Kaafiroon", name: "سُورَةُ الكَافِرُونَ", revelationType: "Meccan", numberOfAyahs: 6, englishNameTranslation: "The Disbelievers" },
  { number: 110, englishName: "An-Nasr", name: "سُورَةُ النَّصْرِ", revelationType: "Medinan", numberOfAyahs: 3, englishNameTranslation: "Divine Support" },
  { number: 111, englishName: "Al-Masad", name: "سُورَةُ المَسَدِ", revelationType: "Meccan", numberOfAyahs: 5, englishNameTranslation: "The Palm Fibre" },
  { number: 112, englishName: "Al-Ikhlaas", name: "سُورَةُ الإِخْلَاصِ", revelationType: "Meccan", numberOfAyahs: 4, englishNameTranslation: "Sincerity" },
  { number: 113, englishName: "Al-Falaq", name: "سُورَةُ الفَلَقِ", revelationType: "Meccan", numberOfAyahs: 5, englishNameTranslation: "The Dawn" },
  { number: 114, englishName: "An-Naas", name: "سُورَةُ النَّاسِ", revelationType: "Meccan", numberOfAyahs: 6, englishNameTranslation: "Mankind" }
];

let allSurahs = FALLBACK_SURAHS;
let activePreviewSurah = 112;
let activeLangs = { urdu: true, hindi: true, english: true, roman: false };
let arabicSizePx = 28;
let audioEngine = null;
let audioQueue = [];
let audioQueueIndex = -1;
let isRecitingWeb = false;
const webTranslateCache = {};

document.addEventListener('DOMContentLoaded', async () => {
  setupMobileDrawer();
  setupMobileScreenTabs();
  setupChecksumCopy();
  setupDirectoryControls();
  setupModal();
  await loadWebJuz30Data();
  setupLiveReader();
  renderSurahDirectory();
});

async function loadWebJuz30Data() {
  try {
    const res = await fetch('/assets/data/web_juz30.json');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        allSurahs = data;
      }
    }
  } catch (err) {
    console.warn('Could not load web_juz30.json, using fallback directory:', err);
  }
}

/* ==========================================================================
   MOBILE DRAWER & DEVICE TAB SWITCHER
   ========================================================================== */
function setupMobileDrawer() {
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggle || !drawer) return;

  const menuSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>`;
  const closeSvg = `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>`;

  function closeDrawer() {
    drawer.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
    toggle.innerHTML = menuSvg;
  }

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    toggle.innerHTML = isOpen ? closeSvg : menuSvg;
  });

  drawer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      closeDrawer();
      toggle.focus();
    }
  });
}

function setupMobileScreenTabs() {
  const tabs = document.querySelectorAll('.preview-tab-btn');
  const homeFrame = document.getElementById('previewFrameHome');
  const playerFrame = document.getElementById('previewFramePlayer');
  if (!tabs.length || !homeFrame || !playerFrame) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.screen;
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      if (target === 'home') {
        homeFrame.setAttribute('data-mobile-hidden', 'false');
        playerFrame.setAttribute('data-mobile-hidden', 'true');
      } else {
        homeFrame.setAttribute('data-mobile-hidden', 'true');
        playerFrame.setAttribute('data-mobile-hidden', 'false');
      }
    });
  });
}

/* ==========================================================================
   LIVE WEB READER + REAL BISMILLAH / AL-IKHLAS AUDIO
   ========================================================================== */
function setupLiveReader() {
  const surahTabs = document.querySelectorAll('#readerSurahTabs .surah-chip');
  const langPills = document.querySelectorAll('.lang-pill');
  const incBtn = document.getElementById('fontIncBtn');
  const decBtn = document.getElementById('fontDecBtn');
  const playSurahBtn = document.getElementById('webPlaySurahBtn');

  surahTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      stopWebAudio();
      activePreviewSurah = Number(btn.dataset.surah);
      surahTabs.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      renderLiveReaderSurah();
    });
  });

  langPills.forEach(pill => {
    pill.addEventListener('click', () => {
      const key = pill.dataset.lang;
      activeLangs[key] = !activeLangs[key];
      pill.classList.toggle('active', activeLangs[key]);
      renderLiveReaderSurah();
    });
  });

  if (incBtn) {
    incBtn.addEventListener('click', () => {
      arabicSizePx = Math.min(38, arabicSizePx + 2);
      document.documentElement.style.setProperty('--reader-arabic-size', `${arabicSizePx}px`);
    });
  }
  if (decBtn) {
    decBtn.addEventListener('click', () => {
      arabicSizePx = Math.max(20, arabicSizePx - 2);
      document.documentElement.style.setProperty('--reader-arabic-size', `${arabicSizePx}px`);
    });
  }

  if (playSurahBtn) {
    playSurahBtn.addEventListener('click', () => {
      if (isRecitingWeb) {
        stopWebAudio();
      } else {
        startWebSurahAudio(0);
      }
    });
  }

  renderLiveReaderSurah();
}

function renderLiveReaderSurah() {
  const feed = document.getElementById('webAyahFeed');
  const playBtn = document.getElementById('webPlaySurahBtn');
  if (!feed) return;

  const surah = allSurahs.find(s => s.number === activePreviewSurah);
  if (!surah || !Array.isArray(surah.ayahs)) {
    feed.innerHTML = `<p style="text-align:center; padding:24px; color:var(--ink-muted);">Preview unavailable offline. Download the APK to read all 37 Surahs offline.</p>`;
    return;
  }

  const hasWebAudio = surah.number === 112;
  if (playBtn) {
    playBtn.style.display = hasWebAudio ? 'inline-flex' : 'none';
  }
  const bismillahSub = document.getElementById('webBismillahSub');
  if (bismillahSub && !(isRecitingWeb && audioQueueIndex === 0)) {
    bismillahSub.textContent = hasWebAudio
      ? 'Recited before every Surah in Juz 30 • Click Play to listen'
      : 'Recited before every Surah in Juz 30 • Live web audio on Surah 112 & all 37 Surahs in APK';
  }

  feed.innerHTML = surah.ayahs.map((ayah, idx) => {
    const isPlayingBismillah = isRecitingWeb && audioQueueIndex === 0;
    const isPlayingThis = isRecitingWeb && hasWebAudio && !isPlayingBismillah && audioQueueIndex === idx + 1;

    return `
      <article class="ayah-item ${isPlayingThis ? 'active-playing' : ''}" data-ayah-idx="${idx}">
        <div class="ayah-top-row">
          <div class="ayah-badge">
            <span class="ayah-num-circle">${ayah.ayahNumber}</span>
            <span>${surah.englishName} ${surah.number}:${ayah.ayahNumber}</span>
          </div>
          <div class="ayah-actions">
            ${hasWebAudio ? `
              <button type="button" class="ayah-play-btn" data-play-idx="${idx + 1}">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
                ${isPlayingThis ? 'Playing' : 'Play'}
              </button>
            ` : ''}
            <button type="button" class="ayah-tafseer-btn" data-tafseer-idx="${idx}">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
              Tafseer
            </button>
          </div>
        </div>

        <div class="ayah-arabic-text">${ayah.arabic}</div>

        ${(activeLangs.urdu || activeLangs.hindi || activeLangs.english || activeLangs.roman) ? `
          <div class="ayah-trans-block">
            ${activeLangs.urdu && ayah.urdu ? `<p class="trans-urdu">${ayah.urdu}</p>` : ''}
            ${activeLangs.hindi && ayah.hindi ? `<p class="trans-hindi">${ayah.hindi}</p>` : ''}
            ${activeLangs.english && ayah.english ? `<p class="trans-english">${ayah.english}</p>` : ''}
            ${activeLangs.roman && ayah.romanUrdu ? `<p class="trans-roman">${ayah.romanUrdu}</p>` : ''}
          </div>
        ` : ''}
      </article>
    `;
  }).join('');

  feed.querySelectorAll('.ayah-play-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const queueIdx = Number(btn.dataset.playIdx);
      startWebSurahAudio(queueIdx);
    });
  });

  feed.querySelectorAll('.ayah-tafseer-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.tafseerIdx);
      openAyahTafseerModal(surah, surah.ayahs[idx]);
    });
  });
}

function startWebSurahAudio(startIndex = 0) {
  if (activePreviewSurah !== 112) return;
  audioQueue = [
    '/assets/audio/bismillah.mp3',
    '/assets/audio/112001.mp3',
    '/assets/audio/112002.mp3',
    '/assets/audio/112003.mp3',
    '/assets/audio/112004.mp3'
  ];

  if (!audioEngine) {
    audioEngine = new Audio();
    audioEngine.addEventListener('ended', () => {
      if (audioQueueIndex + 1 < audioQueue.length) {
        playQueueItem(audioQueueIndex + 1);
      } else {
        stopWebAudio();
      }
    });
  }

  isRecitingWeb = true;
  playQueueItem(startIndex);
}

function playQueueItem(idx) {
  audioQueueIndex = idx;
  updateAudioUiState();
  audioEngine.src = audioQueue[idx];
  audioEngine.play().catch(err => {
    console.warn('Audio playback interrupted:', err);
    stopWebAudio();
  });
}

function stopWebAudio() {
  isRecitingWeb = false;
  audioQueueIndex = -1;
  if (audioEngine) {
    audioEngine.pause();
    audioEngine.currentTime = 0;
  }
  updateAudioUiState();
}

function updateAudioUiState() {
  const playBtn = document.getElementById('webPlaySurahBtn');
  const bismillahBanner = document.getElementById('webBismillahBanner');
  const bismillahSub = document.getElementById('webBismillahSub');

  if (playBtn) {
    playBtn.classList.toggle('playing', isRecitingWeb);
    playBtn.innerHTML = isRecitingWeb
      ? `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg><span>Stop Audio</span>`
      : `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3" /></svg><span>Play Bismillah + Surah</span>`;
  }

  const recitingBismillah = isRecitingWeb && audioQueueIndex === 0;
  if (bismillahBanner) {
    bismillahBanner.classList.toggle('reciting', recitingBismillah);
  }
  if (bismillahSub) {
    bismillahSub.textContent = recitingBismillah
      ? 'Reciting Bismillah first before Ayah 1...'
      : 'Recited before every Surah in Juz 30 • Click Play to listen';
  }

  renderLiveReaderSurah();
}

/* ==========================================================================
   MODAL: AYAH TAFSEER (+ 1-CLICK TRANSLATE) & SURAH OVERVIEW
   ========================================================================== */
function setupModal() {
  const backdrop = document.getElementById('infoModalBackdrop');
  const closeBtn = document.getElementById('modalCloseBtn');
  if (!backdrop || !closeBtn) return;

  closeBtn.addEventListener('click', closeModal);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) {
      closeModal();
    }
  });
}

function closeModal() {
  const backdrop = document.getElementById('infoModalBackdrop');
  if (backdrop) {
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }
}

function openAyahTafseerModal(surah, ayah) {
  const backdrop = document.getElementById('infoModalBackdrop');
  const titleEl = document.getElementById('modalTitle');
  const subtitleEl = document.getElementById('modalSubtitle');
  const bodyEl = document.getElementById('modalBody');
  if (!backdrop || !bodyEl) return;

  titleEl.textContent = `Tafseer • Surah ${surah.englishName} (${surah.number}:${ayah.ayahNumber})`;
  subtitleEl.textContent = `${surah.name} • Verse-specific Al-Mukhtasar + Tafsir Ibn Kathir`;

  bodyEl.innerHTML = `
    <div class="modal-block">
      <div class="ayah-arabic-text" style="font-size: 24px; margin-bottom: 6px;">${ayah.arabic}</div>
      ${ayah.hindi ? `<p class="trans-hindi">${ayah.hindi}</p>` : ''}
    </div>

    <div class="modal-block">
      <h4>Al-Mukhtasar (Verse-by-Verse Hindi)</h4>
      <p>${ayah.tafseerHindi || 'Available inside the Android app.'}</p>
    </div>

    <div class="modal-block">
      <h4>Al-Mukhtasar (Verse-by-Verse English)</h4>
      <p>${ayah.tafseerEnglish || 'Available inside the Android app.'}</p>
    </div>

    <div class="modal-block">
      <h4>Tafsir Ibn Kathir (1-Click Online Translate)</h4>
      <div class="modal-translate-bar" id="webTafseerLangBar">
        <button type="button" class="lang-pill active" data-tlang="ur">Urdu (Original)</button>
        <button type="button" class="lang-pill" data-tlang="hi">Hindi (हिंदी)</button>
        <button type="button" class="lang-pill" data-tlang="en">English</button>
        <button type="button" class="lang-pill" data-tlang="ar">Arabic</button>
        <button type="button" class="lang-pill" data-tlang="bn">Bengali</button>
      </div>
      <p id="webIbnKathirText" class="modal-urdu-text">${ayah.tafseer || 'No Ibn Kathir text available.'}</p>
    </div>
  `;

  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';

  const langBtns = bodyEl.querySelectorAll('#webTafseerLangBar .lang-pill');
  const textEl = document.getElementById('webIbnKathirText');

  langBtns.forEach(btn => {
    btn.addEventListener('click', async () => {
      const targetLang = btn.dataset.tlang;
      langBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      if (targetLang === 'ur') {
        textEl.className = 'modal-urdu-text';
        textEl.textContent = ayah.tafseer;
        return;
      }

      const cacheKey = `${surah.number}:${ayah.ayahNumber}_${targetLang}`;
      if (webTranslateCache[cacheKey]) {
        textEl.className = targetLang === 'ar' ? 'modal-urdu-text' : '';
        textEl.textContent = webTranslateCache[cacheKey];
        return;
      }

      textEl.className = '';
      textEl.textContent = 'Translating Tafsir Ibn Kathir...';
      try {
        const chunk = (ayah.tafseer || '').slice(0, 1100);
        const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ur&tl=${targetLang}&dt=t&q=${encodeURIComponent(chunk)}`;
        const resp = await fetch(url);
        const data = await resp.json();
        const translated = (data[0] || []).map(seg => seg[0] || '').join('');
        webTranslateCache[cacheKey] = translated;
        textEl.className = targetLang === 'ar' ? 'modal-urdu-text' : '';
        textEl.textContent = translated;
      } catch (err) {
        textEl.textContent = 'Translation requires an active internet connection. Switch back to Urdu (Original) anytime.';
      }
    });
  });
}

function openSurahOverviewModal(surah) {
  const backdrop = document.getElementById('infoModalBackdrop');
  const titleEl = document.getElementById('modalTitle');
  const subtitleEl = document.getElementById('modalSubtitle');
  const bodyEl = document.getElementById('modalBody');
  if (!backdrop || !bodyEl) return;

  titleEl.textContent = `Surah ${surah.englishName} (${surah.number})`;
  subtitleEl.textContent = `${surah.name} • ${surah.revelationType} • ${surah.numberOfAyahs} Ayahs`;

  bodyEl.innerHTML = `
    ${surah.shanENuzool ? `
      <div class="modal-block">
        <h4>Shan-e-Nuzool (Context of Revelation)</h4>
        <p>${surah.shanENuzool}</p>
      </div>
    ` : ''}
    ${surah.coreThemes ? `
      <div class="modal-block">
        <h4>Core Themes</h4>
        <p>${surah.coreThemes}</p>
      </div>
    ` : ''}
    ${surah.virtues ? `
      <div class="modal-block">
        <h4>Virtues &amp; Hadith (Fazilat)</h4>
        <p>${surah.virtues}</p>
      </div>
    ` : ''}
    ${surah.practicalLessons ? `
      <div class="modal-block">
        <h4>Practical Lessons</h4>
        <p>${surah.practicalLessons}</p>
      </div>
    ` : ''}
    <div style="display:flex; justify-content:flex-end;">
      <a href="/downloads/juz-amma-v2.apk" class="btn btn-primary btn-sm" download>Listen &amp; Read Full Surah in APK</a>
    </div>
  `;

  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ==========================================================================
   SURAH DIRECTORY (37 SURAHS) & CHECKSUM COPY
   ========================================================================== */
function setupDirectoryControls() {
  const searchInput = document.getElementById('surahSearch');
  const filterBtns = document.querySelectorAll('.filter-btn');
  let currentFilter = 'all';

  function apply() {
    const query = (searchInput?.value || '').trim().toLowerCase();
    const filtered = allSurahs.filter(s => {
      const matchesType = currentFilter === 'all' || s.revelationType.toLowerCase() === currentFilter.toLowerCase();
      const matchesQuery = !query ||
        s.englishName.toLowerCase().includes(query) ||
        (s.englishNameTranslation || '').toLowerCase().includes(query) ||
        s.name.includes(query) ||
        String(s.number).includes(query);
      return matchesType && matchesQuery;
    });
    renderSurahDirectory(filtered);
  }

  if (searchInput) searchInput.addEventListener('input', apply);

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter || 'all';
      apply();
    });
  });
}

function renderSurahDirectory(surahs = allSurahs) {
  const grid = document.getElementById('surahsGrid');
  if (!grid) return;

  if (surahs.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 36px; color: var(--ink-muted);">
        No Surah matched your search. Try a Surah number (78–114) or name like "An-Naba" or "Ikhlas".
      </div>
    `;
    return;
  }

  grid.innerHTML = surahs.map(s => `
    <button type="button" class="surah-card" data-dir-surah="${s.number}">
      <div class="surah-left">
        <span class="surah-num-badge">${s.number}</span>
        <div class="surah-info">
          <h4>${s.englishName}</h4>
          <span class="surah-meta-text">${s.revelationType} • ${s.numberOfAyahs} Ayahs</span>
        </div>
      </div>
      <span class="surah-arabic-name">${s.name}</span>
    </button>
  `).join('');

  grid.querySelectorAll('.surah-card').forEach(card => {
    card.addEventListener('click', () => {
      const num = Number(card.dataset.dirSurah);
      const surah = allSurahs.find(s => s.number === num);
      if (surah) openSurahOverviewModal(surah);
    });
  });
}

function setupChecksumCopy() {
  const copyBtn = document.getElementById('copyHashBtn');
  const hashCode = document.getElementById('hashCode');
  if (!copyBtn || !hashCode) return;

  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(hashCode.textContent.trim());
      const originalHtml = copyBtn.innerHTML;
      copyBtn.textContent = 'Copied!';
      copyBtn.style.background = 'var(--emerald-800)';
      copyBtn.style.color = '#FFFFFF';
      setTimeout(() => {
        copyBtn.innerHTML = originalHtml;
        copyBtn.style.background = '';
        copyBtn.style.color = '';
      }, 2200);
    } catch (err) {
      console.error('Copy hash failed:', err);
    }
  });
}
