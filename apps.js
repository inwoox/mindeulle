// 앱 스토어 주소 한곳에서 관리 (links/ 페이지와 go/<앱>/ 바로가기가 같이 쓴다)
// live: false 면 '곧 출시'(status: "review" 면 '심사 대기 중', "prep" 이면 '준비 중')로 보이고 눌리지 않는다. 출시되면 true 로만 바꾸면 된다.
window.APPS = {
  pacegraphy: {
    name: "PaceGraphy",
    nameKo: "페이스그라피",
    icon: "img/pacegraphy.png",
    ko: "러닝 기록 캡처 한 장으로, 오늘 달린 기록을 사진·영상 위에",
    en: "Put today's run on your photos and videos with one screenshot",
    // 앱 받기 페이지 카드의 앱 화면 + 한 줄 소개 (2026-11-19)
    shot: "img/pacegraphy-shot.jpg",
    introKo: "거리·페이스·심박이 사진 위에 바로 올라가요.<br>글씨·템플릿·비율도 마음대로 바꿔요.",
    introEn: "Distance, pace and heart rate go right onto your photo.<br>Change the font, template and ratio as you like.",
    ios: { url: "https://apps.apple.com/app/id6762495276", live: true },
    android: { url: "https://play.google.com/store/apps/details?id=com.inwoo.pacegraphy", live: true }
  },
  kokcut: {
    name: "KokCut",
    nameKo: "콕컷",
    icon: "img/kokcut.png",
    ko: "좋은 순간만 콕 찍으면, 영상 여러 개가 하나로",
    en: "Tap the best moments. Get one video.",
    shot: "img/kokcut-shot.jpg",
    introKo: "여러 영상을 선택하고, 영상 합치기를 누르면<br>선택된 영상들 중 일부 부분만 자동 선택하여<br>빠르게 합쳐주고, 전환이나 효과를 넣습니다.",
    introEn: "Pick several videos and tap Merge.<br>It automatically picks short parts of each video,<br>joins them quickly, and adds transitions and effects.",
    ios: { url: "https://apps.apple.com/app/id6826712066", live: true },  // 2026-11-14 App Store 출시
    android: { url: "https://play.google.com/store/apps/details?id=com.kokcut.kokcut", live: false, test: "kokcut-test/" }
  },
  ttlog: {
    name: "BebeDay",
    nameKo: "BebeDay",
    icon: "img/ttlog.png?v=2",
    // 2026-12-19 사용자: 앱 받기 화면에 사진 배경이 없으니 '직관적인 수유 기록 앱'으로 소개
    ko: "한눈에 보는 수유 기록",
    en: "Feeding log at a glance",
    shot: "img/ttlog-shot.jpg?v=3",
    introKo: "마지막 수유와 다음 수유 예상 시간이 첫 화면에 바로.<br>잠금 화면에서 한 번에 수유·기저귀·수면 기록,<br>엄마 아빠가 같은 기록을 함께 봐요.",
    introEn: "Your last feed and the next one, right on the first screen.<br>One tap from the lock screen for feeds, diapers and sleep,<br>and the same log for both parents.",
    // status: "review" 면 '심사 대기 중', "prep" 이면 '준비 중', 없으면 '곧 출시'. 출시되면 live: true 로 (2026-11-28 App Store 심사 제출)
    ios: { url: "https://apps.apple.com/app/id6840323712", live: true },  // 2026-12-01 App Store 출시
    android: { url: "https://play.google.com/store/apps/details?id=com.ttlabs.tt_log", live: false, test: "ttlog-test/" }  // 2026-12-18 비공개 테스트 링크 연결
  },
  picslim: {
    name: "PicSlim",
    nameKo: "픽슬림",
    icon: "img/picslim.png",
    ko: "원클릭으로 용량 줄이기, 분류, 삭제까지",
    en: "Shrink, sort & delete in a tap",
    shot: "img/picslim-shot.jpg",
    introKo: "큰 사진·동영상부터 한눈에.<br>화질은 그대로 용량만 줄이고,<br>앨범으로 분류하고, 안전하게 지워요.",
    introEn: "Your biggest photos and videos first.<br>Shrink them without losing quality,<br>sort them into albums and delete safely.",
    // 2026-12-18 App Store 심사 제출 · Play 비공개 테스트 검토 중. 출시되면 live: true 로
    ios: { url: "https://apps.apple.com/app/id6848923006", live: false, status: "review" },
    android: { url: "https://play.google.com/store/apps/details?id=com.inwoox.picslim", live: false, test: "picslim-test/" }
  }
};

// 어디서 들어왔는지(?from=ig-reel-kokcut)를 Play 스토어 유입 경로로 넘긴다
window.storeUrl = function (store, url) {
  try {
    var from = new URLSearchParams(location.search).get("from");
    if (from && store === "android") {
      return url + (url.indexOf("?") < 0 ? "?" : "&") + "referrer=" + encodeURIComponent("utm_source=" + from);
    }
  } catch (e) {}
  return url;
};

// 이 기기: ios · android · other
window.devicePlatform = function () {
  var ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) return "ios";
  return "other";
};
