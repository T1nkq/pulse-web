const CDN_BASE = "https://pulse-updates.t1nkq.workers.dev";
const RELEASES_URL = `${CDN_BASE}/releases.json`;

const I18N = {
  ru: {
    nav_features: "Возможности",
    nav_overlay: "Оверлей",
    nav_android: "Android",
    nav_download: "Скачать",
    nav_cta: "Скачать",
    hero_badge: "Бесплатно · Без рекламы · Без аккаунта · Windows & Android",
    hero_title: 'Музыка, тексты и друзья.<br /><span class="accent-word">Без лишнего.</span>',
    hero_sub:
      "Сверхлёгкий плеер для ПК и Android с мгновенным поиском по YouTube Music и SoundCloud, живыми текстами, настраиваемым оверлеем и комнатами. Открыл, скачал и слушаешь — без регистрации.",
    rec_tag: "Для тебя",
    cta_win: "Скачать для Windows",
    cta_apk: "Скачать Android APK",
    cta_apk_small: "Скачать Android APK",
    trust_1: "Прямая загрузка с Cloudflare CDN",
    trust_2: "Без аккаунта и рекламы",
    trust_3: "~65 МБ RAM на ПК",
    trust_4: "Автообновления в один клик",
    demo_overlay_btn: "Показать оверлей",
    tab_vibe: "Мой Вайб",
    tab_search: "Поиск",
    tab_lyrics: "Текст песни",
    tab_room: "Комната",
    side_rpc: "Включён по умолчанию",
    vibe_heading: "Мой <span>Вайб</span>",
    vibe_desc: "Баланс твоих треков и новых открытий",
    vibe_listen: "Слушать",
    vmode_1: "Любимое",
    vmode_2: "50 на 50",
    vmode_3: "Новое",
    mixes_title: "Ваши <span>миксы</span>",
    room_mock_title: "Комната прослушивания",
    room_mock_sub: "Слушай музыку синхронно с друзьями — каждый может управлять очередью и перемоткой",
    room_active: "Активная комната",
    room_sync_note: "Работает одновременно между Windows и Android без задержек",
    feat_heading: "Всё продумано. От поиска до оверлея.",
    feat_desc: "Чистый, быстрый и современный плеер для ПК и смартфона — без рекламы, подписок и лишнего шума.",
    tag_overlay: "Оверлей поверх окон",
    c1_title: "Прозрачный оверлей с живым текстом поверх любых игр и приложений",
    c1_text: "Настраивай цвет фона, прозрачность, размер, шрифт и режим клик-сквозь прямо в настройках. Попробуй прямо здесь:",
    pg_opacity: "Прозрачность",
    tag_search: "Мгновенный поиск",
    c2_title: "YouTube Music + SoundCloud и поиск по строчке",
    c2_text: "Оригинальные треки всегда сверху без каверов и мусора. Забыл название? Вбей строчку из текста — Pulse сам найдёт песню.",
    tag_android: "Android + Синхронизация с ПК",
    c3_title: "6 нативных виджетов, островок HyperOS и вечная связка ПК ↔ телефон",
    c3_text: "Свяжи компьютер и смартфон один раз по короткому коду — избранное, плейлисты, подписки, история и вкус «Моего Вайба» синхронизируются автоматически. Выбери стиль виджета:",
    w_rect: "Стеклянная полоса",
    w_ambient: "Атмосфера 4×2",
    w_vinyl: "Винил 2×2",
    w_poster: "Постер 2×2",
    w_mini: "Мини-капсула",
    w_hub: "Вайб-центр",
    sync_label: "Связка с ПК",
    tag_rooms: "Комнаты",
    c4_title: "Слушайте музыку синхронно с друзьями",
    c4_text: "Создай комнату в один клик и скинь 6-значный код другу. Управлять очередью, перематывать и включать треки могут все участники — на ПК и на телефоне одновременно.",
    c4_badge: "До 12 человек в комнате · WebSocket",
    tag_import: "Перенос треков",
    c5_title: "Массовое добавление треков по точному названию",
    c5_text: "Вставь список любимых песен — Pulse проверит точное совпадение названия и добавит всё в Избранное за секунды, а ненайденные честно подсветит красным.",
    m1_title: "Никакой рекламы и входа",
    m1_desc: "Никаких подписок, баннеров и телеметрии. Библиотека хранится локально на твоём устройстве.",
    m2_title: "Минимальное потребление RAM",
    m2_desc: "Не нагружает систему во время игр. Работает в разы легче Electron-плееров.",
    m3_title: "Мгновенный старт трека",
    m3_desc: "Собственный потоковый прокси, умный кэш и предзагрузка следующих песен в очереди.",
    dl_heading: "Скачай Pulse прямо сейчас",
    dl_desc: "Без регистрации и ожидания. Все установочные файлы раздаются напрямую через глобальную сеть Cloudflare Edge CDN.",
    win_f1: "Установщик с выбором папки (диск D: / C:)",
    win_f2: "Прозрачный оверлей + живые тексты + Discord RPC",
    win_f3: "Автообновление внутри плеера с Cloudflare",
    dl_win_btn: "Скачать Pulse-Setup.exe",
    dl_portable: "или портативный Pulse.exe (без установки)",
    apk_f1: "6 нативных виджетов для рабочего стола",
    apk_f2: "Островок HyperOS, экран блокировки и фоновое аудио",
    apk_f3: "Постоянная синхронизация с ПК по коду",
    dl_apk_btn: "Скачать Pulse-Android.apk",
    apk_note: "Подписанный релизный APK · Обновляется поверх",
    cdn_desc: "Установщик и APK загружаются напрямую с серверов Cloudflare без ограничений скорости и без хранения бинарников в GitHub.",
    footer_copy: "Бесплатный музыкальный плеер без рекламы и подписок.",
    toast_dl: "Загрузка началась напрямую с Cloudflare CDN...",
    toast_sha: "SHA-256 скопирован в буфер обмена",
    toast_room: "Код комнаты K7M-4PX скопирован",
  },
  uk: {
    nav_features: "Можливості",
    nav_overlay: "Оверлей",
    nav_android: "Android",
    nav_download: "Завантажити",
    nav_cta: "Завантажити",
    hero_badge: "Безкоштовно · Без реклами · Без акаунту · Windows & Android",
    hero_title: 'Музика, тексти й друзі.<br /><span class="accent-word">Без зайвого.</span>',
    hero_sub:
      "Надлегкий плеєр для ПК та Android із миттєвим пошуком по YouTube Music і SoundCloud, живими текстами, налаштовуваним оверлеєм та кімнатами. Відкрив, завантажив і слухаєш — без реєстрації.",
    rec_tag: "Для тебе",
    cta_win: "Завантажити для Windows",
    cta_apk: "Завантажити Android APK",
    cta_apk_small: "Завантажити Android APK",
    trust_1: "Пряме завантаження з Cloudflare CDN",
    trust_2: "Без акаунту та реклами",
    trust_3: "~65 МБ RAM на ПК",
    trust_4: "Автооновлення в один клік",
    demo_overlay_btn: "Показати оверлей",
    tab_vibe: "Мій Вайб",
    tab_search: "Пошук",
    tab_lyrics: "Текст пісні",
    tab_room: "Кімната",
    side_rpc: "Увімкнено за замовчуванням",
    vibe_heading: "Мій <span>Вайб</span>",
    vibe_desc: "Баланс твоїх треків і нових відкриттів",
    vibe_listen: "Слухати",
    vmode_1: "Улюблене",
    vmode_2: "50 на 50",
    vmode_3: "Нове",
    mixes_title: "Ваші <span>мікси</span>",
    room_mock_title: "Кімната прослуховування",
    room_mock_sub: "Слухай музику синхронно з друзями — кожен може керувати чергою та перемоткою",
    room_active: "Активна кімната",
    room_sync_note: "Працює одночасно між Windows та Android без затримок",
    feat_heading: "Усе продумано. Від пошуку до оверлею.",
    feat_desc: "Чистий, швидкий і сучасний плеєр для ПК та смартфона — без реклами, підписок і зайвого шуму.",
    tag_overlay: "Оверлей поверх вікон",
    c1_title: "Прозорий оверлей із живим текстом поверх будь-яких ігор і програм",
    c1_text: "Налаштовуй колір фону, прозорість, розмір, шрифт і режим клік-крізь прямо в налаштуваннях. Спробуй тут:",
    pg_opacity: "Прозорість",
    tag_search: "Миттєвий пошук",
    c2_title: "YouTube Music + SoundCloud і пошук за рядком",
    c2_text: "Оригінальні треки завжди зверху без каверів і сміття. Забув назву? Введи рядок із тексту — Pulse сам знайде пісню.",
    tag_android: "Android + Синхронізація з ПК",
    c3_title: "6 нативних віджетів, острівець HyperOS і постійна зв'язка ПК ↔ телефон",
    c3_text: "Зв'яжи комп'ютер і смартфон один раз за коротким кодом — улюблене, плейлисти, підписки, історія й смак «Мого Вайбу» синхронізуються автоматично. Обери стиль віджета:",
    w_rect: "Скляна смуга",
    w_ambient: "Атмосфера 4×2",
    w_vinyl: "Вініл 2×2",
    w_poster: "Постер 2×2",
    w_mini: "Міні-капсула",
    w_hub: "Вайб-центр",
    sync_label: "Зв'язка з ПК",
    tag_rooms: "Кімнати",
    c4_title: "Слухайте музику синхронно з друзями",
    c4_text: "Створи кімнату в один клік і скинь 6-значний код другу. Керувати чергою, перемотувати й вмикати треки можуть усі учасники — на ПК і телефоні одночасно.",
    c4_badge: "До 12 людей у кімнаті · WebSocket",
    tag_import: "Перенесення треків",
    c5_title: "Масове додавання треків за точною назвою",
    c5_text: "Встав список улюблених пісень — Pulse перевірить точний збіг назви та додасть усе в Улюблене за секунди, а незнайдені чесно підсвітить червоним.",
    m1_title: "Жодної реклами та входу",
    m1_desc: "Жодних підписок, банерів і телеметрії. Бібліотека зберігається локально на твоєму пристрої.",
    m2_title: "Мінімальне споживання RAM",
    m2_desc: "Не навантажує систему під час ігор. Працює в рази легше за Electron-плеєри.",
    m3_title: "Миттєвий старт треку",
    m3_desc: "Власний потоковий проксі, розумний кеш і попереднє завантаження наступних пісень.",
    dl_heading: "Завантаж Pulse просто зараз",
    dl_desc: "Без реєстрації та очікування. Усі файли завантажуються напряму через глобальну мережу Cloudflare Edge CDN.",
    win_f1: "Встановлювач із вибором папки (диск D: / C:)",
    win_f2: "Прозорий оверлей + живі тексти + Discord RPC",
    win_f3: "Автооновлення всередині плеєра з Cloudflare",
    dl_win_btn: "Завантажити Pulse-Setup.exe",
    dl_portable: "або портативний Pulse.exe (без встановлення)",
    apk_f1: "6 нативних віджетів для робочого столу",
    apk_f2: "Острівець HyperOS, екран блокування та фонове аудіо",
    apk_f3: "Постійна синхронізація з ПК за кодом",
    dl_apk_btn: "Завантажити Pulse-Android.apk",
    apk_note: "Підписаний релізний APK · Оновлюється поверх",
    cdn_desc: "Встановлювач і APK завантажуються напряму з серверів Cloudflare без обмежень швидкості й без бінарників у GitHub.",
    footer_copy: "Безкоштовний музичний плеєр без реклами та підписок.",
    toast_dl: "Завантаження почалося напряму з Cloudflare CDN...",
    toast_sha: "SHA-256 скопійовано в буфер обміну",
    toast_room: "Код кімнати K7M-4PX скопійовано",
  },
  en: {
    nav_features: "Features",
    nav_overlay: "Overlay",
    nav_android: "Android",
    nav_download: "Download",
    nav_cta: "Download",
    hero_badge: "Free · Ad-Free · No Account · Windows & Android",
    hero_title: 'Music, lyrics & friends.<br /><span class="accent-word">Zero bloat.</span>',
    hero_sub:
      "Ultra-lightweight player for PC and Android with instant unified YouTube Music & SoundCloud search, live synced lyrics, a customizable overlay, and listening rooms. Just download and play — no login required.",
    rec_tag: "Recommended",
    cta_win: "Download for Windows",
    cta_apk: "Download Android APK",
    cta_apk_small: "Download Android APK",
    trust_1: "Direct Cloudflare Edge CDN download",
    trust_2: "No sign-up or ads",
    trust_3: "~65 MB RAM on PC",
    trust_4: "One-click in-app updates",
    demo_overlay_btn: "Toggle Overlay",
    tab_vibe: "My Vibe",
    tab_search: "Search",
    tab_lyrics: "Lyrics",
    tab_room: "Room",
    side_rpc: "Enabled by default",
    vibe_heading: "My <span>Vibe</span>",
    vibe_desc: "Balanced mix of your favorites and fresh discoveries",
    vibe_listen: "Play",
    vmode_1: "Familiar",
    vmode_2: "50 / 50",
    vmode_3: "Discovery",
    mixes_title: "Your <span>Mixes</span>",
    room_mock_title: "Listening Room",
    room_mock_sub: "Listen in real-time sync with friends — everyone can control the queue and seek",
    room_active: "Active Room",
    room_sync_note: "Works seamlessly across Windows and Android with low drift",
    feat_heading: "Everything dialed in. From search to overlay.",
    feat_desc: "A fast, clean modern music player for PC and phone — zero ads, zero subscriptions, zero clutter.",
    tag_overlay: "Floating Overlay",
    c1_title: "Transparent overlay with live lyrics over any game or window",
    c1_text: "Customize background color, opacity, size, font, and click-through right inside Settings. Try it live:",
    pg_opacity: "Opacity",
    tag_search: "Instant Search",
    c2_title: "YouTube Music + SoundCloud & search by lyrics",
    c2_text: "Original tracks always rank first — no covers clogging results. Forgot the title? Type a lyric line and Pulse finds the song.",
    tag_android: "Android + PC Sync",
    c3_title: "6 native widgets, HyperOS Island & permanent PC ↔ Phone sync",
    c3_text: "Pair your PC and phone once with a short code — favorites, playlists, subscriptions, history, and your Vibe profile stay in sync. Pick a widget style:",
    w_rect: "Glass Bar",
    w_ambient: "Ambient 4×2",
    w_vinyl: "Vinyl 2×2",
    w_poster: "Poster 2×2",
    w_mini: "Mini Pill",
    w_hub: "Vibe Hub",
    sync_label: "PC Sync Code",
    tag_rooms: "Rooms",
    c4_title: "Listen together in real time",
    c4_text: "Create a room in one click and share the 6-character code. Everyone can queue, seek, and switch tracks across Windows and Android.",
    c4_badge: "Up to 12 listeners · WebSocket",
    tag_import: "Bulk Import",
    c5_title: "Exact-title batch track importer",
    c5_text: "Paste your track list — Pulse verifies exact title matches and saves them to Favorites, highlighting any missed entries clearly.",
    m1_title: "Zero ads, zero login",
    m1_desc: "No subscriptions, banners, or tracking. Your library lives locally on your device.",
    m2_title: "Tiny memory footprint",
    m2_desc: "Stays featherlight while gaming — far leaner than heavy Electron players.",
    m3_title: "Instant track start",
    m3_desc: "Custom streaming proxy, smart caching, and automatic next-track prefetching.",
    dl_heading: "Download Pulse now",
    dl_desc: "No account needed. All installers and APKs are delivered directly from Cloudflare Global Edge CDN.",
    win_f1: "Clean installer with custom folder picker (D: / C:)",
    win_f2: "Transparent overlay + synced lyrics + Discord RPC",
    win_f3: "Automatic in-app updates via Cloudflare",
    dl_win_btn: "Download Pulse-Setup.exe",
    dl_portable: "or portable Pulse.exe (no install)",
    apk_f1: "6 native Android home-screen widgets",
    apk_f2: "HyperOS Dynamic Island, lockscreen & background audio",
    apk_f3: "Permanent PC ↔ Phone code sync",
    dl_apk_btn: "Download Pulse-Android.apk",
    apk_note: "Signed release APK · In-place updates",
    cdn_desc: "Installers and APKs stream directly from Cloudflare Edge servers at full speed — zero binaries hosted on GitHub.",
    footer_copy: "Free music player with zero ads and zero subscriptions.",
    toast_dl: "Download started directly from Cloudflare CDN...",
    toast_sha: "SHA-256 copied to clipboard",
    toast_room: "Room code K7M-4PX copied",
  },
};

