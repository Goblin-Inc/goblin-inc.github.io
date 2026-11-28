/* Goblin-Inc Portfolio Runtime: Theme, RU/EN i18n, Live GitHub API Sync & Flagship Renderer */

const SITE_CONFIG = {
  username: "Goblin-Inc",
  github: "https://github.com/Goblin-Inc",
  tgDirect: "https://t.me/FxtTUNE",
  tgHandle: "@FxtTUNE",
  email: "onosov.ferg@gmail.com",
  cacheKey: "goblin_inc_repos_v4",
  cacheTtlMs: 30 * 60 * 1000, // 30 minutes
  hiddenRepos: new Set(["Goblin-Inc", "goblin-inc.github.io"]),
  flagships: [
    "NoI-Null",
    "SecDeck",
    "SubGuard",
    "Project-Atlas",
    "PromptForge",
    "screen-overlay-translator",
  ],
  screenshots: {
    "NoI-Null": "assets/screenshots/noi_null_preview.png",
    "SecDeck": "assets/screenshots/secdeck_preview.png",
    "Project-Atlas": "assets/screenshots/project_atlas_preview.jpg",
    "SubGuard": "assets/screenshots/subguard_preview.jpg",
    "PromptForge": "assets/screenshots/promptforge_preview.png",
    "Gob-Inc-shell": "assets/screenshots/gob_inc_shell_preview.png",
    "screen-overlay-translator": "assets/screenshots/sot_preview.png",
    "FaSI": "assets/screenshots/fasi_preview.png",
    "SlateBrow": "assets/screenshots/slatebrow_preview.png",
    "Aski-Online": "assets/screenshots/aski_online_preview.png",
    "infinite-canvas": "assets/screenshots/infinite_canvas_preview.png",
    "RtCoD_races": "assets/screenshots/rtcod_races_preview.png",
    "RtCoD_Donate": "assets/screenshots/rtcod_donate_preview.png",
  },
  // Curated bilingual subtitles for the 6 flagships (fallback + richer RU copy)
  curatedCopy: {
    "NoI-Null": {
      domain: "E2EE / APPSEC",
      ru: "Анонимный zero-knowledge E2EE-мессенджер на Go & Wails v2 (Linux и Windows): Argon2id vault, криптоправа root, встроенный RAM-only авто-relay + LAN хост, E2EE-файлы (SHA-256), TTL и живой X-Ray инспектор.",
      en: "Zero-knowledge E2EE anonymous messenger in Go & Wails v2 (Linux & Windows): Argon2id vault, cryptographic root capabilities, built-in RAM-only auto-relay + LAN host, E2EE files (SHA-256), TTL burn & live X-Ray inspector.",
    },
    "SecDeck": {
      domain: "APPSEC / HUB",
      ru: "100% локальный десктопный комбайн по ИБ и AppSec (Linux & Windows): NetRadar, OWASP CodeAudit, AI Log Sanitizer, HostAudit, WebProbe, CryptoDeck и плагины с SHA-256 карантином.",
      en: "Zero-cloud native Cybersecurity & AppSec desktop hub (Linux & Windows): NetRadar, OWASP CodeAudit, AI Log Sanitizer, HostAudit, WebProbe, CryptoDeck & SHA-256 quarantined plugins.",
    },
    "Project-Atlas": {
      domain: "WEB / CANVAS",
      ru: "Интерактивная 60 FPS карта зависимостей любого локального проекта или GitHub-репозитория: 4 линзы (Blast Radius, Здоровье, Маршрут), Ctrl+K телепорт и экспорт SVG.",
      en: "Interactive 60 FPS dependency constellation for any local folder or GitHub repo: 4 lenses (Blast Radius, Health, Route), Ctrl+K teleport & pure vector SVG export.",
    },
    "SubGuard": {
      domain: "PRIVACY / PWA",
      ru: "Приватный zero-upload детектор скрытых подписок и утечек денег (CSV / PDF / Ctrl+V) полностью в браузере: радар подорожаний, симулятор отмены и .ics-напоминания.",
      en: "100% client-side, zero-upload subscription & money leak detector (CSV / PDF / Ctrl+V): price-hike radar, cancellation simulator & .ics reminders.",
    },
    "PromptForge": {
      domain: "AI / DEVTOOLS",
      ru: "Студия системных промптов и авто-деплоер скиллов в 1 клик для Ollama, Claude Code, Antigravity, Codex и Cursor с линтером и тестами.",
      en: "System prompt studio & one-click skill auto-deployer for Ollama, Claude Code, Antigravity, Codex & Cursor with linter and test suite.",
    },
    "Gob-Inc-shell": {
      domain: "C++17 / GPU",
      ru: "Собственный графический эмулятор терминала на C++17, OpenGL 3, Dear ImGui и POSIX PTY (v2.0) с нативной поддержкой Wayland и X11.",
      en: "Custom GPU-accelerated terminal emulator built with C++17, OpenGL 3, Dear ImGui and POSIX PTY (v2.0) with native Wayland & X11 support.",
    },
    "screen-overlay-translator": {
      domain: "RUST / OCR",
      ru: "Кроссплатформенный экранный OCR + AI-переводчик поверх игр, манги и приложений (Windows 10/11 & Linux, v2.0) на Rust, Tauri v2 и Tesseract.",
      en: "Cross-platform live screen OCR & AI translation overlay for games, manga and desktop apps (Windows 10/11 & Linux, v2.0) built with Rust, Tauri v2 & Tesseract.",
    },
  },
  // Offline/rate-limit fallback so the page is NEVER empty
  fallbackRepos: [
    { name: "NoI-Null", description: "No I. Null. — Zero-Knowledge E2EE Messenger in Go & Wails with cryptographic root capabilities, compartmentalized storage, and live X-Ray wire inspector", language: "Go", stargazers_count: 0, html_url: "https://github.com/Goblin-Inc/NoI-Null", homepage: "", topics: ["golang", "e2ee", "appsec", "wails"], license: { spdx_id: "MIT" }, created_at: "2026-11-28T17:53:00Z", pushed_at: "2026-11-28T18:07:50Z" },
    { name: "SecDeck", description: "Zero-cloud native Cybersecurity & AppSec desktop hub (Linux & Windows)", language: "Python", stargazers_count: 0, html_url: "https://github.com/Goblin-Inc/SecDeck", homepage: "", topics: ["appsec", "cybersecurity", "fastapi", "python"], license: { spdx_id: "MIT" }, created_at: "2026-11-27T08:52:07Z", pushed_at: "2026-11-27T09:26:07Z" },
    { name: "SubGuard", description: "100% client-side, zero-upload subscription & money leak detector (CSV / PDF / Ctrl+V)", language: "JavaScript", stargazers_count: 0, html_url: "https://github.com/Goblin-Inc/SubGuard", homepage: "https://goblin-inc.github.io/SubGuard/", topics: ["privacy", "pwa", "zero-upload"], license: { spdx_id: "MIT" }, created_at: "2026-11-24T18:39:55Z", pushed_at: "2026-11-24T18:51:51Z" },
    { name: "Project-Atlas", description: "Explore any codebase as a living interactive 60 FPS constellation universe", language: "JavaScript", stargazers_count: 0, html_url: "https://github.com/Goblin-Inc/Project-Atlas", homepage: "https://goblin-inc.github.io/Project-Atlas/", topics: ["architecture", "canvas", "static-analysis"], license: { spdx_id: "MIT" }, created_at: "2026-11-24T11:45:04Z", pushed_at: "2026-11-24T11:53:09Z" },
    { name: "PromptForge", description: "System Prompt Studio & One-Click Auto-Deployer for Ollama, Claude Code, Antigravity, Codex, and Cursor", language: "Python", stargazers_count: 1, html_url: "https://github.com/Goblin-Inc/PromptForge", homepage: "", topics: ["ai", "developer-tools", "python"], license: { spdx_id: "MIT" }, created_at: "2026-11-16T15:50:55Z", pushed_at: "2026-11-24T19:54:20Z" },
    { name: "screen-overlay-translator", description: "Cross-platform screen OCR & AI overlay translator (Windows 10/11 & Linux, v2.0) built with Rust, Tauri v2 and Tesseract", language: "Rust", stargazers_count: 0, html_url: "https://github.com/Goblin-Inc/screen-overlay-translator", homepage: "", topics: ["rust", "tauri", "ocr"], license: { spdx_id: "MIT" }, created_at: "2026-11-13T16:54:01Z", pushed_at: "2026-11-27T10:15:14Z" },
    { name: "Gob-Inc-shell", description: "GPU-accelerated terminal emulator in C++17, OpenGL 3, Dear ImGui & POSIX PTY", language: "C++", stargazers_count: 0, html_url: "https://github.com/Goblin-Inc/Gob-Inc-shell", homepage: "", topics: ["cpp17", "opengl", "terminal-emulator"], license: { spdx_id: "MIT" }, created_at: "2026-11-13T09:04:17Z", pushed_at: "2026-11-24T19:56:25Z" },
  ],
};

