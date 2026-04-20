// ===== 翻訳データ (Global i18n) =====
const TRANSLATIONS = {
  ja: {
    getTab: "今のタブから動画を取得",
    nowPlaying: "再生中",
    playbackHistory: "🕐 再生履歴",
    searchHistory: "🔍 検索履歴",
    noHistory: "履歴がありません",
    clearAll: "🗑 履歴をすべて削除",
    searchPlaceholder: "YouTubeで検索...",
    urlPlaceholder: "YouTubeのURLを貼り付け...",
    search: "検索",
    loading: "読み込み中...",
    searching: "検索中: ",
    noYtTab: "現在のタブはYoutubeの動画ではないようです",
    statusWaiting: "待機中",
    statusActive: "再生中",
    footerText: "マルチタスクを一段階上へ · YouTube SidePlayer Pro",
    resetSizeAlt: "サイズをリセット",
    closeAlt: "パネルを閉じる",
    labelDefaultSize: 'デフォルト',
    bringToFront: "📌 PiP化 (最前面)",
    saveTxt: "💾 TXT保存", saveTitle: "--- 🕐 再生履歴 ---\n", saveSearch: "--- 🔍 検索履歴 ---\n",
    devFunds: "開発支援: $0 (寄付制)",
    gumroadSupport: "Gumroadで支援",
    resultsLabel: "✨ 検索結果",
    noResults: "結果が見つかりませんでした",
    saveApiKey: "保存完了"
  },
  en: {
    getTab: "GET FROM CURRENT TAB",
    nowPlaying: "NOW PLAYING",
    playbackHistory: "🕐 PLAYBACK HISTORY",
    searchHistory: "🔍 SEARCH HISTORY",
    noHistory: "No history found",
    clearAll: "🗑 CLEAR ALL HISTORY",
    searchPlaceholder: "Search on YouTube...",
    urlPlaceholder: "Paste YouTube URL...",
    search: "SEARCH",
    loading: "Loading...",
    searching: "Searching: ",
    noYtTab: "Current tab is not a YouTube page",
    statusWaiting: "Waiting",
    statusActive: "Active",
    footerText: "Multi-tasking Redefined · YouTube SidePlayer Pro",
    resetSizeAlt: "Reset Size",
    labelDefaultSize: 'DEFAULT',
    bringToFront: "Bring to Front",
    saveTxt: "💾 SAVE TXT", saveTitle: "--- 🕐 PlayHistory ---\n", saveSearch: "--- 🔍 SearchHistory ---\n",
    devFunds: "Dev Funds: $0 (Donation-based)",
    gumroadSupport: "Support on Gumroad",
    resultsLabel: "✨ SEARCH RESULTS",
    noResults: "No results found",
    saveApiKey: "Saved"
  },
  ko: { getTab: "현재 탭에서", nowPlaying: "재생 중", playbackHistory: "🕐 재생 기록", searchHistory: "🔍 검색 기록", noHistory: "기록 없음", clearAll: "🗑 모두 지우기", searchPlaceholder: "YouTube 검색...", urlPlaceholder: "URL 붙여넣기...", search: "검색", loading: "로딩 중...", searching: "검색 중: ", noYtTab: "YouTube 탭이 아닙니다", footerText: "YouTube SidePlayer Pro", closeAlt: "패널 닫기", bringToFront: "맨 앞으로", saveTxt: "💾 TXT 저장", saveTitle: "--- 🕐 재생 기록 ---\n", saveSearch: "--- 🔍 검색 기록 ---\n" },
  zh: { getTab: "获取标签页", nowPlaying: "正在播放", playbackHistory: "🕐 播放记录", searchHistory: "🔍 搜索记录", noHistory: "暂无记录", clearAll: "🗑 清除所有", searchPlaceholder: "搜索 YouTube...", urlPlaceholder: "粘贴 URL...", search: "搜索", loading: "加载中...", searching: "搜索中: ", noYtTab: "不是 YouTube", footerText: "YouTube SidePlayer Pro", closeAlt: "关闭", bringToFront: "置于顶层", saveTxt: "💾 保存TXT", saveTitle: "--- 🕐 播放记录 ---\n", saveSearch: "--- 🔍 搜索记录 ---\n" },
  es: { getTab: "OBTENER PESTAÑA", nowPlaying: "REPRODUCIENDO", playbackHistory: "🕐 HISTORIAL", searchHistory: "🔍 BÚSQUEDAS", noHistory: "No hay historial", clearAll: "🗑 BORRAR TODO", searchPlaceholder: "Buscar en YouTube...", urlPlaceholder: "Pegar URL...", search: "BUSCAR", loading: "Cargando...", searching: "Buscando: ", noYtTab: "No es YouTube", footerText: "YouTube SidePlayer Pro", closeAlt: "Cerrar", bringToFront: "Al Frente", saveTxt: "💾 GUARDAR TXT", saveTitle: "--- 🕐 Historial ---\n", saveSearch: "--- 🔍 Búsquedas ---\n" },
  fr: { getTab: "RÉCUPÉRER L'ONGLET", nowPlaying: "EN LECTURE", playbackHistory: "🕐 HISTORIQUE", searchHistory: "🔍 RECHERCHES", noHistory: "Aucun historique", clearAll: "🗑 TOUT EFFACER", searchPlaceholder: "Rechercher...", urlPlaceholder: "Coller l'URL...", search: "CHERC", loading: "Chargement...", searching: "Recherche : ", noYtTab: "Pas sur YouTube", footerText: "YouTube SidePlayer Pro", closeAlt: "Fermer", bringToFront: "Premier Plan", saveTxt: "💾 ENREGISTRER TXT", saveTitle: "--- 🕐 Historique ---\n", saveSearch: "--- 🔍 Recherches ---\n" },
  de: { getTab: "VON TAB ABRUFEN", nowPlaying: "LÄUFT", playbackHistory: "🕐 VERLAUF", searchHistory: "🔍 SUCHEN", noHistory: "Kein Verlauf", clearAll: "🗑 LÖSCHEN", searchPlaceholder: "YouTube suchen...", urlPlaceholder: "URL einfügen...", search: "SUCHE", loading: "Lädt...", searching: "Suchen: ", noYtTab: "Kein YouTube-Tab", footerText: "YouTube SidePlayer Pro", closeAlt: "Schließen", bringToFront: "Nach vorne", saveTxt: "💾 TXT SPEICHERN", saveTitle: "--- 🕐 Verlauf ---\n", saveSearch: "--- 🔍 Suchen ---\n" },
  pt: { getTab: "OBTER ABA", nowPlaying: "REPRODUZINDO", playbackHistory: "🕐 HISTÓRICO", searchHistory: "🔍 BUSCAS", noHistory: "Sem histórico", clearAll: "🗑 LIMPAR", searchPlaceholder: "Pesquisar...", urlPlaceholder: "Colar URL...", search: "BUSCAR", loading: "Carregando...", searching: "Buscando: ", noYtTab: "Não é YouTube", footerText: "YouTube SidePlayer Pro", closeAlt: "Fechar", bringToFront: "Frente", saveTxt: "💾 SALVAR TXT", saveTitle: "--- 🕐 Histórico ---\n", saveSearch: "--- 🔍 Buscas ---\n" },
  ru: { getTab: "ИЗ ВКЛАДКИ", nowPlaying: "ИГРАЕТ", playbackHistory: "🕐 ИСТОРИЯ", searchHistory: "🔍 ПОИСК", noHistory: "Нет истории", clearAll: "🗑 ОЧИСТИТЬ", searchPlaceholder: "Поиск YouTube...", urlPlaceholder: "Вставить URL...", search: "ПОИСК", loading: "Загрузка...", searching: "Поиск: ", noYtTab: "Не YouTube", footerText: "YouTube SidePlayer Pro", closeAlt: "Закрыть", bringToFront: "Наверх", saveTxt: "💾 СОХРАНИТЬ TXT", saveTitle: "--- 🕐 История ---\n", saveSearch: "--- 🔍 Поиск ---\n" },
  it: { getTab: "OTTIENI SCHEDA", nowPlaying: "IN RIPRODUZIONE", playbackHistory: "🕐 CRONOLOGIA", searchHistory: "🔍 RICERCHE", noHistory: "Nessuna cronologia", clearAll: "🗑 CANCELLA TUTTO", searchPlaceholder: "Cerca YouTube...", urlPlaceholder: "Incolla URL...", search: "CERCA", loading: "Caricamento...", searching: "Ricerca: ", noYtTab: "Non è YouTube", footerText: "YouTube SidePlayer Pro", closeAlt: "Chiudi", bringToFront: "Primo Piano", saveTxt: "💾 SALVA TXT", saveTitle: "--- 🕐 Cronologia ---\n", saveSearch: "--- 🔍 Ricerche ---\n" },
  th: { getTab: "ดึงจากแท็บ", nowPlaying: "กำลังเล่น", playbackHistory: "🕐 ประวัติเล่น", searchHistory: "🔍 ประวัติค้นหา", noHistory: "ไม่มีประวัติ", clearAll: "🗑 ล้างทั้งหมด", searchPlaceholder: "ค้นหา YouTube...", urlPlaceholder: "วาง URL...", search: "ค้นหา", loading: "โหลด...", searching: "ค้นหา: ", noYtTab: "ไม่ใช่ YouTube", footerText: "YouTube SidePlayer Pro", closeAlt: "ปิด", bringToFront: "ไว้หน้าสุด", saveTxt: "💾 บันทึก TXT", saveTitle: "--- 🕐 ประวัติ ---\n", saveSearch: "--- 🔍 ค้นหา ---\n" },
  tr: { getTab: "SEKMEYİ AL", nowPlaying: "ÇALIYOR", playbackHistory: "🕐 GEÇMİŞ", searchHistory: "🔍 ARAMALAR", noHistory: "Geçmiş yok", clearAll: "🗑 TÜMÜNÜ SİL", searchPlaceholder: "YouTube'da ara...", urlPlaceholder: "URL yapıştır...", search: "ARA", loading: "Yükleniyor...", searching: "Aranıyor: ", noYtTab: "YouTube değil", footerText: "YouTube SidePlayer Pro", closeAlt: "Kapat", bringToFront: "Öne", saveTxt: "💾 TXT KAYDET", saveTitle: "--- 🕐 Geçmiş ---\n", saveSearch: "--- 🔍 Aramalar ---\n" },
  vi: { getTab: "LẤY TAB", nowPlaying: "ĐANG PHÁT", playbackHistory: "🕐 LỊCH SỬ", searchHistory: "🔍 TÌM KIẾM", noHistory: "Trống", clearAll: "🗑 XÓA TẤT", searchPlaceholder: "Tìm YouTube...", urlPlaceholder: "Dán URL...", search: "TÌM", loading: "Đang tải...", searching: "Đang tìm: ", noYtTab: "Không phải YouTube", footerText: "YouTube SidePlayer Pro", closeAlt: "Đóng", bringToFront: "Lên trước", saveTxt: "💾 LƯU TXT", saveTitle: "--- 🕐 Lịch sử ---\n", saveSearch: "--- 🔍 Tìm kiếm ---\n" }
};