const MIX_SETS = {
  familiar: [
    { num: 1, name: "Daily Mix 1", sub: "The Weeknd, Daft Punk", title: "Blinding Lights", artist: "The Weeknd", dur: "3:20", durSec: 200, cover: "./img/covers/weeknd.jpg" },
    { num: 2, name: "Daily Mix 2", sub: "Arctic Monkeys, TV Girl", title: "505", artist: "Arctic Monkeys", dur: "4:13", durSec: 253, cover: "./img/covers/arctic.jpg" },
    { num: 3, name: "Daily Mix 3", sub: "Travis Scott, Frank Ocean", title: "MY EYES", artist: "Travis Scott", dur: "4:11", durSec: 251, cover: "./img/covers/travis.jpg" },
    { num: 4, name: "Daily Mix 4", sub: "Tame Impala, Lana Del Rey", title: "The Less I Know The Better", artist: "Tame Impala", dur: "3:36", durSec: 216, cover: "./img/covers/tame.jpg" },
  ],
  balanced: [
    { num: 1, name: "Daily Mix 1", sub: "The Weeknd, Daft Punk", title: "Blinding Lights", artist: "The Weeknd", dur: "3:20", durSec: 200, cover: "./img/covers/weeknd.jpg" },
    { num: 2, name: "Daily Mix 2", sub: "Arctic Monkeys, TV Girl", title: "505", artist: "Arctic Monkeys", dur: "4:13", durSec: 253, cover: "./img/covers/arctic.jpg" },
    { num: 3, name: "Daily Mix 3", sub: "Travis Scott, Frank Ocean", title: "MY EYES", artist: "Travis Scott", dur: "4:11", durSec: 251, cover: "./img/covers/travis.jpg" },
    { num: 4, name: "Daily Mix 4", sub: "Daft Punk, Tame Impala", title: "Instant Crush", artist: "Daft Punk", dur: "5:37", durSec: 337, cover: "./img/covers/daft.jpg" },
  ],
  discovery: [
    { num: 1, name: "Discovery 1", sub: "Frank Ocean, Lana Del Rey", title: "Nights", artist: "Frank Ocean", dur: "5:07", durSec: 307, cover: "./img/covers/frank.jpg" },
    { num: 2, name: "Discovery 2", sub: "TV Girl, Arctic Monkeys", title: "Not Allowed", artist: "TV Girl", dur: "2:48", durSec: 168, cover: "./img/covers/tvgirl.jpg" },
    { num: 3, name: "Discovery 3", sub: "Tame Impala, Daft Punk", title: "The Less I Know The Better", artist: "Tame Impala", dur: "3:36", durSec: 216, cover: "./img/covers/tame.jpg" },
    { num: 4, name: "Discovery 4", sub: "Lana Del Rey, The Weeknd", title: "Summertime Sadness", artist: "Lana Del Rey", dur: "4:25", durSec: 265, cover: "./img/covers/lana.jpg" },
  ],
};

