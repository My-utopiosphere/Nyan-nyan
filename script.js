const canvas = document.getElementById("cat-canvas");
const ctx = canvas.getContext("2d");
const catStage = document.getElementById("cat-stage");
const catNameEl = document.getElementById("cat-name");
const moodTagEl = document.getElementById("mood-tag");
const dialogTextEl = document.getElementById("dialog-text");
const petCountEl = document.getElementById("pet-count");
const milestoneEl = document.getElementById("milestone-text");
const soundToggleBtn = document.getElementById("sound-toggle");
const bgSparklesEl = document.getElementById("bg-sparkles");
const particleLayerEl = document.getElementById("particle-layer");

// 20x18 도트 고양이 스프라이트 목록 (각 줄 20글자)
const CATS = [
  {
    name: "딸기 리본 냥이",
    mood: "러블리 +100",
    palette: {
      O: "#5e2745", // 아웃라인
      X: "#fff7fb", // 크림 화이트 털
      P: "#ffb3d9", // 귓속 핑크
      E: "#3d1b2e", // 눈동자
      H: "#ffffff", // 눈 반짝이
      B: "#ff8ec7", // 볼터치
      N: "#ff5ca8", // 코
      R: "#ff5ca8", // 리본 메인
      W: "#ffc9e3", // 리본 하이라이트
    },
    grid: [
      "....................",
      "...OO........OO.....",
      "..OXXORR..RROXXO....",
      "..OXPORRWWRROPXO....",
      "..OXXXRR..RRXXXO....",
      ".OXXXXXXXXXXXXXXO...",
      ".OXXXXXXXXXXXXXXO...",
      ".OXXHEXXXXXXHEXXO...",
      ".OXBEEXXNNXXEEBXO...",
      "..OXXXXXXXXXXXXO....",
      "..OORRRRWWRRRRRO....",
      "..OXXXXXXXXXXXXO....",
      "..OXXXXXXXXXXXXO.OO.",
      "..OXXOXXXXXXOXXOOXXO",
      "..OXXOXXXXXXOXXOOXXO",
      "..OOXOXXXXXXOXOOOXXO",
      "...OOXOOOOOOXOOOOOO.",
      "....OO......OO......",
    ],
  },
  {
    name: "딸기우유 웃음 냥이",
    mood: "말랑함 +200",
    palette: {
      O: "#6b2b4c",
      X: "#ffd6ea", // 딸기우유 털
      S: "#ffb8dc", // 은은한 그림자
      P: "#ff7eb9",
      E: "#4d1f37",
      B: "#ff5ca8",
      N: "#ff4791",
      R: "#ffffff", // 하얀 목도리/레이스
      W: "#fff0f7",
    },
    grid: [
      "....................",
      "...OO........OO.....",
      "..OXXO......OXXO....",
      "..OXPO......OPXO....",
      "..OXXXOOOOOOXXXO....",
      ".OXXXXXXXXXXXXXXO...",
      ".OXXXXXXXXXXXXXXO...",
      ".OXXEEEXXXXEEEXXO...",
      ".OXBEXEXNNXEXEBXO...",
      "..OXXXXXXXXXXXXO....",
      "..OORRRRRRRRRRRO....",
      "..OXXWWWWWWWWXXO....",
      "..OXXXXXXXXXXXXO.OO.",
      "..OXXOXXXXXXOXXOOXXO",
      "..OXXOXXXXXXOXXOOXXO",
      "..OOXOXXXXXXOXOOOXXO",
      "...OOXOOOOOOXOOOOOO.",
      "....OO......OO......",
    ],
  },
  {
    name: "치즈 식빵 냥이",
    mood: "따끈따끈 +150",
    palette: {
      O: "#6e382e",
      X: "#ffd4a3", // 살구치즈 털
      T: "#ffa96b", // 줄무늬
      P: "#ff9eb5",
      E: "#3b1c17",
      H: "#ffffff",
      B: "#ff7b9c",
      N: "#ff6b8b",
      R: "#ff6b9e",
    },
    grid: [
      "....................",
      "....................",
      "...OO...TT...OO.....",
      "..OXXO.OTTO.OXXO....",
      "..OXPOOOXXOOOPXO....",
      "..OXXXXXXXXXXXXO....",
      ".OXXTXXXXXXXXTXXO...",
      ".OXXHEXXXXXXHEXXO...",
      ".OXBEEXXNNXXEEBXO...",
      ".OXXXXXXXXXXXXXXO...",
      ".OXXXXXXXXXXXXXXO...",
      ".OXXTXXXXXXXXTXXO...",
      ".OXXXXXXXXXXXXXXOOO.",
      ".OXXXXXXXXXXXXXXOXXO",
      ".OXXXXXXXXXXXXXXOXXO",
      "..OOOOOOOOOOOOOOOXXO",
      ".................OO.",
      "....................",
    ],
  },
  {
    name: "별빛 까망 냥이",
    mood: "반짝임 +300",
    palette: {
      O: "#2c1624",
      X: "#4f3246", // 포근한 코코아블랙
      P: "#ff8ec7",
      E: "#ffe47a", // 노란 별빛 눈
      H: "#ffffff",
      B: "#ff75b5",
      N: "#ffa6d0",
      R: "#ff70b8", // 분홍 별 목걸이
      Y: "#fff29c", // 반짝 별
    },
    grid: [
      ".......Y............",
      "...OO........OO..Y..",
      "..OXXO......OXXO....",
      "..OXPO......OPXO....",
      "..OXXXOOOOOOXXXO....",
      ".OXXXXXXXXXXXXXXO...",
      ".OXXXXXXXXXXXXXXO...",
      ".OXXHEXXXXXXHEXXO...",
      ".OXBEEXXNNXXEEBXO...",
      "..OXXXXXXXXXXXXO....",
      "..OORRRRYYRRRRRO....",
      "..OXXXXXXXXXXXXO....",
      "..OXXXXXXXXXXXXO.OO.",
      "..OXXOXXXXXXOXXOOXXO",
      "..OXXOXXXXXXOXXOOXXO",
      "..OOXOXXXXXXOXOOOXXO",
      "...OOXOOOOOOXOOOOOO.",
      "....OO......OO......",
    ],
  },
  {
    name: "졸린 젤리 냥이",
    mood: "나른함 +999",
    palette: {
      O: "#573659",
      X: "#e9dcff", // 연보라 솜사탕 털
      P: "#ff99cc",
      E: "#573659", // 감은 눈
      B: "#ff8ec7",
      N: "#ff66ad",
      R: "#ffb3d9",
      Z: "#ff70b8", // 핑크 하트/zzz
    },
    grid: [
      "................ZZ..",
      "...OO........OO.Z...",
      "..OXXO......OXXO....",
      "..OXPO......OPXO....",
      "..OXXXOOOOOOXXXO....",
      ".OXXXXXXXXXXXXXXO...",
      ".OXXXXXXXXXXXXXXO...",
      ".OXXXXXXXXXXXXXXO...",
      ".OXBEEXXNNXXEEBXO...",
      "..OXXXXXXXXXXXXO....",
      "..OORRRRRRRRRRRO....",
      "..OXXXXXXXXXXXXO....",
      "..OXXXXXXXXXXXXO.OO.",
      "..OXXOXXXXXXOXXOOXXO",
      "..OXXOXXXXXXOXXOOXXO",
      "..OOXOXXXXXXOXOOOXXO",
      "...OOXOOOOOOXOOOOOO.",
      "....OO......OO......",
    ],
  },
  {
    name: "하트 뿜뿜 삼색냥",
    mood: "애정 +500",
    palette: {
      O: "#5e2745",
      X: "#fff8f2", // 하얀 바탕
      C: "#ffb088", // 살구 얼룩
      K: "#7a445e", // 포도초코 얼룩
      P: "#ffa3cf",
      E: "#3d1b2e",
      H: "#ffffff",
      B: "#ff75b5",
      N: "#ff5ca8",
      R: "#ff4f9a", // 하트
    },
    grid: [
      "......RR..RR........",
      "...OO.RRRRRR.OO.....",
      "..OXXO.RRRR.OXXO....",
      "..OXPO..RR..OPXO....",
      "..OXXXOOOOOOOKKO....",
      ".OCCCXXXXXXXXXXKO...",
      ".OCCCXXXXXXXXXXXO...",
      ".OCXHEXXXXXXHEXXO...",
      ".OXBEEXXNNXXEEBXO...",
      "..OXXXXXXXXXXXXO....",
      "..OORRRRRRRRRRRO....",
      "..OXXXXXXXXCCXXO....",
      "..OXXXXKXXXCCXXO.OO.",
      "..OXXOXXXXXXOXXOOCCO",
      "..OXXOXXXXXXOXXOOCCO",
      "..OOXOXXXXXXOXOOOCCO",
      "...OOXOOOOOOXOOOOOO.",
      "....OO......OO......",
    ],
  },
];