let currentLang = 'ja';

// ===== DOM要素 =====
const videoUrlInput    = document.getElementById('video-url');
const loadBtn         = document.getElementById('load-btn');
const searchInput     = document.getElementById('search-input');
const searchBtn       = document.getElementById('search-btn');
const getTabBtn       = document.getElementById('get-current-tab');
const playingInfo     = document.getElementById('playing-info');
const playingTitle    = document.getElementById('playing-title');
const historyList     = document.getElementById('history-list');
const searchHistoryList = document.getElementById('search-history-list');
const statusDot       = document.getElementById('status-dot');
const clearHistoryBtn = document.getElementById('clear-history-btn');
const saveHistoryBtn  = document.getElementById('save-history-btn');
const globalClosePanel = document.getElementById('global-close-panel');
const langSelect      = document.getElementById('lang-select');
const bringToFrontBtn = document.getElementById('bring-to-front-btn');
const sidePipBtn      = document.getElementById('side-pip-btn');
const videoPlaceholder= document.getElementById('video-placeholder');

const toggleSettingsBtn = document.getElementById('toggle-settings');
const settingsPanel     = document.getElementById('settings-panel');
const apiKeyInput       = document.getElementById('api-key-input');
const saveSettingsBtn   = document.getElementById('save-settings-btn');
const searchResultsSection = document.getElementById('search-results-section');
const searchResultsList    = document.getElementById('search-results-list');