const SEARCH_POOL = [
  { title: "Blinding Lights", artist: "The Weeknd", dur: "3:20", badge: "", cover: "./img/covers/weeknd.jpg" },
  { title: "505", artist: "Arctic Monkeys", dur: "4:13", badge: "", cover: "./img/covers/arctic.jpg" },
  { title: "Not Allowed", artist: "TV Girl", dur: "2:48", badge: "SoundCloud", cover: "./img/covers/tvgirl.jpg" },
  { title: "MY EYES", artist: "Travis Scott", dur: "4:11", badge: "", cover: "./img/covers/travis.jpg" },
  { title: "Instant Crush", artist: "Daft Punk", dur: "5:37", badge: "SoundCloud", cover: "./img/covers/daft.jpg" },
  { title: "Nights", artist: "Frank Ocean", dur: "5:07", badge: "", cover: "./img/covers/frank.jpg" },
  { title: "The Less I Know The Better", artist: "Tame Impala", dur: "3:36", badge: "", cover: "./img/covers/tame.jpg" },
  { title: "Summertime Sadness", artist: "Lana Del Rey", dur: "4:25", badge: "", cover: "./img/covers/lana.jpg" },
];

const DEMO_LYRICS = [
  "I've been tryna call, I've been on my own for long enough",
  "Maybe you can show me how to love, maybe",
  "I said, ooh, I'm blinded by the lights",
  "No, I can't sleep until I feel your touch",
  "I'm running out of time 'cause I can see the sun light up the sky",
];

