/* =========================================================
   文章資料：新增或修改文章，只需要改這個陣列。
   - title    標題
   - category 分類（請用下方 CATEGORIES 裡的其中一個）
   - summary  摘要
   - takeaway 這篇你可以帶走的重點
   - slug     文章檔名（不含 .html），檔案放在 articles/ 資料夾
   - date     日期，格式 YYYY-MM-DD
   - image    （選填）卡片圖片路徑，例如 "assets/images/articles/name-your-emotion.jpg"
   陣列順序 = 網站上的顯示順序（最上面那篇顯示在最前面）。
   首頁「最新文章」會顯示 FEATURED 指定的那幾篇。
   ========================================================= */
const ARTICLES = [
  {
    title: "情緒不是敵人：先試著說出「我現在有點……」",
    category: "情緒與壓力",
    summary: "情緒來的時候，我們常常急著擺脫它。這篇談談為什麼先「說出來」，會讓心裡鬆一點。",
    takeaway: "給情緒一個名字，是理解它的第一步。",
    slug: "name-your-emotion",
    date: "2026-12-01"
  },
  {
    title: "累了卻放鬆不下來？給自己一個小小的收尾儀式",
    category: "情緒與壓力",
    summary: "一天結束了，身體很累，腦袋還在轉。這篇分享幾個溫和的小練習，幫自己從「忙」切換到「歇」。",
    takeaway: "休息可以很小，不需要很完美。",
    slug: "end-of-day-ritual",
    date: "2026-12-08"
  },
  {
    title: "為什麼我總是習慣說「沒關係」？",
    category: "自我覺察",
    summary: "「沒關係」有時是體貼，有時也是在把自己放到最後。談談怎麼分辨，以及怎麼練習說出真正的需要。",
    takeaway: "你可以照顧別人，也同時被自己照顧。",
    slug: "always-saying-its-okay",
    date: "2026-12-15"
  },
  {
    title: "看電影時突然哭了，也許是你在回應自己的故事",
    category: "電影與戲劇中的心理",
    summary: "有時候一個鏡頭、一句台詞，會莫名擊中我們。這篇談談為什麼故事能讓我們碰到自己的感受。",
    takeaway: "被觸動不是脆弱，而是一種線索。",
    slug: "crying-at-movies",
    date: "2026-12-22"
  },
  {
    title: "想靠近，又怕受傷：談親密關係裡的距離感",
    category: "人際關係",
    summary: "有些人在關係裡忽近忽遠，並不是不在乎。這篇從日常場景出發，理解我們為什麼會這樣保護自己。",
    takeaway: "距離感有它的來歷，理解它之後才有選擇。",
    slug: "distance-in-intimacy",
    date: "2026-12-29"
  },
  {
    title: "對方只想被聽見，我卻忍不住給建議",
    category: "人際關係",
    summary: "很多人想幫忙，卻發現對方反而更沉默。談談「陪伴」和「解決」的差別。",
    takeaway: "有時候，專心聽，就是最大的幫忙。",
    slug: "listening-not-fixing",
    date: "2027-01-05"
  },
  {
    title: "諮商是什麼？走進諮商室之前，你可以先知道的事",
    category: "心理教育",
    summary: "對諮商不熟悉是很正常的。這篇用簡單的方式說明諮商大致怎麼進行，以及你可以怎麼準備自己的心情。",
    takeaway: "諮商不是被評斷，而是一起慢慢看。",
    slug: "what-is-counseling",
    date: "2027-01-12"
  },
  {
    title: "一定要「很嚴重」才能找人談嗎？",
    category: "心理教育",
    summary: "很多人會對自己說「我還好，別人更慘」。談談為什麼不必等到撐不住，才允許自己被陪伴。",
    takeaway: "你的感受值得被認真看待，不需要先證明自己夠痛。",
    slug: "not-serious-enough",
    date: "2027-01-19"
  },
  {
    title: "換個位置站站看：角色扮演帶給我們的啟發",
    category: "電影與戲劇中的心理",
    summary: "戲劇裡「換成另一個角色」的練習，讓我們有機會從不同角度看同一件事。這篇用生活中的例子說明這個想法。",
    takeaway: "換個位置，常常會看見原本看不到的細節。",
    slug: "role-reversal",
    date: "2027-01-26"
  },
  {
    title: "河邊走一走：生活裡的小小安頓",
    category: "生活與陪伴",
    summary: "不一定要做什麼特別的事，騎車、散步、聽水流的聲音，都可能讓心慢慢落地。分享我自己的日常，也邀請你找找自己的方式。",
    takeaway: "安頓自己，可以從很日常的地方開始。",
    slug: "riverside-walk",
    date: "2027-02-02"
  }
];