const playingLabelEle = document.querySelector('.now-playing-label');
const playbackLabelEle = document.querySelectorAll('.section-label')[0];
const searchLabelEle   = document.querySelectorAll('.section-label')[1];
const footerTextEle    = document.querySelector('footer p');

const tabVideosBtn     = document.getElementById('tab-videos');
const tabChannelsBtn   = document.getElementById('tab-channels');
const contentVideos    = document.getElementById('content-videos');
const contentChannels  = document.getElementById('content-channels');

const detectChannelsBtn = document.getElementById('detect-channels-btn');
const processChannelsBtn = document.getElementById('process-channels-btn');
const scraperStatus     = document.getElementById('scraper-status');
const scraperList       = document.getElementById('scraper-list');
const exportCsvBtn      = document.getElementById('export-csv-btn');
const clearScraperBtn   = document.getElementById('clear-scraper-btn');

// ===== 状態 =====
let currentVideoId = null;
let currentWindowId = null;
let currentTabId = null;
let calibration = { x: 0, y: 0 };
let youtubeApiKey = '';
const DEFAULT_API_KEY = 'AIzaSyDnjFGgKmBjX3IjUHw5_h6IC-cT9AnriOw';
let scrapedChannels = [];
let isProcessingQueue = false;

// ===== 言語設定 =====
async function initLanguage() {
  const { lang, calib, apiKey, scraperData } = await chrome.storage.local.get(['lang', 'calib', 'apiKey', 'scraperData']);
  currentLang = lang || (navigator.language.startsWith('ja') ? 'ja' : 'en');
  youtubeApiKey = apiKey || DEFAULT_API_KEY;
  scrapedChannels = scraperData || [];
  if (calib) calibration = calib;
  if (langSelect) langSelect.value = currentLang;
  if (apiKeyInput) apiKeyInput.value = youtubeApiKey;
  updateUIStrings();
  renderScraperList();
}