let currentLang = "ru";
let currentMode = "balanced";
let currentTrackIdx = 0;
let demoPlaying = true;
let demoSec = 72;
let lyricIdx = 2;
let toastTimer = null;

function fmtMB(bytes) {
  if (!bytes || bytes <= 0) return "";
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fmtSec(sec) {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function showToast(msg) {
  const el = document.getElementById("site-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

function applyLang(lang) {
  currentLang = I18N[lang] ? lang : "ru";
  document.documentElement.lang = currentLang;
  const dict = I18N[currentLang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key]) el.innerHTML = dict[key];
  });
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === currentLang);
  });
  try {
    localStorage.setItem("pulse_web_lang", currentLang);
  } catch {}
}

function activeTrack() {
  const list = MIX_SETS[currentMode] || MIX_SETS.balanced;
  return list[currentTrackIdx % list.length];
}

function renderMixGrid() {
  const grid = document.getElementById("demo-mix-grid");
  if (!grid) return;
  const list = MIX_SETS[currentMode] || MIX_SETS.balanced;
  grid.innerHTML = list
    .map(
      (m, i) => `
      <div class="mix-card ${i === currentTrackIdx ? "active" : ""}" data-midx="${i}">
        <div class="mix-cover">
          <img src="${m.cover}" alt="${m.name}" />
          <span class="mix-label">МИ<br/>КС</span>
          <span class="mix-num">${m.num}</span>
        </div>
        <div class="mix-meta">
          <strong>${m.name}</strong>
          <span>${m.sub}</span>
        </div>
      </div>`
    )
    .join("");

  grid.querySelectorAll(".mix-card").forEach((card) => {
    card.addEventListener("click", () => {
      currentTrackIdx = Number(card.getAttribute("data-midx")) || 0;
      demoSec = 24;
      demoPlaying = true;
      renderMixGrid();
      syncDemoPlayerUI();
    });
  });
}