/* 首頁精選：填 slug，依序顯示 */
const FEATURED = ["name-your-emotion", "crying-at-movies", "what-is-counseling"];

/* 文章列表每頁顯示幾篇 */
const PAGE_SIZE = 6;

/* 分類與對應小圖示（圖示為簡單線條 SVG） */
const CATEGORIES = ["情緒與壓力", "自我覺察", "人際關係", "心理教育", "電影與戲劇中的心理", "生活與陪伴"];

const ICONS = {
  "情緒與壓力": '<path d="M7 17a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17.3 8 3.8 3.8 0 0 1 17 17H7z"/>',
  "自我覺察": '<circle cx="12" cy="12" r="8"/><path d="M12 8a4 4 0 0 1 0 8"/>',
  "人際關係": '<circle cx="9" cy="12" r="5"/><circle cx="15" cy="12" r="5"/>',
  "心理教育": '<path d="M4 6.5C6.5 5 9.5 5 12 7c2.5-2 5.5-2 8-.5V18c-2.5-1.5-5.5-1.5-8 .5-2.5-2-5.5-2-8-.5z"/><path d="M12 7v11.5"/>',
  "電影與戲劇中的心理": '<rect x="3.5" y="6" width="17" height="12" rx="2"/><path d="M3.5 10h17M8 6l-1.5 4M13 6l-1.5 4M18 6l-1.5 4"/>',
  "生活與陪伴": '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14z"/><path d="M5 19 13 11"/>'
};

/* ========================================================= */

document.documentElement.classList.add("js");

const ROOT = document.body.dataset.root || "./";