function updateUIStrings() {
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  if (globalClosePanel) globalClosePanel.title = t.closeAlt;
  if (getTabBtn) {
    const iconSpan = getTabBtn.querySelector('.util-icon');
    const iconHtml = iconSpan ? iconSpan.outerHTML : '📋';
    getTabBtn.innerHTML = iconHtml + " " + t.getTab;
  }
  if (playingLabelEle) playingLabelEle.textContent = t.nowPlaying;
  if (playbackLabelEle) playbackLabelEle.textContent = t.playbackHistory;
  if (searchLabelEle) searchLabelEle.textContent = t.searchHistory;
  
  const resultsLabelEle = searchResultsSection?.querySelector('.section-label');
  if (resultsLabelEle) resultsLabelEle.textContent = t.resultsLabel;
  
  if (clearHistoryBtn) clearHistoryBtn.textContent = t.clearAll;
  if (searchBtn) searchBtn.textContent = t.search;
  if (searchInput) searchInput.placeholder = t.searchPlaceholder;
  if (videoUrlInput) videoUrlInput.placeholder = t.urlPlaceholder;
  if (footerTextEle) {
    footerTextEle.textContent = t.footerText;
  }
  
  const devFundsEle = document.getElementById('dev-funds-msg');
  if (devFundsEle) {
    devFundsEle.textContent = t.devFunds;
  }
  const gumroadBtn = document.getElementById('gumroad-link');
  if (gumroadBtn) {
    gumroadBtn.textContent = `❤️ ${t.gumroadSupport}`;
  }
  
  const versionEle = document.getElementById('app-version');
  if (versionEle) {
    const version = chrome.runtime.getManifest().version;
    versionEle.textContent = `v${version}`;
  }
  if (bringToFrontBtn) {
    const iconSpan = bringToFrontBtn.querySelector('.btn-icon');
    const iconHtml = iconSpan ? iconSpan.outerHTML : '🔝';
    bringToFrontBtn.innerHTML = iconHtml + " " + t.bringToFront;
  }
  if (saveHistoryBtn && t.saveTxt) {
    saveHistoryBtn.textContent = t.saveTxt;
  }
  renderHistory();
  renderSearchHistory();
}

// ===== 履歴 =====
async function addHistory(videoId, title) {
  const { history = [] } = await chrome.storage.local.get('history');
  const filtered = history.filter(h => h.videoId !== videoId);
  filtered.unshift({ videoId, title });
  await chrome.storage.local.set({ history: filtered.slice(0, 15) });
  renderHistory();
}

async function renderHistory() {
  const { history = [] } = await chrome.storage.local.get('history');
  if (!historyList) return;
  historyList.innerHTML = '';
  if (history.length === 0) {
    const emptyMsg = document.createElement('div');
    emptyMsg.className = 'history-empty';
    emptyMsg.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en).noHistory;
    historyList.appendChild(emptyMsg);
  } else {
    history.forEach(h => {
      const btn = document.createElement('button');
      btn.className = 'history-item';
      btn.textContent = h.title || h.videoId;
      btn.onclick = () => playVideo(h.videoId, h.title);
      historyList.appendChild(btn);
    });
  }
}

