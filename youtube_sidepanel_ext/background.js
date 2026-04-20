chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) => console.error(error));

let playerWindowId = null;
let playerTabId = null; 

chrome.windows.onRemoved.addListener((windowId) => {
  if (windowId === playerWindowId) {
    playerWindowId = null;
    playerTabId = null;
    chrome.runtime.sendMessage({ type: 'PLAYER_CLOSED' }).catch(() => {});
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  // async関数で処理を囲む
  (async () => {
    if (message.type === 'SET_PLAYER_WINDOW') {
      playerWindowId = message.windowId;
      // windowIdからタブ情報を非同期で取得
      const tabs = await chrome.tabs.query({ windowId: playerWindowId });
      if (tabs[0]) {
        playerTabId = tabs[0].id;
      }
    } else if (message.type === 'IS_PLAYER_TAB') {
      // sender.tab.idが存在し、playerTabIdと一致するかを判定
      const isPlayer = sender.tab && sender.tab.id === playerTabId && playerTabId !== null;
      sendResponse({ isPlayerTab: isPlayer });
    } else if (message.type === 'SCRAPE_CHANNEL_FULL') {
      try {
        const result = await scrapeChannelDetails(message.channelUrl);
        sendResponse(result);
      } catch (e) {
        console.error(e);
        sendResponse(null);
      }
    }
  })();

  return true;
});

async function scrapeChannelDetails(url) {
  // チャンネルページを開く (ユーザーの邪魔にならないよう、極力目立たない形)
  const tab = await chrome.tabs.create({ url, active: false });
  
  // 読み込み待ち & スクリプト実行
  const result = await new Promise((resolve) => {
    let retryCount = 0;
    const checkInterval = setInterval(async () => {
      try {
        const [res] = await chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: async () => {
            // 「...ほかXX件のリンク」または概要を開く
            const moreBtn = document.querySelector('yt-description-shape #truncated-text, #description-container #more, ytd-channel-tagline-renderer .more-endpoint');
            if (moreBtn) moreBtn.click();
            
            await new Promise(r => setTimeout(r, 1000));
            
            const modal = document.querySelector('ytd-about-channel-renderer, #description-modal, ytd-unified-share-panel-renderer');
            // メールアドレスボタンを探す (この時点ではCAPTCHAがかかっている可能性が高い)
            const emailBtn = document.querySelector('#email-container button, #view-email-button');
            const emailText = document.querySelector('#email-container #email')?.innerText;
            
            // 概要・タイトルの取得
            const descriptionElem = document.querySelector('#description-container, #description, yt-attributed-string#description');
            const descriptionText = descriptionElem ? descriptionElem.innerText || '' : '';
            const titleElem = document.querySelector('ytd-channel-name yt-formatted-string, #channel-name, .ytd-channel-name');
            const titleText = titleElem ? titleElem.innerText || '' : '';
            
            let skipReason = null;
            const fullText = (titleText + " " + descriptionText);

            if (fullText.length > 10 && !/[ぁ-んァ-ン一-龥]/.test(fullText)) {
              skipReason = '海外チャンネル';
            } else if (/(漫画|マンガ|イラスト|アニメ).{0,15}(解説|動画|紹介)/i.test(fullText)) {
              skipReason = '漫画・イラスト解説';
            } else if (/営業禁止|営業お断り|宣伝お断り|勧誘お断り|案件お断り/i.test(descriptionText)) {
              skipReason = '営業禁止';
            } else if (/TV局|テレビ局|公式テレビ|放送局|日本テレビ|日テレ|TBS|フジテレビ|テレビ朝日|テレ朝|テレビ東京|テレ東|NHK|読売テレビ|関西テレビ|MBS|ABCテレビ/i.test(fullText)) {
              skipReason = 'TV局';
            }

            // 外部リンクを取得
            const links = Array.from(document.querySelectorAll('ytd-about-channel-renderer a, #link-list-container a')).map(a => a.href);
            
            return { email: emailText || '', links: links || [], skipReason: skipReason };
          }
        });
        
        if (res.result && (res.result.links.length > 0 || res.result.skipReason || retryCount > 5)) {
          clearInterval(checkInterval);
          resolve(res.result);
        }
      } catch (e) { console.error(e); }
      
      retryCount++;
      if (retryCount > 10) {
        clearInterval(checkInterval);
        resolve({ email: '', links: [] });
      }
    }, 2000);
  });

  // タブを閉じる
  chrome.tabs.remove(tab.id);

  // SNS深掘り
  let finalEmail = result.email;
  let otherContact = '';

  if (result.skipReason) {
    return { email: '-', otherContact: '-', skipReason: result.skipReason };
  }

  const snsPatterns = [/twitter\.com/, /x\.com/, /instagram\.com/, /facebook\.com/, /linktr\.ee/];
  const snsLinks = result.links.filter(link => snsPatterns.some(p => p.test(link)));

  if (!finalEmail) {
    for (const snsLink of snsLinks) {
      const snsEmail = await deepSearchEmail(snsLink);
      if (snsEmail) {
        finalEmail = snsEmail;
        break;
      }
    }
  }

  // メールが見つからない場合、最初のSNSリンクを「その他の連絡先」にする
  if (!finalEmail && snsLinks.length > 0) {
    otherContact = snsLinks[0];
  } else if (!finalEmail && result.links.length > 0) {
    otherContact = result.links[0];
  }

  return { email: finalEmail, otherContact };
}

async function deepSearchEmail(url) {
  try {
    const resp = await fetch(url);
    const text = await resp.text();
    // メールアドレスの正規表現 (簡易版)
    const matches = text.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g);
    if (matches && matches.length > 0) {
      // YouTubeなどのドメイン外のものを優先（あるいは重複排除）
      const filtered = matches.filter(m => !m.includes('sentry.io') && !m.includes('google.com'));
      return filtered[0] || null;
    }
  } catch (e) {
    console.warn(`Deep search failed for ${url}:`, e);
  }
  return null;
}
