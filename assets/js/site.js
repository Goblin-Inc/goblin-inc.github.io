// =====================================================================
// Centralized Real Contacts
// =====================================================================
const SITE_LINKS = {
  github: "https://github.com/Goblin-Inc",
  tgDirect: "https://t.me/FxtTUNE",
  tgHandle: "@FxtTUNE",
  email: "onosov.ferg@gmail.com",
};

// =====================================================================
// Complete Catalog of All Projects (Flagships with screenshots + All Repos)
// =====================================================================
const PROJECTS = [
  // --- FLAGSHIPS WITH SCREENSHOTS ---
  {
    name: "Project Atlas",
    icon: "✦",
    category: "ai",
    featured: true,
    image: "assets/screenshots/project_atlas_preview.jpg",
    repo: "https://github.com/Goblin-Inc/Project-Atlas",
    demo: "https://goblin-inc.github.io/Project-Atlas/",
    stack: ["JavaScript", "HTML5 Canvas", "Python CLI", "SVG Export"],
    tagClass: "violet",
    ru: "Интерактивная 60 FPS вселенная для исследования любого локального проекта или GitHub-репозитория: созвездия папок, золотые лучи зависимостей, 4 линзы (Blast Radius, Здоровье, Маршрут), Ctrl+K телепорт и EN/RU интерфейс.",
    en: "Interactive 60 FPS constellation universe for exploring any local folder or GitHub repository: progressive folder expansion, golden dependency rays, 4 lenses (Blast Radius, Health, Route), Ctrl+K teleport & EN/RU UI.",
  },
  {
    name: "PromptForge",
    icon: "🛠️",
    category: "ai",
    featured: true,
    image: "assets/screenshots/promptforge_preview.png",
    repo: "https://github.com/Goblin-Inc/PromptForge",
    stack: ["Python", "PySide6", "Ollama", "Tests"],
    tagClass: "amber",
    ru: "Студия системных промптов и авто-деплоер в 1 клик для Ollama, Claude Code, Antigravity, Codex и Cursor. Линтер токенов, A/B-песочница со стримингом и stdlib-only ядро с тестами.",
    en: "System Prompt Studio & 1-click deployer for Ollama, Claude Code, Antigravity, Codex & Cursor. Token linter, streaming A/B sandbox, and tested stdlib-only core.",
  },
  {
    name: "Gob-Inc-shell",
    icon: "🖥️",
    category: "systems",
    featured: true,
    image: "assets/screenshots/gob_inc_shell_preview.png",
    repo: "https://github.com/Goblin-Inc/Gob-Inc-shell",
    stack: ["C++17", "OpenGL 3", "Dear ImGui", "POSIX PTY", "Wayland"],
    tagClass: "teal",
    ru: "GPU-ускоренный эмулятор терминала на C++17: Cell Grid, парсер VT100/Xterm-256color/TrueColor, Alternate Screen для nano/vim/htop/mc, нативный Wayland+X11 и .deb-релиз.",
    en: "GPU-accelerated C++17 Linux terminal emulator: Cell Grid, VT100/Xterm-256color/TrueColor parser, Alternate Screen for nano/vim/htop/mc, native Wayland+X11 & .deb release.",
  },
  {
    name: "Screen Overlay Translator",
    icon: "🌐",
    category: "systems",
    featured: true,
    image: "assets/screenshots/sot_preview.png",
    repo: "https://github.com/Goblin-Inc/screen-overlay-translator",
    stack: ["Rust", "Tauri v2", "Tesseract OCR", "Hyprland"],
    tagClass: "teal",
    ru: "Сверхбыстрый экранный OCR-переводчик поверх игр, манги и приложений (~13 МБ бинарник). 200% Lanczos3 препроцессинг, 4-каскадный переводчик и поддержка Wayland/X11.",
    en: "Ultra-fast screen OCR translator rendered over games, manga & apps (~13 MB Rust binary). 200% Lanczos3 preprocessing, 4-stage cascade, and Wayland/X11 support.",
  },
  {
    name: "FaSI — Fast Search Images",
    icon: "⚡",
    category: "desktop",
    featured: true,
    image: "assets/screenshots/fasi_preview.png",
    repo: "https://github.com/Goblin-Inc/FaSI",
    stack: ["Python", "PyQt6", "C++17", "ctypes"],
    tagClass: "amber",
    ru: "Молниеносный десктопный оверлей по Alt+Space (< 10 мс через SIGUSR1) с нативным C++17 ядром libfasi_core.so, многопоточным QThreadPool и 3 поисковиками.",
    en: "Instant Alt+Space desktop image overlay (< 10 ms via SIGUSR1) powered by a native C++17 core (libfasi_core.so), QThreadPool previews, and 3 search engines.",
  },
  {
    name: "SlateBrow",
    icon: "🌑",
    category: "desktop",
    featured: true,
    image: "assets/screenshots/slatebrow_preview.png",
    repo: "https://github.com/Goblin-Inc/SlateBrow",
    stack: ["Python", "PySide6", "QtWebEngine", "H.264/VA-API"],
    tagClass: "amber",
    ru: "Минималистичный тёмный браузер на системном QtWebEngine с аппаратным декодированием H.264/AAC для YouTube Live и Twitch, Cinema Mode (F11) и персистентными сессиями.",
    en: "Minimalist Dark Slate browser using system QtWebEngine with hardware H.264/AAC decoding for live streams, Cinema Mode (F11), and persistent tab sessions.",
  },
  {
    name: "Aski-Online",
    icon: "💬",
    category: "ai",
    featured: true,
    image: "assets/screenshots/aski_online_preview.png",
    repo: "https://github.com/Goblin-Inc/Aski-Online",
    stack: ["Python", "PyQt6", "SQLite", "LLM"],
    tagClass: "rose",
    ru: "Ностальгический AI-мессенджер в эстетике ICQ 2003a / WinXP / Dark Slate с конструктором AI-персонажей, QThread-воркером и памятью диалогов в SQLite.",
    en: "Nostalgic early-2000s ICQ/WinXP AI messenger featuring a custom persona builder, async QThread worker, and persistent SQLite conversation memory.",
  },
  {
    name: "RtCoD Races",
    icon: "⚔️",
    category: "minecraft",
    featured: true,
    image: "assets/screenshots/rtcod_races_preview.png",
    repo: "https://github.com/Goblin-Inc/RtCoD_races",
    stack: ["Java 17", "Minecraft Forge 1.20.1", "Gradle"],
    tagClass: "amber",
    ru: "Глобальный RPG-мод на 20+ рас с реальным 3D-масштабированием модели и хитбоксов, пассивками, активными способностями [R] и интеграцией Iron's Spells.",
    en: "Full RPG mod adding 20+ playable races with true 3D model & hitbox scaling, passive auras, active [R] combat abilities, and Iron's Spells integration.",
  },
  {
    name: "RtCoD Donate",
    icon: "💎",
    category: "minecraft",
    featured: true,
    image: "assets/screenshots/rtcod_donate_preview.png",
    repo: "https://github.com/Goblin-Inc/RtCoD_Donate",
    stack: ["Java 17", "Server-Side Forge", "RCON"],
    tagClass: "amber",
    ru: "100% серверный мод (без установки на клиент): защищённое донат-меню LockedChestMenu, /kits с кулдаунами, анимированная рулетка кейсов и RCON-команды.",
    en: "100% server-side only Forge mod: tamper-proof LockedChestMenu donate GUI, /kits with cooldowns, animated case roulette, and RCON webstore commands.",
  },
  {
    name: "Infinite Canvas (DBS)",
    icon: "🎨",
    category: "desktop",
    featured: false,
    image: "assets/screenshots/infinite_canvas_preview.png",
    repo: "https://github.com/Goblin-Inc/infinite-canvas",
    stack: ["Python", "PyQt6", "JSON"],
    tagClass: "teal",
    ru: "Бесконечный интерактивный холст (Whiteboard) в стиле Obsidian Canvas / Miro: рисование пером, текстовые и графические карточки, связи и сохранение в JSON.",
    en: "Interactive desktop whiteboard & infinite canvas inspired by Obsidian Canvas/Miro with freehand pen, text/image cards, links, and JSON persistence.",
  },

  // --- COMPLETE COMPACT CATALOG OF ALL OTHER REPOSITORIES ---
  {
    name: "NetPulse",
    icon: "📡",
    category: "cybersec",
    featured: false,
    repo: "https://github.com/Goblin-Inc",
    stack: ["FastAPI", "WebSockets", "Canvas", "SQLite"],
    tagClass: "teal",
    ru: "Живой Web-радар локальной сети: Canvas-карта топологии, асинхронный сканер портов и баннеров, скоринг рисков и алерты о новых устройствах.",
    en: "Real-time LAN topology map and security auditor with live Canvas graph, async TCP port/banner scanner, risk scoring, and new-device alerts.",
  },
  {
    name: "SecretScan",
    icon: "🔐",
    category: "cybersec",
    featured: false,
    repo: "https://github.com/Goblin-Inc",
    stack: ["Python", "CLI", "Security"],
    tagClass: "teal",
    ru: "Zero-dependency КБ-аудитор утечек токенов (Telegram, GitHub, AWS, OpenAI, SSH), энтропии паролей и опасных прав файлов перед пушем (--staged).",
    en: "Zero-dependency CLI auditor for detecting leaked tokens, private keys, high-entropy passwords, and weak file permissions before git push.",
  },
  {
    name: "Dying-Realm",
    icon: "🌑",
    category: "minecraft",
    featured: false,
    repo: "https://github.com/Goblin-Inc/Dying-Realm",
    stack: ["Java 17", "Forge 1.20.1"],
    tagClass: "amber",
    ru: "Тёмно-фэнтезийное измерение с 6 радиальными биомами, 6 боссами-стражами, 30 видами оружия и 6 комплектами брони с сет-бонусами.",
    en: "Dark-fantasy dimension mod with 6 radial biomes, 6 guardian bosses, 30 unique weapons, and 6 endgame armor sets.",
  },
  {
    name: "niri-desktop-suite",
    icon: "🪟",
    category: "cybersec",
    featured: false,
    repo: "https://github.com/Goblin-Inc/niri-desktop-suite",
    stack: ["Wayland", "Niri", "Python", "Bash"],
    tagClass: "teal",
    ru: "Набор IPC-демонов (niri-session, power-sync), Fuzzel-апплетов (QR, Wi-Fi, буфер, медиа) и конфигов для Niri, Waybar и Kitty.",
    en: "Custom JSON IPC daemons, Fuzzel Wayland applets, and configs for Niri compositor, Waybar, and Kitty.",
  },
  {
    name: "fsociety-mr-toolkit",
    icon: "🎭",
    category: "cybersec",
    featured: false,
    repo: "https://github.com/Goblin-Inc/fsociety-mr-toolkit",
    stack: ["C++17", "Bubblewrap", "Python", "i3wm"],
    tagClass: "teal",
    ru: "Экосистема системных и сетевых утилит (21 инструмент + RAM-песочница mr-shadow на Bubblewrap и TCP-сканер на C++17) + конфиг i3wm.",
    en: "System & network toolkit (21 utilities + Bubblewrap RAM sandbox mr-shadow & C++17 scanner) with i3wm/Polybar/Rofi configs.",
  },
  {
    name: "mr-termshell",
    icon: "📁",
    category: "systems",
    featured: false,
    repo: "https://github.com/Goblin-Inc/mr-termshell",
    stack: ["C++17", "FTXUI", "CMake"],
    tagClass: "teal",
    ru: "Консольный TUI файловый менеджер на C++17 и FTXUI с фильтрацией, предпросмотром и выполнением shell-команд.",
    en: "Fast C++17 TUI file manager built with FTXUI featuring filtering, previews, clipboard ops, and shell execution.",
  },
  {
    name: "web-remote-desktop",
    icon: "📺",
    category: "desktop",
    featured: false,
    repo: "https://github.com/Goblin-Inc/web-remote-desktop",
    stack: ["FastAPI", "WebSockets", "KVM"],
    tagClass: "amber",
    ru: "Браузерный KVM-стриминг рабочего стола (~30 FPS) с удалённым управлением мышью и клавиатурой без установки клиента.",
    en: "Low-latency browser-based remote desktop (KVM) streaming server (~30 FPS) over binary WebSockets.",
  },
  {
    name: "eva01-vpn",
    icon: "🛡️",
    category: "cybersec",
    featured: false,
    repo: "https://github.com/Goblin-Inc/eva01-vpn",
    stack: ["Node.js", "Electron", "TUN/TAP"],
    tagClass: "rose",
    ru: "Тактический VPN-клиент и сервер на Node.js, Electron и виртуальных TUN/TAP-интерфейсах с кастомным шифрованием пакетов.",
    en: "Tactical VPN client & server built on Node.js, Electron, and TUN/TAP interfaces with custom symmetric packet encryption.",
  },
  {
    name: "clear-text-bot",
    icon: "🤖",
    category: "ai",
    featured: false,
    repo: "https://github.com/Goblin-Inc/clear-text-bot",
    stack: ["Python", "aiogram 3", "Gemini Vision", "TTS"],
    tagClass: "rose",
    ru: "AI Telegram-бот доступности «Ясный Текст»: читает мелкий шрифт на лекарствах, выделяет опасности (SOS) и озвучивает голосом.",
    en: "AI accessibility Telegram bot analyzing medicine labels with Gemini Vision, SOS hazard alerts, and neural TTS voice.",
  },
  {
    name: "niri-pc-control-bot",
    icon: "📱",
    category: "cybersec",
    featured: false,
    repo: "https://github.com/Goblin-Inc/niri-pc-control-bot",
    stack: ["Python", "aiogram 3", "Niri IPC"],
    tagClass: "teal",
    ru: "Telegram-бот для удалённого управления Linux-ПК и окнами Wayland-композитора Niri (скриншоты, пресеты, блокировка).",
    en: "Telegram bot for remotely managing Linux desktop and Niri Wayland windows/workspaces via IPC.",
  },
  {
    name: "universal-converter",
    icon: "🔄",
    category: "desktop",
    featured: false,
    repo: "https://github.com/Goblin-Inc/universal-converter",
    stack: ["Python", "PySide6", "MVC"],
    tagClass: "amber",
    ru: "Офлайн десктопный конвертер файлов с модульной MVC-архитектурой, очередью задач и Drag & Drop интерфейсом.",
    en: "Offline desktop file converter with modular MVC architecture, thread-pool queue, and Drag & Drop UI.",
  },
  {
    name: "async-terminal-chat",
    icon: "💭",
    category: "systems",
    featured: false,
    repo: "https://github.com/Goblin-Inc/async-terminal-chat",
    stack: ["Python", "asyncio", "SQLite"],
    tagClass: "teal",
    ru: "Многопользовательский асинхронный TCP-чат в терминале с авторизацией через SQLite и ANSI-раскраской ников.",
    en: "Multi-user asynchronous TCP terminal chat server & client with SQLite auth and ANSI colorized nicknames.",
  },
  {
    name: "linux-cmd-finder",
    icon: "🔎",
    category: "desktop",
    featured: false,
    repo: "https://github.com/Goblin-Inc/linux-cmd-finder",
    stack: ["Python", "Tkinter"],
    tagClass: "amber",
    ru: "Интерактивный десктопный справочник по командам Linux с нечётким поиском по смыслу задачи на русском и английском.",
    en: "Interactive desktop Linux command reference with fuzzy semantic search in English and Russian.",
  },
  {
    name: "lan-security-auditor",
    icon: "🌐",
    category: "cybersec",
    featured: false,
    repo: "https://github.com/Goblin-Inc/lan-security-auditor",
    stack: ["Python", "Threading", "Network"],
    tagClass: "teal",
    ru: "Многопоточный сканер локальной сети для обнаружения хостов, служб и базового аудита сетевого оборудования.",
    en: "Multi-threaded local network scanner for host discovery, service enumeration, and router security auditing.",
  },
  {
    name: "scapy-stealth-scanner",
    icon: "🕵️",
    category: "cybersec",
    featured: false,
    repo: "https://github.com/Goblin-Inc/scapy-stealth-scanner",
    stack: ["Python", "Scapy", "TCP"],
    tagClass: "teal",
    ru: "Скрытый TCP SYN / Xmas сканер портов на Python и Scapy с поддержкой IP Spoofing и случайных задержек.",
    en: "Custom TCP SYN & Xmas stealth port scanner built with Python and Scapy supporting IP spoofing.",
  },
  {
    name: "wifi-handshake-auditor",
    icon: "📶",
    category: "cybersec",
    featured: false,
    repo: "https://github.com/Goblin-Inc/wifi-handshake-auditor",
    stack: ["Bash", "aircrack-ng", "Linux"],
    tagClass: "teal",
    ru: "Интерактивный Bash-скрипт автоматизации аудита WPA/WPA2-сетей (monitor mode, захват handshake, проверка словарём).",
    en: "Interactive Bash automation script for WPA/WPA2 handshake capture and security auditing via aircrack-ng.",
  },
  {
    name: "smart-wordlist-gen",
    icon: "🔑",
    category: "cybersec",
    featured: false,
    repo: "https://github.com/Goblin-Inc/smart-wordlist-gen",
    stack: ["Python", "CLI"],
    tagClass: "teal",
    ru: "Контекстный генератор словарей и мутаций паролей (itertools.product) с фильтрацией минимальной длины для тестов.",
    en: "Context-aware password permutation & wordlist generator for authorized security testing.",
  },
  {
    name: "terminal-game-of-life",
    icon: "🧬",
    category: "systems",
    featured: false,
    repo: "https://github.com/Goblin-Inc/terminal-game-of-life",
    stack: ["Python", "TUI"],
    tagClass: "amber",
    ru: "Консольная симуляция клеточного автомата «Игра Жизнь» Конвея с адаптивной тороидальной сеткой.",
    en: "Terminal cellular automaton simulation of Conway's Game of Life with adaptive toroidal grid.",
  },
  {
    name: "cyber-calc",
    icon: "🧮",
    category: "desktop",
    featured: false,
    repo: "https://github.com/Goblin-Inc/cyber-calc",
    stack: ["Python", "Tkinter"],
    tagClass: "rose",
    ru: "Киберпанк-калькулятор на Python/Tkinter с неоновой палитрой и полной поддержкой клавиатуры.",
    en: "Cyberpunk-styled desktop calculator built with Python & Tkinter with full keyboard support.",
  },
  {
    name: "ascii-landscape-gen",
    icon: "🏔️",
    category: "systems",
    featured: false,
    repo: "https://github.com/Goblin-Inc/ascii-landscape-gen",
    stack: ["Python", "Procedural"],
    tagClass: "amber",
    ru: "Процедурный генератор горных хребтов и звёздного неба в ASCII прямо в терминале.",
    en: "Procedural ASCII mountain ridges and starry night landscape generator for the terminal.",
  },
  {
    name: "pulse-focus-tracker",
    icon: "⏱️",
    category: "desktop",
    featured: false,
    repo: "https://github.com/Goblin-Inc/pulse-focus-tracker",
    stack: ["HTML", "CSS", "JS"],
    tagClass: "rose",
    ru: "Киберпанк веб-таймер фокуса и концентрации с локальным журналом сессий в localStorage.",
    en: "Cyberpunk productivity focus timer and session log archive powered by localStorage.",
  },
  {
    name: "palette-lab",
    icon: "🎨",
    category: "desktop",
    featured: false,
    repo: "https://github.com/Goblin-Inc/palette-lab",
    stack: ["HTML", "CSS", "JS"],
    tagClass: "rose",
    ru: "Интерактивный генератор гармоничных цветовых палитр и HEX/CSS-кодов в один клик.",
    en: "Interactive color palette generator and 1-click HEX/CSS design utility.",
  },
];