async function renderSearchHistory() {
  const { searchHistory = [] } = await chrome.storage.local.get('searchHistory');
  if (!searchHistoryList) return;
  searchHistoryList.innerHTML = '';
  if (searchHistory.length === 0) {
    const emptyMsg = document.createElement('div');
    emptyMsg.className = 'history-empty';
    emptyMsg.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en).noHistory;
    searchHistoryList.appendChild(emptyMsg);
  } else {
    searchHistory.forEach(q => {
      const btn = document.createElement('button');
      btn.className = 'history-item';
      btn.textContent = q;
      btn.onclick = () => { searchInput.value = q; doSearch(); };
      searchHistoryList.appendChild(btn);
    });
  }
}

async function addSearchHistory(query) {
  const { searchHistory = [] } = await chrome.storage.local.get('searchHistory');
  const filtered = searchHistory.filter(q => q !== query);
  filtered.unshift(query);
  await chrome.storage.local.set({ searchHistory: filtered.slice(0, 15) });
  renderSearchHistory();
}

// ===== ウィンドウ/PiP制御 =====
async function getWindowSize() {
  const sW = window.screen.availWidth;
  const sH = window.screen.availHeight;
  return { w: 400, h: Math.round(400 * 9/16 + 35), left: sW - 420, top: sH - 320 };
}

async function playVideo(videoId, title) {
  if (!videoId) return;
  currentVideoId = videoId;
  
  // Title if missing but apiKey exists
  let finalTitle = title || "Loaded Video";
  playingTitle.textContent = finalTitle;
  
  if (!title && youtubeApiKey) {
    fetchVideoTitle(videoId).then(apiTitle => {
      if (apiTitle) {
        playingTitle.textContent = apiTitle;
        addHistory(videoId, apiTitle);
      }
    });
  }

  addHistory(videoId, finalTitle);
  setPlayingState(true);

  if (!title && youtubeApiKey) {
    fetchVideoTitle(videoId).then(apiTitle => {
      if (apiTitle) {
        playingTitle.textContent = apiTitle;
        addHistory(videoId, apiTitle);
      }
    });
  }

  const playUrl = `https://www.youtube.com/watch?v=${videoId}`;
  if (currentWindowId !== null) {
    try {
      const win = await chrome.windows.get(currentWindowId);
      if (win) {
        const [tab] = await chrome.tabs.query({ windowId: currentWindowId });
        if (tab) {
          currentTabId = tab.id; // Added: Update currentTabId when reusing window
          await chrome.tabs.update(tab.id, { url: playUrl, active: true });
          await chrome.windows.update(currentWindowId, { focused: true });
        }
        return;
      }
    } catch { currentWindowId = null; }
  }

  const size = await getWindowSize();
  chrome.windows.create({
    url: playUrl, type: 'popup', width: size.w, height: size.h, left: size.left, top: size.top, focused: true
  }, (win) => {
    if (chrome.runtime.lastError || !win) {
      console.warn("Popup creation failed:", chrome.runtime.lastError);
      setPlayingState(false);
      return;
    }
    currentWindowId = win.id;
    chrome.tabs.query({ windowId: win.id }, (tabs) => { if (tabs[0]) currentTabId = tabs[0].id; });
    document.body.classList.add('has-active-player');
  });
}

function setPlayingState(active) {
  if (playingInfo) playingInfo.style.display = active ? 'flex' : 'none';
  if (statusDot) statusDot.classList.toggle('active', active);
}

async function doSearch() {
  const q = searchInput.value.trim();
  if (!q) return;

  addSearchHistory(q);

  if (youtubeApiKey) {
    // Perform inline API search
    try {
      if (searchResultsSection) searchResultsSection.style.display = 'flex';
      if (searchResultsList) searchResultsList.innerHTML = `<div class="history-empty">${(TRANSLATIONS[currentLang] || TRANSLATIONS.en).searching}${q}</div>`;
      
      const results = await fetchSearchResults(q);
      renderSearchResults(results);
    } catch (e) {
      console.error("API Search failed, falling back:", e);
      fallbackSearch(q);
    }
  } else {
    fallbackSearch(q);
  }
}

function fallbackSearch(q) {
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
  chrome.windows.create({ url, type: 'popup', width: 800, height: 600 }, (win) => {
    if (!win) return;
    currentWindowId = win.id;
    chrome.tabs.query({ windowId: win.id }, (tabs) => { if (tabs[0]) currentTabId = tabs[0].id; });
    document.body.classList.add('has-active-player');
    setPlayingState(true);
  });
}