function renderSearchResults(query = "") {
  const resEl = document.getElementById("demo-search-results");
  if (!resEl) return;
  const q = query.trim().toLowerCase();
  const filtered = q
    ? SEARCH_POOL.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.artist.toLowerCase().includes(q) ||
          t.badge.toLowerCase().includes(q)
      )
    : SEARCH_POOL.slice(0, 5);

  resEl.innerHTML = (filtered.length ? filtered : SEARCH_POOL.slice(0, 3))
    .slice(0, 5)
    .map(
      (t) => `
      <div class="mini-track">
        <div class="mt-art"><img src="${t.cover}" alt="${t.title}" /></div>
        <div class="mt-info">
          <div class="mt-title">${t.title}</div>
          <div class="mt-artist">${t.artist}</div>
        </div>
        ${t.badge ? `<span class="mt-badge">${t.badge}</span>` : ""}
        <span class="mt-dur">${t.dur}</span>
      </div>`
    )
    .join("");
}

function renderLyricsLines() {
  const el = document.getElementById("demo-lyrics-lines");
  if (!el) return;
  el.innerHTML = DEMO_LYRICS.map(
    (line, i) =>
      `<div class="lyric-line ${i === lyricIdx ? "active" : i < lyricIdx ? "past" : ""}" data-lidx="${i}">${line}</div>`
  ).join("");
  el.querySelectorAll(".lyric-line").forEach((node) => {
    node.addEventListener("click", () => {
      lyricIdx = Number(node.getAttribute("data-lidx")) || 0;
      renderLyricsLines();
      const ovLyric = document.getElementById("ov-lyric-text");
      if (ovLyric) ovLyric.textContent = DEMO_LYRICS[lyricIdx];
    });
  });
}