// 부담 제로! 다정하고 포근한 응원 문구 모음
const MESSAGES = [
  "오늘 아무것도 안 했어도 괜찮아. 숨 쉬고 있는 것만으로도 이미 충분해 🐾",
  "고양이도 하루에 16시간은 잔대. 너도 오늘은 맘 편히 늘어져도 되는 날이야 💤",
  "이불 밖은 위험해! 포근한 이불 속에서 귤 까먹듯이 천천히 쉬어가자 🍓",
  "생산성 같은 건 잠깐 창밖에 던져두고, 지금은 귀여운 거 보면서 멍때리자 ✨",
  "잘하려고 애쓰지 않아도 돼. 지금 그대로도 충분히 사랑스러운걸 🎀",
  "어깨에 힘 툭 빼고, 미간도 살살 풀어보자. 토닥토닥 💕",
  "느리게 가도 괜찮고, 제자리에 멈춰 서 있어도 괜찮아. 네 속도가 제일 소중해 🌸",
  "오늘의 목표: 물 한 모금 마시기! 그것만 해내도 100점 만점이야 💧",
  "마음이 무거운 날엔 구름 위에서 뒹구는 핑크 고양이 생각을 해봐 ☁️",
  "휴식은 게으름이 아니라 다음을 위한 충전이래. 맘껏 방전 회복하자 🔋",
  "누가 뭐래도 이 화면 속 고양이들은 전부 네 편이야! 냐옹! 🐱",
  "배고프면 맛있는 거 먹구, 졸리면 그냥 자버려도 돼. 아무도 안 혼내 🍰",
  "작은 발바닥 젤리가 네 마음을 폭신하게 눌러줄게. 말랑말랑... 🐾",
  "오늘 하루 버텨낸 너에게 투명한 왕관과 딸기 케이크를 수여합니다 👑🍓",
  "지금 당장 거창한 계획을 세우지 않아도 괜찮아. 오늘 밤 잘 자는 게 최고야 🌙",
  "쓸모없는 짓을 할 때 뇌가 제일 행복하대. 나랑 계속 아무 의미 없는 클릭 놀이 하자 💖",
  "비가 오나 눈이 오나 네 방 안만큼은 늘 포근하고 안전했으면 좋겠어 🌷",
  "생각이 너무 많아질 땐 고양이 코를 톡! 누른다고 상상해 봐. 삐빅, 걱정 정지! 👃",
  "남들 속도에 맞출 필요 없어. 넌 너만의 계절에 피어날 거야 🌼",
  "지금 기분이 조금 축 처져 있다면, 화면을 세 번 더 눌러서 고양이 골골송을 들어봐 🎶",
];