// ===== API Integration =====
async function fetchSearchResults(query) {
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=10&q=${encodeURIComponent(query)}&type=video&key=${youtubeApiKey}`;
  const resp = await fetch(url);
  const data = await resp.json();
  if (data.error) throw new Error(data.error.message);
  return data.items || [];
}

async function fetchVideoTitle(videoId) {
  try {
    const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet&id=${videoId}&key=${youtubeApiKey}`;
    const resp = await fetch(url);
    const data = await resp.json();
    if (data.items && data.items.length > 0) {
      return data.items[0].snippet.title;
    }
  } catch (e) { console.error("Title fetch failed", e); }
  return null;
}

function renderSearchResults(items) {
  if (!searchResultsList) return;
  searchResultsList.innerHTML = '';
  
  if (items.length === 0) {
    searchResultsList.innerHTML = `<div class="history-empty">${(TRANSLATIONS[currentLang] || TRANSLATIONS.en).noResults}</div>`;
    return;
  }

  items.forEach(item => {
    const vId = item.id.videoId;
    const info = item.snippet;
    
    const div = document.createElement('div');
    div.className = 'search-result-item';
    div.innerHTML = `
      <img class="result-thumb" src="${info.thumbnails.medium.url}" alt="thumb">
      <div class="result-info">
        <div class="result-title">${info.title}</div>
        <div class="result-meta">${info.channelTitle}</div>
      </div>
    `;
    div.onclick = () => playVideo(vId, info.title);
    searchResultsList.appendChild(div);
  });
}

function extractVideoId(url) {
  if (!url) return null;
  const match = url.match(/(?:v=|\/embed\/|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? match[1] : null;
}

// ===== イベントリスナー =====
loadBtn?.addEventListener('click', () => playVideo(extractVideoId(videoUrlInput.value)));
searchBtn?.addEventListener('click', doSearch);
getTabBtn?.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, lastFocusedWindow: true });
  if (tab?.url) {
    const vId = extractVideoId(tab.url);
    if (vId) playVideo(vId, tab.title?.replace(' - YouTube', ''));
  }
});

// PiP（ピクチャー・イン・ピクチャー）機能の復活
bringToFrontBtn?.addEventListener('click', () => {
  if (currentWindowId !== null) {
    // Popup自体を前に持ってくる
    chrome.windows.update(currentWindowId, { focused: true }).catch(() => {});
    
    // Popup内のYouTube動画に対してネイティブPiPを強制発動させる
    if (currentTabId) {
      chrome.scripting.executeScript({
        target: { tabId: currentTabId },
        func: () => {
          const video = document.querySelector('video');
          if (video) {
            if (document.pictureInPictureElement !== video) {
              video.requestPictureInPicture().catch(e => console.error("PiP Error:", e));
            } else {
              document.exitPictureInPicture().catch(e => console.error("Exit PiP Error:", e));
            }
          }
        }
      }).catch(err => {
        console.warn("PiP Script Injection Failed", err);
        currentWindowId = null;
        currentTabId = null;
        document.body.classList.remove('has-active-player');
        setPlayingState(false);
      });
    }
  }
});

sidePipBtn?.addEventListener('click', () => {
  if (currentTabId !== null) {
    try {
      // Chromeのセキュリティ(ユーザー操作の引き継ぎ)を突破するため非同期awaitを行わずに実行
      chrome.scripting.executeScript({
        target: { tabId: currentTabId },
        func: () => {
          const video = document.querySelector('video');
          if (video) {
            if (document.pictureInPictureElement) {
              document.exitPictureInPicture().then(() => {
                chrome.runtime.sendMessage({ type: 'RESTORE_PLAYER_WINDOW' }).catch(()=>{});
              });
            } else {
              video.requestPictureInPicture().then(() => {
                chrome.runtime.sendMessage({ type: 'MINIMIZE_PLAYER_WINDOW' }).catch(()=>{});
              }).catch(e => console.error(e));
            }
          }
        }
      });
    } catch (e) { console.error('Error executing PiP toggle:', e); }
  }
});

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === 'IS_PLAYER_TAB') {
    // Popupウィンドウ内のタブであれば「プレイヤー専用タブ」として認識し全画面化スタイルを適用させる
    const isPlayer = sender.tab && (sender.tab.windowId === currentWindowId);
    sendResponse({ isPlayerTab: !!isPlayer });
    return true; // 非同期応答の維持
  } else if (msg.type === 'PLAYER_CLOSED') { 
    currentWindowId = null; 
    currentTabId = null;
    document.body.classList.remove('has-active-player');
    setPlayingState(false); 
  } else if (msg.type === 'MINIMIZE_PLAYER_WINDOW') {
    if (currentWindowId !== null) {
      // Chromeの仕様上PiP元ウィンドウはminimizeできない(あるいは無視される)ため、画面外の遥か彼方に移動して完全に隠す
      chrome.windows.update(currentWindowId, { left: 30000, top: 30000 }).catch(() => {});
      document.body.classList.remove('has-active-player'); // サイドパネルの空間も閉じる
    }
  } else if (msg.type === 'RESTORE_PLAYER_WINDOW') {
    if (currentWindowId !== null) {
      document.body.classList.add('has-active-player');
      // 元の定位置に戻す
      getWindowSize().then(size => {
        chrome.windows.update(currentWindowId, { left: size.left, top: size.top, width: size.w, height: size.h, focused: true }).catch(()=>{});
      });
    }
  } else if (msg.type === 'CHANNELS_DETECTED') {
    const newChannels = msg.channels.filter(nc => !scrapedChannels.find(sc => sc.url === nc.url));
    if (newChannels.length > 0) {
      scrapedChannels = [...scrapedChannels, ...newChannels.map(c => ({...c, status: 'waiting', email: '', otherContact: ''}))];
      saveScraperData();
      renderScraperList();
      if (scraperStatus) scraperStatus.textContent = `${newChannels.length} 件を新しく追加しました。`;
    } else {
      if (scraperStatus) scraperStatus.textContent = `新しいチャンネルは見つかりませんでした。`;
    }
  }
});

