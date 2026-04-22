// content.js

/**
 * サイドパネルiframeのセレクタ
 */
const SIDE_PANEL_IFRAME_SELECTOR = 'iframe[src*="sidepanel.html"]'; 

/**
 * YouTubeミニプレイヤーのセレクタ
 */
const YOUTUBE_MINI_PLAYER_SELECTOR = 'ytd-miniplayer';

/**
 * ピクチャーインピクチャー（PiP）状態の変化を監視
 */
function handlePiPChange() {
    const pipElement = document.pictureInPictureElement;
    
    if (pipElement && pipElement.tagName === 'VIDEO') {
        console.log('📺 PiP検知: UIを即時非表示化');
        hideSidePanel();
        hideMiniPlayer();
    } else {
        console.log('📺 PiP終了');
        // showSidePanel(); // 必要ならコメントアウトを外す
        // showMiniPlayer();
    }
}

function hideSidePanel() {
    const iframe = document.querySelector(SIDE_PANEL_IFRAME_SELECTOR);
    if (iframe) {
        iframe.style.display = 'none';
        console.log('✅ サイドパネル非表示');
    }
}

function hideMiniPlayer() {
    const miniPlayer = document.querySelector(YOUTUBE_MINI_PLAYER_SELECTOR);
    if (miniPlayer) {
        miniPlayer.style.display = 'none';
        console.log('✅ ミニプレイヤー非表示');
    }
}

// イベントリスナー設定
document.addEventListener('enterpictureinpicture', handlePiPChange);
document.addEventListener('leavepictureinpicture', handlePiPChange);

if (document.pictureInPictureElement) {
    handlePiPChange();
}