const MILESTONES = [
  { count: 1, text: "첫 쓰담쓰담 성공! 고양이가 꼬리를 살랑거려요 🐾" },
  { count: 5, text: "5번 쓰다듬었다! 포근함 게이지가 차오르는 중... 💗" },
  { count: 10, text: "10번 달성! 고양이들이 단체로 골골송을 부르기 시작했어요 ♪" },
  { count: 20, text: "20번이나 눌러줬어! 오늘의 쓸데없고 사랑스러운 1등 🎀" },
  { count: 35, text: "35번! 이 구역 최고의 고양이 집사로 임명합니다 👑" },
  { count: 50, text: "50번 돌파!! 핑크 하트 폭죽이 마음속에 팡팡 터졌어요 🎉" },
];

let currentCatIndex = 0;
let lastMsgIndex = -1;
let petCount = 0;
let soundEnabled = true;
let typingTimer = null;
let audioCtx = null;

// 8-bit 뿅뿅 귀여운 효과음 생성 (Web Audio API)
function playCuteChime() {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5]; // C5 E5 G5 C6
    const pick = notes[Math.floor(Math.random() * notes.length)];

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(pick, now);
    osc.frequency.exponentialRampToValueAtTime(pick * 1.25, now + 0.08);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.17);
  } catch (_) {
    // 오디오 차단 환경에서는 조용히 무시
  }
}

// 캔버스에 도트 고양이 그리기
function drawCat(cat) {
  const pixelSize = 8; // 20 * 8 = 160, 18 * 8 = 144
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  cat.grid.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === ".") continue;
      const color = cat.palette[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x * pixelSize, y * pixelSize, pixelSize, pixelSize);
    }
  });
}