globalClosePanel?.addEventListener('click', () => {
  if (currentWindowId !== null) {
    chrome.windows.remove(currentWindowId).catch(() => {});
    currentWindowId = null;
  }
  document.body.classList.remove('has-active-player');
  setPlayingState(false);
});

saveHistoryBtn?.addEventListener('click', async () => {
  const { history = [], searchHistory = [] } = await chrome.storage.local.get(['history', 'searchHistory']);
  const t = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  let text = t.saveTitle || "--- 🕐 Playlist & History ---\n\n";
  history.forEach(h => { text += `[${h.title}]\nhttps://www.youtube.com/watch?v=${h.videoId}\n\n`; });
  text += "\n" + (t.saveSearch || "--- 🔍 Search Query ---\n\n");
  searchHistory.forEach(q => { text += `・${q}\n`; });
  
  const blob = new Blob([text], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'SidePlayerPro_PlayList.txt';
  a.click();
  URL.revokeObjectURL(url);
});

clearHistoryBtn?.addEventListener('click', async () => {
  await chrome.storage.local.remove(['history', 'searchHistory']);
  renderHistory();
  renderSearchHistory();
});

langSelect?.addEventListener('change', async (e) => {
  currentLang = e.target.value;
  await chrome.storage.local.set({ lang: currentLang });
  updateUIStrings();
});

// Settings Events
toggleSettingsBtn?.addEventListener('click', () => {
  const isHidden = settingsPanel.style.display === 'none';
  settingsPanel.style.display = isHidden ? 'flex' : 'none';
});

saveSettingsBtn?.addEventListener('click', async () => {
  const newKey = apiKeyInput.value.trim();
  youtubeApiKey = newKey || DEFAULT_API_KEY;
  await chrome.storage.local.set({ apiKey: newKey });
  
  const originalText = saveSettingsBtn.textContent;
  saveSettingsBtn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.en).saveApiKey;
  setTimeout(() => {
    saveSettingsBtn.textContent = originalText;
    settingsPanel.style.display = 'none';
  }, 1000);
});

// Tab Events
tabVideosBtn?.addEventListener('click', () => {
  tabVideosBtn.classList.add('active');
  tabChannelsBtn.classList.remove('active');
  contentVideos.classList.add('active');
  contentChannels.classList.remove('active');
});

tabChannelsBtn?.addEventListener('click', () => {
  tabChannelsBtn.classList.add('active');
  tabVideosBtn.classList.remove('active');
  contentChannels.classList.add('active');
  contentVideos.classList.remove('active');
});

// Scraper Events
detectChannelsBtn?.addEventListener('click', async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (tab) {
    chrome.tabs.sendMessage(tab.id, { type: 'GET_CHANNEL_LIST' });
  }
});

processChannelsBtn?.addEventListener('click', startProcessingQueue);

exportCsvBtn?.addEventListener('click', exportToCSV);

clearScraperBtn?.addEventListener('click', async () => {
  scrapedChannels = [];
  await saveScraperData();
  renderScraperList();
  scraperStatus.textContent = 'リストをクリアしました。';
});