function iconSvg(category) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    (ICONS[category] || ICONS["生活與陪伴"]) + "</svg>";
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function formatDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${y} 年 ${m} 月 ${d} 日`;
}

function isSage(category) { return category === "生活與陪伴"; }

function tagHtml(category) {
  return `<span class="tag${isSage(category) ? " is-sage" : ""}">${escapeHtml(category)}</span>`;
}

function cardHtml(a, headingLevel = 3) {
  const media = a.image
    ? `<img src="${ROOT}${escapeHtml(a.image)}" alt="" loading="lazy">`
    : iconSvg(a.category);
  return `
    <li>
      <article class="article-card">
        <div class="card-media${isSage(a.category) ? " is-sage" : ""}">${media}</div>
        <div class="card-body">
          ${tagHtml(a.category)}
          <h${headingLevel}><a href="${ROOT}articles/${a.slug}.html">${escapeHtml(a.title)}</a></h${headingLevel}>
          <p class="card-summary">${escapeHtml(a.summary)}</p>
          <span class="card-more" aria-hidden="true">閱讀更多</span>
        </div>
      </article>
    </li>`;
}

/* ---------- 手機選單 ---------- */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-menu");
  if (!toggle || !menu) return;

  const close = (focusToggle) => {
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    if (focusToggle) toggle.focus();
  };
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    if (open) { close(false); return; }
    menu.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    const first = menu.querySelector("a");
    if (first) first.focus();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) close(true);
  });
  menu.addEventListener("click", (e) => {
    if (e.target.closest("a")) close(false);
  });
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("is-open") && !e.target.closest(".nav")) close(false);
  });
}

/* ---------- 首頁精選 ---------- */
function initFeatured() {
  const list = document.getElementById("featured-list");
  if (!list) return;
  list.innerHTML = FEATURED
    .map(slug => ARTICLES.find(a => a.slug === slug))
    .filter(Boolean)
    .map(a => cardHtml(a))
    .join("");
}

/* ---------- 文章列表：搜尋、分類、分頁 ---------- */
function initArticleList() {
  const list = document.getElementById("article-list");
  if (!list) return;

  const search = document.getElementById("article-search");
  const filters = document.getElementById("category-filters");
  const status = document.getElementById("result-status");
  const empty = document.getElementById("empty-state");
  const pager = document.getElementById("pagination");
  const prev = document.getElementById("page-prev");
  const next = document.getElementById("page-next");
  const info = document.getElementById("page-info");

  let category = "all";
  let page = 1;

  filters.innerHTML = [["all", "所有文章"], ...CATEGORIES.map(c => [c, c])]
    .map(([value, label]) =>
      `<li><button type="button" class="filter-btn" data-category="${escapeHtml(value)}" aria-pressed="${value === category}">${escapeHtml(label)}</button></li>`)
    .join("");

  function render(moveFocus) {
    const q = search.value.trim().toLowerCase();
    const matched = ARTICLES.filter(a =>
      (category === "all" || a.category === category) &&
      (!q || a.title.toLowerCase().includes(q) || a.summary.toLowerCase().includes(q))
    );
    const totalPages = Math.max(1, Math.ceil(matched.length / PAGE_SIZE));
    page = Math.min(page, totalPages);
    const shown = matched.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    list.innerHTML = shown.map(a => cardHtml(a, 2)).join("");
    empty.hidden = matched.length > 0;
    status.textContent = matched.length ? `共 ${matched.length} 篇文章` : "";
    pager.hidden = totalPages <= 1;
    prev.disabled = page <= 1;
    next.disabled = page >= totalPages;
    info.textContent = `第 ${page} 頁，共 ${totalPages} 頁`;
    if (moveFocus) {
      document.getElementById("list-top").focus();
    }
  }

  search.addEventListener("input", () => { page = 1; render(false); });
  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    category = btn.dataset.category;
    page = 1;
    filters.querySelectorAll(".filter-btn").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
    render(false);
  });
  prev.addEventListener("click", () => { page -= 1; render(true); });
  next.addEventListener("click", () => { page += 1; render(true); });

  render(false);
}

/* ---------- 文章頁：延伸閱讀、上一篇/下一篇 ---------- */
function initArticlePage() {
  const slug = document.body.dataset.slug;
  if (!slug) return;
  const index = ARTICLES.findIndex(a => a.slug === slug);
  if (index < 0) return;
  const current = ARTICLES[index];

  const related = document.getElementById("related-list");
  if (related) {
    let picks = ARTICLES.filter(a => a.category === current.category && a.slug !== slug);
    if (picks.length < 2) {
      picks = picks.concat(ARTICLES.filter(a => a.slug !== slug && !picks.includes(a)));
    }
    related.innerHTML = picks.slice(0, 2).map(a => cardHtml(a)).join("");
  }

  const nav = document.getElementById("article-nav");
  if (nav) {
    const prevA = ARTICLES[index - 1];
    const nextA = ARTICLES[index + 1];
    nav.innerHTML =
      (prevA ? `<a class="prev" href="${prevA.slug}.html"><small>← 上一篇</small>${escapeHtml(prevA.title)}</a>` : "") +
      (nextA ? `<a class="next" href="${nextA.slug}.html"><small>下一篇 →</small>${escapeHtml(nextA.title)}</a>` : "");
    nav.hidden = !prevA && !nextA;
  }
}

/* ---------- 輕微淡入 ---------- */
function initFadeIn() {
  const items = document.querySelectorAll(".fade-in");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -40px 0px" });
  items.forEach(el => io.observe(el));
}

initNav();
initFeatured();
initArticleList();
initArticlePage();
initFadeIn();
