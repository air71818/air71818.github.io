const canvas = document.querySelector("#aurora");
const ctx = canvas.getContext("2d");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const languageKey = "portfolio-language";

const translations = {
  zh: {
    "Primary navigation": "主要導覽",
    "Language": "語言",
    "Tobi Kang home": "Tobi Kang 首頁",
    "Work": "作品",
    "Stack": "技術",
    "Contact": "聯絡",
    "Frontend Engineer / Interface Builder": "前端工程師 / 介面建構者",
    "Design-grade frontend with production instincts.": "具備產品直覺的設計級前端。",
    "I build polished, fast, and resilient web experiences where interaction details, visual systems, and product constraints all line up.": "我打造精緻、快速且可靠的網頁體驗，讓互動細節、視覺系統與產品限制能夠一致運作。",
    "Contact me": "聯絡我",
    "View work": "查看作品",
    "Tobi Kang profile card": "Tobi Kang 個人卡片",
    "Tobi Kang GitHub avatar": "Tobi Kang GitHub 頭像",
    "Available for frontend collaboration": "可洽談前端合作",
    "Portfolio highlights": "作品集亮點",
    "UI Systems": "UI 系統",
    "Reusable, clear, scalable": "可重用、清晰、可擴充",
    "Motion": "動效",
    "Responsive, subtle, intentional": "響應式、細膩、有目的",
    "Delivery": "交付",
    "Static deploys, sharp QA": "靜態部署、嚴謹 QA",
    "Selected Direction": "精選方向",
    "Interfaces that feel engineered and designed.": "兼具工程品質與設計感的介面。",
    "Open Realtime Dashboard project": "開啟 Realtime Dashboard 作品",
    "Realtime Dashboard": "即時儀表板",
    "Analytics command center": "數據分析指揮中心",
    "A SaaS-style performance workspace with filters, charting, metric cards, tables, loading states, and responsive density.": "SaaS 風格的成效工作台，包含篩選器、圖表、指標卡、表格、載入狀態與響應式資訊密度。",
    "Data UI": "資料 UI",
    "Charts": "圖表",
    "Tables": "表格",
    "Open Design System Lab project": "開啟 Design System Lab 作品",
    "Design System Lab": "設計系統實驗室",
    "Component playground": "元件展示場",
    "A polished system lab for tokens, components, theme switching, modal flows, tabs, states, and interface consistency.": "精緻的設計系統實驗室，展示 tokens、元件、主題切換、modal 流程、tabs、狀態與介面一致性。",
    "Tokens": "Tokens",
    "Components": "元件",
    "Theming": "主題",
    "Open AI Workspace project": "開啟 AI Workspace 作品",
    "AI Workspace": "AI 工作區",
    "Modern agent interface": "現代 AI 代理介面",
    "A high-fidelity AI product mock with chat threads, source cards, command palette, side panels, and streaming motion.": "高擬真的 AI 產品介面，包含對話串、來源卡片、命令面板、側邊欄與串流動效。",
    "AI UI": "AI UI",
    "Command K": "Command K",
    "Stack & Focus": "技術與專注領域",
    "Built for modern frontend work.": "為現代前端工作打造。",
    "React": "React",
    "TypeScript": "TypeScript",
    "Vite": "Vite",
    "CSS Architecture": "CSS 架構",
    "Design Systems": "設計系統",
    "Animation": "動畫",
    "Accessibility": "無障礙",
    "Performance": "效能",
    "Let’s build something sharp.": "一起打造俐落的產品。"
  },
  ja: {
    "Primary navigation": "メインナビゲーション",
    "Language": "言語",
    "Tobi Kang home": "Tobi Kang ホーム",
    "Work": "制作実績",
    "Stack": "技術",
    "Contact": "連絡先",
    "Frontend Engineer / Interface Builder": "フロントエンドエンジニア / インターフェースビルダー",
    "Design-grade frontend with production instincts.": "プロダクト感覚を備えたデザイングレードのフロントエンド。",
    "I build polished, fast, and resilient web experiences where interaction details, visual systems, and product constraints all line up.": "インタラクション、ビジュアルシステム、プロダクト要件が自然に噛み合う、洗練された高速で堅牢な Web 体験を作ります。",
    "Contact me": "連絡する",
    "View work": "作品を見る",
    "Tobi Kang profile card": "Tobi Kang プロフィールカード",
    "Tobi Kang GitHub avatar": "Tobi Kang GitHub アバター",
    "Available for frontend collaboration": "フロントエンドの協業相談が可能",
    "Portfolio highlights": "ポートフォリオの特徴",
    "UI Systems": "UI システム",
    "Reusable, clear, scalable": "再利用可能で明快、拡張しやすい",
    "Motion": "モーション",
    "Responsive, subtle, intentional": "レスポンシブで繊細、意図のある動き",
    "Delivery": "デリバリー",
    "Static deploys, sharp QA": "静的デプロイと精度の高い QA",
    "Selected Direction": "選定した方向性",
    "Interfaces that feel engineered and designed.": "設計力とエンジニアリングが伝わるインターフェース。",
    "Open Realtime Dashboard project": "Realtime Dashboard プロジェクトを開く",
    "Realtime Dashboard": "リアルタイムダッシュボード",
    "Analytics command center": "分析コマンドセンター",
    "A SaaS-style performance workspace with filters, charting, metric cards, tables, loading states, and responsive density.": "フィルター、チャート、指標カード、テーブル、ローディング状態、レスポンシブな情報密度を備えた SaaS 型ワークスペース。",
    "Data UI": "データ UI",
    "Charts": "チャート",
    "Tables": "テーブル",
    "Open Design System Lab project": "Design System Lab プロジェクトを開く",
    "Design System Lab": "デザインシステムラボ",
    "Component playground": "コンポーネントプレイグラウンド",
    "A polished system lab for tokens, components, theme switching, modal flows, tabs, states, and interface consistency.": "トークン、コンポーネント、テーマ切替、モーダル、タブ、状態、UI 一貫性を示す洗練されたシステムラボ。",
    "Tokens": "トークン",
    "Components": "コンポーネント",
    "Theming": "テーマ",
    "Open AI Workspace project": "AI Workspace プロジェクトを開く",
    "AI Workspace": "AI ワークスペース",
    "Modern agent interface": "現代的な AI エージェント UI",
    "A high-fidelity AI product mock with chat threads, source cards, command palette, side panels, and streaming motion.": "チャットスレッド、ソースカード、コマンドパレット、サイドパネル、ストリーミング表現を備えた高精度な AI プロダクトモック。",
    "AI UI": "AI UI",
    "Command K": "Command K",
    "Stack & Focus": "技術と重点領域",
    "Built for modern frontend work.": "現代のフロントエンド開発に向けて構築。",
    "React": "React",
    "TypeScript": "TypeScript",
    "Vite": "Vite",
    "CSS Architecture": "CSS 設計",
    "Design Systems": "デザインシステム",
    "Animation": "アニメーション",
    "Accessibility": "アクセシビリティ",
    "Performance": "パフォーマンス",
    "Let’s build something sharp.": "切れ味のあるプロダクトを作りましょう。"
  }
};