// =====================================================================
// Theme (Dark / Light) + Language (RU / EN) + Lightbox
// =====================================================================
let currentLang = localStorage.getItem("goblin_lang") || "ru";
let currentTheme = localStorage.getItem("goblin_theme") || "dark";

function applyTheme() {
  document.documentElement.setAttribute("data-theme", currentTheme);
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = currentTheme === "dark" ? "☀" : "☾";
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-ru][data-en]").forEach((el) => {
    el.textContent = el.getAttribute(`data-${currentLang}`);
  });
  document.querySelectorAll("[data-ru-placeholder][data-en-placeholder]").forEach((el) => {
    el.placeholder = el.getAttribute(`data-${currentLang}-placeholder`);
  });
  const btn = document.getElementById("langToggle");
  if (btn) btn.textContent = currentLang === "ru" ? "EN" : "RU";
  if (typeof window.onLangChange === "function") window.onLangChange();
}

function ensureLightbox() {
  let lb = document.getElementById("imgLightbox");
  if (!lb) {
    lb = document.createElement("div");
    lb.id = "imgLightbox";
    lb.className = "lightbox";
    lb.innerHTML = `<img src="" alt="Preview" />`;
    lb.addEventListener("click", () => lb.classList.remove("open"));
    document.body.appendChild(lb);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lb.classList.remove("open");
    });
  }
  return lb;
}

