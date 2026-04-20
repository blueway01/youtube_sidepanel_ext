(function() {
  // コンテキスト有効チェック用ヘルパー
  function isContextValid() {
    return !!(typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.id);
  }

  // 自動フィットや複雑な監視をすべて削除
  // メインのYouTubeタブでは「再生検知」も行わない（ブラウザの動作を重くするため）

  // プレイヤー専用タブでのみスタイルを適用
  async function checkAndStyle() {
    if (!isContextValid()) return;
    try {
      const resp = await chrome.runtime.sendMessage({ type: 'IS_PLAYER_TAB' });
      if (resp && resp.isPlayerTab) {
        if (location.pathname === '/watch') {
          const style = document.createElement('style');
          style.textContent = `
            #masthead-container, #guide, #player-ads, #secondary, #below, #comments { display: none !important; }
            html, body { overflow: hidden !important; background: #000 !important; }
            #movie_player, .html5-video-player { width: 100vw !important; height: 100vh !important; position: fixed !important; top:0; left:0; z-index:9999; }
          `;
          document.documentElement.appendChild(style);
        }
      }
    } catch {}
  }


  // チャンネル抽出ロジック
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === 'GET_CHANNEL_LIST') {
      const channelItems = document.querySelectorAll('ytd-channel-renderer, ytd-grid-channel-renderer');
      const results = [];
      channelItems.forEach(item => {
        const nameNode = item.querySelector('#channel-title, #title');
        const urlNode = item.querySelector('a#main-link, a#channel-info');
        if (nameNode && urlNode) {
          results.push({
            name: nameNode.innerText.trim(),
            url: new URL(urlNode.href, location.origin).href
          });
        }
      });
      
      // もし個別レンダラーで見つからない場合は、汎用レンダラーからも探す
      if (results.length === 0) {
        document.querySelectorAll('ytd-video-renderer').forEach(item => {
          const channelLink = item.querySelector('#channel-info a, ytd-channel-name a');
          if (channelLink && channelLink.href.includes('/@')) {
            results.push({
              name: channelLink.innerText.trim(),
              url: new URL(channelLink.href, location.origin).href
            });
          }
        });
      }

      chrome.runtime.sendMessage({ type: 'CHANNELS_DETECTED', channels: results });
    }
  });

  checkAndStyle();
  document.addEventListener('yt-navigate-finish', checkAndStyle);
})();