async function saveScraperData() {
  await chrome.storage.local.set({ scraperData: scrapedChannels });
}

function renderScraperList() {
  if (!scraperList) return;
  scraperList.innerHTML = '';
  
  if (scrapedChannels.length === 0) {
    scraperList.innerHTML = `<div class="history-empty">リストが空です</div>`;
    processChannelsBtn.style.display = 'none';
    return;
  }

  processChannelsBtn.style.display = 'block';

  scrapedChannels.forEach((ch, index) => {
    const div = document.createElement('div');
    div.className = 'scraper-item';
    
    let statusClass = 'waiting';
    let statusText = '待機中';
    if (ch.status === 'done') { statusClass = 'done'; statusText = '完了'; }
    else if (ch.status === 'skipped') { statusClass = 'error'; statusText = '除外 (' + ch.skipReason + ')'; }
    else if (ch.status === 'error') { statusClass = 'error'; statusText = '失敗'; }
    else if (ch.status === 'processing') { statusClass = 'waiting'; statusText = '処理中...'; }

    div.innerHTML = `
      <div class="scraper-item-top">
        <div class="scraper-name">${ch.name}</div>
        <div class="scraper-status-badge ${statusClass}">${statusText}</div>
      </div>
      <div class="scraper-detail-row">
        <span class="scraper-icon">📧</span>
        <span class="scraper-text-hl">${ch.email || (ch.status === 'done' ? 'なし' : '-')}</span>
      </div>
      <div class="scraper-detail-row">
        <span class="scraper-icon">🔗</span>
        <span class="scraper-text-hl">${ch.otherContact || '-'}</span>
      </div>
    `;
    scraperList.appendChild(div);
  });
}

async function startProcessingQueue() {
  if (isProcessingQueue) return;
  isProcessingQueue = true;
  processChannelsBtn.disabled = true;
  scraperStatus.textContent = '自動巡回を開始します...';

  for (let i = 0; i < scrapedChannels.length; i++) {
    if (scrapedChannels[i].status === 'done') continue;

    scrapedChannels[i].status = 'processing';
    renderScraperList();
    scraperStatus.textContent = `${scrapedChannels[i].name} を保持中...`;

    try {
      // Background Service Workerに依頼 (YouTube巡回とSNS深掘り)
      const result = await chrome.runtime.sendMessage({ 
        type: 'SCRAPE_CHANNEL_FULL', 
        channelUrl: scrapedChannels[i].url 
      });
      
      if (result) {
        if (result.skipReason) {
          scrapedChannels[i].status = 'skipped';
          scrapedChannels[i].skipReason = result.skipReason;
          scrapedChannels[i].email = '';
          scrapedChannels[i].otherContact = '';
        } else {
          scrapedChannels[i].email = result.email || '';
          scrapedChannels[i].otherContact = result.otherContact || '';
          scrapedChannels[i].status = 'done';
        }
      } else {
        scrapedChannels[i].status = 'error';
      }
    } catch (e) {
      console.error("Scrape error:", e);
      scrapedChannels[i].status = 'error';
    }
    
    await saveScraperData();
    renderScraperList();
    // 負荷軽減のための待機
    await new Promise(r => setTimeout(r, 3000)); 
  }

  isProcessingQueue = false;
  processChannelsBtn.disabled = false;
  scraperStatus.textContent = 'すべての処理が完了しました。';
}

function exportToCSV() {
  if (scrapedChannels.length === 0) return;

  const header = ['チャンネル名', 'チャンネルURL', 'メールアドレス', 'その他の連絡先', 'ステータス', '備考（除外理由）'];
  const rows = scrapedChannels.map(ch => {
    let statusText = '待機中';
    if (ch.status === 'done') statusText = '完了';
    else if (ch.status === 'skipped') statusText = '除外';
    else if (ch.status === 'error') statusText = '失敗';

    return [
      `"${ch.name.replace(/"/g, '""')}"`,
      `"${ch.url}"`,
      `"${(ch.email || '').replace(/"/g, '""')}"`,
      `"${(ch.otherContact || '').replace(/"/g, '""')}"`,
      `"${statusText}"`,
      `"${(ch.skipReason || '').replace(/"/g, '""')}"`
    ];
  });

  const csvContent = "\ufeff" + [header, ...rows].map(e => e.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const date = new Date().toISOString().slice(0, 10);
  a.href = url;
  a.download = `YouTube_Channels_${date}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

initLanguage();