const baseTextNodes = new WeakMap();
const translatableAttributes = ["aria-label", "title", "placeholder", "content"];

function normalizeText(value) {
  return value.replace(/\s+/g, " ").trim();
}

function getStoredLanguage() {
  try {
    return localStorage.getItem(languageKey) || "en";
  } catch {
    return "en";
  }
}

function setStoredLanguage(language) {
  try {
    localStorage.setItem(languageKey, language);
  } catch {
    return;
  }
}

function translateValue(value, language = getStoredLanguage()) {
  const key = normalizeText(value);
  if (!key || language === "en") return key;
  return translations[language]?.[key] || key;
}

function translatePage(language = getStoredLanguage()) {
  document.documentElement.lang = language === "zh" ? "zh-Hant" : language;
  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("active", button.dataset.lang === language);
  });

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    if (!parent || parent.closest(".language-switcher") || ["SCRIPT", "STYLE"].includes(parent.tagName)) {
      continue;
    }
    const base = baseTextNodes.get(node) || normalizeText(node.nodeValue);
    if (!base) continue;
    baseTextNodes.set(node, base);
    node.nodeValue = translateValue(base, language);
  }

  document.querySelectorAll("*").forEach((element) => {
    translatableAttributes.forEach((attribute) => {
      if (!element.hasAttribute(attribute)) return;
      const baseAttribute = `data-base-${attribute}`;
      const base = element.getAttribute(baseAttribute) || element.getAttribute(attribute);
      element.setAttribute(baseAttribute, base);
      element.setAttribute(attribute, translateValue(base, language));
    });
  });
}

let width = 0;
let height = 0;
let pointerX = 0.5;
let pointerY = 0.5;

const particles = Array.from({ length: 64 }, (_, index) => ({
  x: Math.random(),
  y: Math.random(),
  radius: 34 + Math.random() * 94,
  speed: 0.00018 + Math.random() * 0.00034,
  hue: index % 3,
  phase: Math.random() * Math.PI * 2,
}));

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * dpr);
  canvas.height = Math.floor(height * dpr);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function colorFor(particle, alpha) {
  if (particle.hue === 0) return `rgba(73, 231, 214, ${alpha})`;
  if (particle.hue === 1) return `rgba(255, 122, 102, ${alpha})`;
  return `rgba(255, 209, 102, ${alpha})`;
}

function draw(time = 0) {
  ctx.clearRect(0, 0, width, height);

  for (const particle of particles) {
    const drift = time * particle.speed + particle.phase;
    const mousePullX = (pointerX - 0.5) * 80;
    const mousePullY = (pointerY - 0.5) * 60;
    const x = particle.x * width + Math.sin(drift) * 72 + mousePullX;
    const y = particle.y * height + Math.cos(drift * 1.25) * 54 + mousePullY;
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, particle.radius);

    gradient.addColorStop(0, colorFor(particle, 0.13));
    gradient.addColorStop(0.5, colorFor(particle, 0.05));
    gradient.addColorStop(1, "rgba(7, 16, 24, 0)");

    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, particle.radius, 0, Math.PI * 2);
    ctx.fill();
  }

  if (!prefersReducedMotion) {
    requestAnimationFrame(draw);
  }
}

function updateTilt(event) {
  const card = event.currentTarget;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;

  card.style.transform = `rotateX(${y * -9}deg) rotateY(${x * 11}deg) translateY(-4px)`;
}

function resetTilt(event) {
  event.currentTarget.style.transform = "";
}

window.addEventListener("resize", resize);
window.addEventListener("pointermove", (event) => {
  pointerX = event.clientX / Math.max(width, 1);
  pointerY = event.clientY / Math.max(height, 1);
});

document.querySelectorAll(".tilt-card").forEach((card) => {
  card.addEventListener("pointermove", updateTilt);
  card.addEventListener("pointerleave", resetTilt);
});

document.querySelectorAll("[data-lang]").forEach((button) => {
  button.addEventListener("click", () => {
    setStoredLanguage(button.dataset.lang);
    translatePage(button.dataset.lang);
  });
});

translatePage();
resize();
draw();