function getLang() {
  return localStorage.getItem("goblin_lang") || "ru";
}

function setLang(lang) {
  localStorage.setItem("goblin_lang", lang);
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-ru][data-en]").forEach((el) => {
    el.textContent = lang === "en" ? el.dataset.en : el.dataset.ru;
  });
  document.querySelectorAll("[data-placeholder-ru][data-placeholder-en]").forEach((el) => {
    el.placeholder = lang === "en" ? el.dataset.placeholderEn : el.dataset.placeholderRu;
  });
  const btn = document.getElementById("langToggle");
  if (btn) btn.textContent = lang === "en" ? "RU" : "EN";
  window.dispatchEvent(new CustomEvent("goblin:langchange", { detail: { lang } }));
}

function getTheme() {
  return localStorage.getItem("goblin_theme") || "dark";
}

function setTheme(theme) {
  localStorage.setItem("goblin_theme", theme);
  document.documentElement.setAttribute("data-theme", theme);
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = theme === "dark" ? "LIGHT" : "DARK";
}

function bindLinksAndCopy() {
  document.querySelectorAll("[data-link]").forEach((a) => {
    const key = a.dataset.link;
    if (key === "email") a.href = `mailto:${SITE_CONFIG.email}`;
    else if (SITE_CONFIG[key]) a.href = SITE_CONFIG[key];
  });

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const val = SITE_CONFIG[btn.dataset.copy];
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        const lang = getLang();
        const orig = btn.textContent;
        btn.textContent = lang === "en" ? "Copied" : "Скопировано";
        setTimeout(() => { btn.textContent = orig; }, 1400);
      } catch (_) {}
    });
  });
}