function syncDemoPlayerUI() {
  const t = activeTrack();
  const setTxt = (id, v) => {
    const n = document.getElementById(id);
    if (n) n.textContent = v;
  };
  setTxt("pb-title", t.title);
  setTxt("pb-artist", t.artist);
  setTxt("pb-dur", t.dur);
  setTxt("pb-cur", fmtSec(demoSec));
  setTxt("ov-title", t.title);
  setTxt("ov-artist", t.artist);
  setTxt("lyrics-cover-title", t.title);
  setTxt("lyrics-cover-artist", t.artist);

  ["pb-art-img", "ov-art-img", "lyrics-cover-img"].forEach((id) => {
    const n = document.getElementById(id);
    if (n) n.src = t.cover;
  });

  const fill = document.getElementById("pb-fill");
  if (fill) {
    const pct = Math.min(100, Math.max(4, (demoSec / (t.durSec || 180)) * 100));
    fill.style.width = `${pct}%`;
  }

  const icon = document.getElementById("pb-play-icon");
  if (icon) {
    icon.innerHTML = demoPlaying
      ? '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>'
      : '<polygon points="6 4 20 12 6 20 6 4"/>';
  }
}

function renderAndroidWidget(style) {
  const slot = document.getElementById("phone-widget-slot");
  if (!slot) return;
  const cover = "./img/covers/weeknd.jpg";
  if (style === "rect") {
    slot.innerHTML = `
      <div class="aw-rect">
        <div class="aw-rect-art"><img src="${cover}" alt="The Weeknd" /></div>
        <div style="flex:1;min-width:0">
          <div style="font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">The Weeknd <span style="opacity:.7">· Blinding Lights</span></div>
          <div class="aw-rect-btns">
            <span class="aw-ring">⏮</span>
            <span class="aw-ring">▶</span>
            <span class="aw-ring">⏭</span>
            <span style="color:#ff2d55;font-size:20px;line-height:1">♥</span>
          </div>
        </div>
      </div>`;
  } else if (style === "ambient") {
    slot.innerHTML = `
      <div class="aw-ambient">
        <div style="display:flex;align-items:center;gap:10px">
          <div class="mt-art" style="width:44px;height:44px;border-radius:11px"><img src="${cover}" alt="The Weeknd" /></div>
          <div style="flex:1;min-width:0">
            <div style="font-size:9px;letter-spacing:.08em;color:#ff859e;font-weight:700">PULSE · LIVE</div>
            <div style="font-size:13px;font-weight:700">Blinding Lights</div>
            <div style="font-size:11px;opacity:.7">The Weeknd</div>
          </div>
          <span style="color:#ff2d55">♥</span>
        </div>
        <div class="pb-bar" style="margin:11px 0 4px"><div class="pb-fill" style="width:54%"></div></div>
        <div style="display:flex;justify-content:space-between;font-size:9.5px;opacity:.6;font-family:var(--font-mono)"><span>1:42</span><span>3:20</span></div>
        <div style="display:flex;justify-content:space-around;align-items:center;margin-top:9px">
          <span style="font-size:13px;color:#ff6b8b">✦</span>
          <span style="font-size:13px">⏮</span>
          <span style="width:34px;height:34px;border-radius:50%;background:#ff2d55;display:grid;place-items:center;font-size:12px">▶</span>
          <span style="font-size:13px">⏭</span>
          <span style="font-size:13px;opacity:.75">⌕</span>
        </div>
      </div>`;
  } else if (style === "vinyl") {
    slot.innerHTML = `
      <div class="aw-vinyl-card">
        <div class="vinyl-disc"><img src="${cover}" alt="The Weeknd" /></div>
        <div style="font-size:12px;font-weight:700">Blinding Lights</div>
        <div style="font-size:10px;opacity:.65;margin-bottom:8px">The Weeknd</div>
        <div style="display:flex;justify-content:space-around;align-items:center;padding:4px 8px;border-radius:999px;background:rgba(0,0,0,.55);border:1px solid rgba(255,255,255,.12)">
          <span style="font-size:11px">⏮</span>
          <span style="width:24px;height:24px;border-radius:50%;background:#fff;color:#09090d;display:grid;place-items:center;font-size:10px">▶</span>
          <span style="font-size:11px">⏭</span>
        </div>
      </div>`;
  } else if (style === "poster") {
    slot.innerHTML = `
      <div class="aw-poster">
        <img src="${cover}" alt="The Weeknd" />
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span style="font-size:11px;font-weight:800;color:#ff4d6d;background:rgba(0,0,0,.55);padding:3px 7px;border-radius:999px">///</span>
          <span style="color:#ff2d55;background:rgba(0,0,0,.55);padding:3px 7px;border-radius:999px;font-size:11px">♥</span>
        </div>
        <div>
          <div style="font-size:13px;font-weight:700">Blinding Lights</div>
          <div style="font-size:10.5px;opacity:.82;margin-bottom:7px">The Weeknd</div>
          <div style="display:flex;justify-content:space-around;align-items:center;padding:4px 8px;border-radius:999px;background:rgba(0,0,0,.62);border:1px solid rgba(255,255,255,.14)">
            <span style="font-size:11px">⏮</span>
            <span style="width:24px;height:24px;border-radius:50%;background:#fff;color:#09090d;display:grid;place-items:center;font-size:10px">▶</span>
            <span style="font-size:11px">⏭</span>
          </div>
        </div>
      </div>`;
  } else if (style === "mini") {
    slot.innerHTML = `
      <div class="aw-mini">
        <div class="mt-art" style="width:40px;height:40px;border-radius:10px"><img src="${cover}" alt="The Weeknd" /></div>
        <div style="flex:1;min-width:0">
          <div style="font-size:12.5px;font-weight:700">Blinding Lights</div>
          <div style="font-size:10.5px;opacity:.68">The Weeknd</div>
        </div>
        <span style="width:30px;height:30px;border-radius:50%;background:#fff;color:#09090d;display:grid;place-items:center;font-size:11px">▶</span>
        <span style="width:26px;height:26px;border-radius:50%;background:rgba(255,255,255,.12);display:grid;place-items:center;font-size:10px">⏭</span>
      </div>`;
  } else {
    slot.innerHTML = `
      <div class="aw-ambient">
        <div style="display:flex;align-items:center;gap:9px">
          <div class="mt-art" style="width:40px;height:40px;border-radius:10px"><img src="${cover}" alt="The Weeknd" /></div>
          <div style="flex:1;min-width:0">
            <div style="font-size:12.5px;font-weight:700">Blinding Lights</div>
            <div style="font-size:10.5px;opacity:.7">The Weeknd</div>
          </div>
          <span style="width:30px;height:30px;border-radius:50%;background:#fff;color:#09090d;display:grid;place-items:center;font-size:11px">▶</span>
        </div>
        <div class="pb-bar" style="margin-top:10px"><div class="pb-fill" style="width:40%"></div></div>
        <div class="aw-hub-pills">
          <div class="aw-hub-pill vibe">✦ Вайб</div>
          <div class="aw-hub-pill">♥ Любимое</div>
          <div class="aw-hub-pill">⌕ Поиск</div>
        </div>
      </div>`;
  }
}