window.openLightbox = function (src) {
  const lb = ensureLightbox();
  lb.querySelector("img").src = src;
  lb.classList.add("open");
};

function initSite() {
  applyTheme();

  // Bind real contact links
  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    if (SITE_LINKS[key]) {
      el.href = key === "email" ? `mailto:${SITE_LINKS[key]}` : SITE_LINKS[key];
    }
  });

  const themeBtn = document.getElementById("themeToggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      currentTheme = currentTheme === "dark" ? "light" : "dark";
      localStorage.setItem("goblin_theme", currentTheme);
      applyTheme();
    });
  }

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      currentLang = currentLang === "ru" ? "en" : "ru";
      localStorage.setItem("goblin_lang", currentLang);
      applyLanguage();
    });
  }

  // Spotlight hover glow
  document.addEventListener("mousemove", (e) => {
    document.querySelectorAll(".card").forEach((card) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-copy");
      const val = SITE_LINKS[key] || key;
      navigator.clipboard.writeText(val).then(() => {
        const orig = btn.textContent;
        btn.textContent = currentLang === "ru" ? "✔ Скопировано!" : "✔ Copied!";
        setTimeout(() => (btn.textContent = orig), 1500);
      });
    });
  });

  applyLanguage();
}

document.addEventListener("DOMContentLoaded", initSite);