// 대사 타자기 효과
function typeMessage(text) {
  if (typingTimer) {
    clearInterval(typingTimer);
  }
  dialogTextEl.textContent = "";
  let idx = 0;
  typingTimer = setInterval(() => {
    idx += 1;
    dialogTextEl.textContent = text.slice(0, idx);
    if (idx >= text.length) {
      clearInterval(typingTimer);
      typingTimer = null;
    }
  }, 24);
}

// 클릭 위치에 귀여운 도트 하트/반짝이 파티클 터뜨리기
function spawnParticles(clientX, clientY) {
  const icons = ["♥", "★", "🐾", "🍓", "✿", "✧"];
  const colors = ["#ff5ca8", "#ff8ec7", "#ffa3d1", "#ffd166", "#ff4791"];
  const count = 6;

  for (let i = 0; i < count; i++) {
    const el = document.createElement("span");
    el.className = "click-particle";
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.left = `${clientX}px`;
    el.style.top = `${clientY}px`;
    el.style.color = colors[Math.floor(Math.random() * colors.length)];

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const dist = 34 + Math.random() * 44;
    el.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--dy", `${Math.sin(angle) * dist - 14}px`);

    particleLayerEl.appendChild(el);
    setTimeout(() => el.remove(), 880);
  }
}

// 고양이 & 응원 문구 전환
function triggerCheer(x, y) {
  petCount += 1;
  petCountEl.textContent = String(petCount);

  // 다음 고양이 랜덤 선택 (직전과 다르게)
  let nextCat = Math.floor(Math.random() * CATS.length);
  if (CATS.length > 1 && nextCat === currentCatIndex) {
    nextCat = (nextCat + 1) % CATS.length;
  }
  currentCatIndex = nextCat;
  const cat = CATS[currentCatIndex];

  // 다음 문구 랜덤 선택 (직전과 다르게)
  let nextMsg = Math.floor(Math.random() * MESSAGES.length);
  if (MESSAGES.length > 1 && nextMsg === lastMsgIndex) {
    nextMsg = (nextMsg + 1) % MESSAGES.length;
  }
  lastMsgIndex = nextMsg;

  drawCat(cat);
  catNameEl.textContent = cat.name;
  moodTagEl.textContent = cat.mood;
  typeMessage(MESSAGES[nextMsg]);

  // 말랑 점프 애니메이션 재트리거
  catStage.classList.remove("boing");
  void catStage.offsetWidth;
  catStage.classList.add("boing");

  // 마일스톤 체크
  const hit = MILESTONES.find((m) => m.count === petCount);
  if (hit) {
    milestoneEl.textContent = hit.text;
  }

  playCuteChime();
  spawnParticles(x, y);
}

// 배경에 둥둥 떠다니는 하트/별 생성
function initBackgroundSparkles() {
  const symbols = ["♡", "♥", "✧", "✿", "⋆"];
  const colors = ["#ff9ece", "#ffb8dc", "#ff7eb9", "#ffffff"];

  for (let i = 0; i < 18; i++) {
    const span = document.createElement("span");
    span.className = "bg-float";
    span.textContent = symbols[i % symbols.length];
    span.style.left = `${Math.random() * 100}%`;
    span.style.color = colors[i % colors.length];
    span.style.fontSize = `${12 + Math.floor(Math.random() * 10)}px`;
    span.style.animationDuration = `${9 + Math.random() * 10}s`;
    span.style.animationDelay = `${-Math.random() * 14}s`;
    bgSparklesEl.appendChild(span);
  }
}

// 사운드 버튼 클릭 시에는 고양이 전환 이벤트 막기
soundToggleBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  soundEnabled = !soundEnabled;
  soundToggleBtn.textContent = soundEnabled ? "🔊" : "🔇";
});

// 화면 아무 곳이나 클릭하면 반응!
document.addEventListener("click", (e) => {
  triggerCheer(e.clientX, e.clientY);
});

// 스페이스바 / 엔터키로도 편하게 누르기
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" || e.code === "Enter") {
    e.preventDefault();
    const rect = catStage.getBoundingClientRect();
    triggerCheer(rect.left + rect.width / 2, rect.top + rect.height / 2);
  }
});

// 초기 렌더링
initBackgroundSparkles();
drawCat(CATS[0]);