async function hydrateCloudflareReleases() {
  try {
    const resp = await fetch(`${RELEASES_URL}?t=${Date.now()}`, { cache: "no-store" });
    if (!resp.ok) return;
    const data = await resp.json();

    if (data.windows) {
      const wVer = `v${data.windows.version}`;
      const wSize = fmtMB(data.windows.installer_size_bytes);
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };
      setTxt("nav-version", wVer);
      setTxt("dl-win-ver", wVer);
      setTxt("hero-win-meta", `${wVer}${wSize ? ` · ${wSize}` : ""}`);
      setTxt("card-win-size", wSize);
      if (data.windows.installer_url) {
        ["hero-dl-win", "card-dl-win"].forEach((id) => { const a = document.getElementById(id); if (a) a.href = data.windows.installer_url; });
      }
      if (data.windows.portable_url) {
        const p = document.getElementById("card-dl-portable");
        if (p) p.href = data.windows.portable_url;
      }
      if (data.windows.installer_sha256) {
        const b = document.getElementById("copy-win-sha");
        if (b) {
          b.setAttribute("data-sha", data.windows.installer_sha256);
          b.textContent = `SHA-256: ${data.windows.installer_sha256.slice(0, 10)}…`;
        }
      }
    }

    if (data.android) {
      const aVer = `v${data.android.version}`;
      const aSize = fmtMB(data.android.apk_size_bytes);
      const setTxt = (id, val) => { const el = document.getElementById(id); if (el && val) el.textContent = val; };
      setTxt("dl-apk-ver", aVer);
      setTxt("hero-apk-meta", `${aVer}${aSize ? ` · ${aSize}` : ""}`);
      setTxt("card-apk-size", aSize);
      if (data.android.apk_url) {
        ["hero-dl-apk", "card-dl-apk"].forEach((id) => { const a = document.getElementById(id); if (a) a.href = data.android.apk_url; });
      }
      if (data.android.apk_sha256) {
        const b = document.getElementById("copy-apk-sha");
        if (b) {
          b.setAttribute("data-sha", data.android.apk_sha256);
          b.textContent = `SHA-256: ${data.android.apk_sha256.slice(0, 10)}…`;
        }
      }
    }
  } catch {}
}