function sortReposByCreatedDesc(list) {
  return [...list].sort((a, b) => {
    const da = a.created_at || a.pushed_at || "";
    const db = b.created_at || b.pushed_at || "";
    return db.localeCompare(da);
  });
}

async function fetchGitHubRepos(forceRefresh = false) {
  if (!forceRefresh) {
    try {
      const cached = JSON.parse(localStorage.getItem(SITE_CONFIG.cacheKey) || "null");
      if (cached && Array.isArray(cached.repos) && (Date.now() - cached.ts) < SITE_CONFIG.cacheTtlMs) {
        return { repos: sortReposByCreatedDesc(cached.repos), fromCache: true };
      }
    } catch (_) {}
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${SITE_CONFIG.username}/repos?per_page=100&sort=created&direction=desc`,
      { headers: { Accept: "application/vnd.github+json" } }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const raw = await res.json();
    const cleaned = sortReposByCreatedDesc(
      raw
        .filter((r) => !r.fork && !SITE_CONFIG.hiddenRepos.has(r.name))
        .map((r) => ({
          name: r.name,
          description: r.description || "",
          language: r.language || "Other",
          stargazers_count: r.stargazers_count || 0,
          html_url: r.html_url,
          homepage: (r.homepage || "").trim(),
          topics: Array.isArray(r.topics) ? r.topics : [],
          license: r.license ? { spdx_id: r.license.spdx_id } : null,
          created_at: r.created_at || "",
          pushed_at: r.pushed_at || "",
        }))
    );
    localStorage.setItem(SITE_CONFIG.cacheKey, JSON.stringify({ ts: Date.now(), repos: cleaned }));
    return { repos: cleaned, fromCache: false };
  } catch (_) {
    try {
      const snap = await fetch("assets/data/repos.json", { cache: "no-cache" });
      if (snap.ok) {
        const list = await snap.json();
        if (Array.isArray(list) && list.length) {
          return { repos: sortReposByCreatedDesc(list), fallback: true };
        }
      }
    } catch (_) {}
    return { repos: sortReposByCreatedDesc(SITE_CONFIG.fallbackRepos), fallback: true };
  }
}

function escapeHtml(s) {
  return String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDate(iso) {
  if (!iso) return "—";
  return iso.slice(0, 10);
}

function renderFlagshipCard(repo, lang) {
  const curated = SITE_CONFIG.curatedCopy[repo.name];
  const domain = curated ? curated.domain : (repo.language || "CODE").toUpperCase();
  const desc = curated ? (lang === "en" ? curated.en : curated.ru) : (repo.description || "—");
  const shot = SITE_CONFIG.screenshots[repo.name];
  const hasDemo = repo.homepage && repo.homepage.startsWith("http");
  const tags = (repo.topics || []).slice(0, 4);

  const thumb = shot
    ? `<img src="${escapeHtml(shot)}" alt="${escapeHtml(repo.name)} preview" loading="lazy" />`
    : `<div class="work-thumb-placeholder"><span>${escapeHtml(domain)}</span><strong>${escapeHtml(repo.name)}</strong><span>${escapeHtml(repo.language || "Systems")}</span></div>`;

  const demoLink = hasDemo
    ? `<a class="link-inline" href="${escapeHtml(repo.homepage)}" target="_blank" rel="noopener">${lang === "en" ? "Live Demo" : "Демо"} ↗</a>`
    : `<span class="repo-meta">${escapeHtml(formatDate(repo.pushed_at))}</span>`;

  return `
    <article class="work-card">
      <div class="work-thumb">${thumb}</div>
      <div class="work-body">
        <div class="work-top">
          <span>${escapeHtml(domain)}</span>
          <span class="work-lang">${escapeHtml(repo.language || "—")}</span>
        </div>
        <h3><a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener">${escapeHtml(repo.name)}</a></h3>
        <p class="work-desc">${escapeHtml(desc)}</p>
        <div class="tag-row">${tags.map((t) => `<span class="chip">${escapeHtml(t)}</span>`).join("")}</div>
        <div class="work-links">
          ${demoLink}
          <a class="link-inline" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener">GitHub ↗</a>
        </div>
      </div>
    </article>
  `;
}

function renderFlagshipsInto(container, repos, limit = 6) {
  if (!container) return;
  const lang = getLang();
  const byName = new Map(repos.map((r) => [r.name, r]));
  const picked = [];
  for (const name of SITE_CONFIG.flagships) {
    if (byName.has(name)) picked.push(byName.get(name));
  }
  if (picked.length < limit) {
    for (const r of repos) {
      if (!picked.includes(r) && picked.length < limit) picked.push(r);
    }
  }
  container.innerHTML = picked.slice(0, limit).map((r) => renderFlagshipCard(r, lang)).join("");
}

function initSite() {
  setTheme(getTheme());
  setLang(getLang());
  bindLinksAndCopy();

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      setTheme(getTheme() === "dark" ? "light" : "dark");
    });
  }
  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      setLang(getLang() === "ru" ? "en" : "ru");
    });
  }
}

document.addEventListener("DOMContentLoaded", initSite);
window.GoblinSite = { SITE_CONFIG, fetchGitHubRepos, renderFlagshipsInto, getLang, escapeHtml, formatDate };