function initInteractions() {
  const isAndroid = /Android/i.test(navigator.userAgent || "");
  const winBtn = document.getElementById("hero-dl-win");
  const apkBtn = document.getElementById("hero-dl-apk");
  if (isAndroid && apkBtn) {
    apkBtn.classList.add("is-recommended", "btn-primary");
    apkBtn.classList.remove("btn-glass");
    if (winBtn) { winBtn.classList.remove("btn-primary"); winBtn.classList.add("btn-glass"); }
  } else if (winBtn) {
    winBtn.classList.add("is-recommended");
  }

  let savedLang = "ru";
  try {
    const stored = localStorage.getItem("pulse_web_lang");
    if (stored && I18N[stored]) savedLang = stored;
    else if ((navigator.language || "").toLowerCase().startsWith("uk")) savedLang = "uk";
    else if ((navigator.language || "").toLowerCase().startsWith("en")) savedLang = "en";
  } catch {}
  applyLang(savedLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.getAttribute("data-lang")));
  });

  document.querySelectorAll(".side-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const view = tab.getAttribute("data-view");
      document.querySelectorAll(".side-tab").forEach((t) => t.classList.toggle("active", t === tab));
      document.querySelectorAll(".app-view").forEach((v) => v.classList.toggle("active", v.id === `view-${view}`));
    });
  });

  document.querySelectorAll(".vibe-mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMode = btn.getAttribute("data-vmode") || "balanced";
      currentTrackIdx = 0;
      document.querySelectorAll(".vibe-mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderMixGrid();
      syncDemoPlayerUI();
    });
  });

  document.getElementById("vibe-play-cta")?.addEventListener("click", () => {
    demoPlaying = !demoPlaying;
    syncDemoPlayerUI();
  });

  const ovToggle = document.getElementById("demo-overlay-toggle");
  const ovBox = document.getElementById("demo-overlay-box");
  if (ovToggle && ovBox) {
    ovToggle.addEventListener("click", () => {
      ovToggle.classList.toggle("active");
      ovBox.classList.toggle("visible");
    });
  }

  const searchInput = document.getElementById("demo-search-input");
  searchInput?.addEventListener("input", () => renderSearchResults(searchInput.value));
  document.querySelectorAll(".chip-btn").forEach((chip) => {
    chip.addEventListener("click", () => {
      const q = chip.getAttribute("data-q") || "";
      document.querySelectorAll(".chip-btn").forEach((c) => c.classList.toggle("active", c === chip));
      if (searchInput) searchInput.value = q;
      renderSearchResults(q);
    });
  });

  document.getElementById("pb-play")?.addEventListener("click", () => { demoPlaying = !demoPlaying; syncDemoPlayerUI(); });
  document.getElementById("pb-prev")?.addEventListener("click", () => {
    const len = (MIX_SETS[currentMode] || MIX_SETS.balanced).length;
    currentTrackIdx = (currentTrackIdx - 1 + len) % len;
    demoSec = 18;
    renderMixGrid();
    syncDemoPlayerUI();
  });
  document.getElementById("pb-next")?.addEventListener("click", () => {
    const len = (MIX_SETS[currentMode] || MIX_SETS.balanced).length;
    currentTrackIdx = (currentTrackIdx + 1) % len;
    demoSec = 18;
    renderMixGrid();
    syncDemoPlayerUI();
  });

  let pgRgb = "14,14,20";
  let pgAlpha = 0.82;
  const applyOverlayPlayground = () => {
    const card = document.getElementById("pg-ov-card");
    const lyr = document.getElementById("pg-ov-lyrics");
    if (card) card.style.background = `rgba(${pgRgb}, ${pgAlpha})`;
    if (lyr) lyr.style.background = `rgba(${pgRgb}, ${Math.max(0.25, pgAlpha - 0.08)})`;
  };
  document.querySelectorAll(".swatch").forEach((sw) => {
    sw.addEventListener("click", () => {
      document.querySelectorAll(".swatch").forEach((s) => s.classList.toggle("active", s === sw));
      pgRgb = sw.getAttribute("data-ov-bg") || "14,14,20";
      const acc = sw.getAttribute("data-ov-accent") || "#ff2d55";
      const accEl = document.getElementById("pg-ov-accent");
      if (accEl) accEl.style.color = acc;
      applyOverlayPlayground();
    });
  });
  const opSlider = document.getElementById("pg-opacity");
  opSlider?.addEventListener("input", () => { pgAlpha = Number(opSlider.value) / 100; applyOverlayPlayground(); });

  document.querySelectorAll(".wtab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".wtab").forEach((b) => b.classList.toggle("active", b === btn));
      renderAndroidWidget(btn.getAttribute("data-wstyle") || "rect");
    });
  });

  ["copy-win-sha", "copy-apk-sha"].forEach((id) => {
    const b = document.getElementById(id);
    b?.addEventListener("click", async () => {
      const sha = b.getAttribute("data-sha");
      if (!sha) return;
      try { await navigator.clipboard.writeText(sha); showToast(I18N[currentLang].toast_sha); } catch {}
    });
  });

  document.getElementById("copy-room-code")?.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText("K7M-4PX"); showToast(I18N[currentLang].toast_room); } catch {}
  });

  document.querySelectorAll("[data-dl-kind]").forEach((link) => {
    link.addEventListener("click", () => showToast(I18N[currentLang].toast_dl));
  });

  document.querySelectorAll(".bento-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    },
    { threshold: 0.08 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  renderMixGrid();
  renderSearchResults("");
  renderLyricsLines();
  renderAndroidWidget("rect");
  syncDemoPlayerUI();

  setInterval(() => {
    if (!demoPlaying) return;
    const t = activeTrack();
    demoSec += 1;
    if (demoSec >= (t.durSec || 180)) demoSec = 0;
    if (demoSec % 4 === 0) {
      lyricIdx = (lyricIdx + 1) % DEMO_LYRICS.length;
      renderLyricsLines();
      const ovLyric = document.getElementById("ov-lyric-text");
      if (ovLyric) ovLyric.textContent = DEMO_LYRICS[lyricIdx];
    }
    syncDemoPlayerUI();
  }, 1000);
}

initInteractions();
hydrateCloudflareReleases();
