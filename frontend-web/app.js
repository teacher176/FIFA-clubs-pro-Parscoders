// FIFA Pro Clubs Platform JavaScript Code - Fully Interactive Simulation

const DEFAULT_STATE = {
  teams: [
    { id: 1, name: "پرسپولیس پرو", logo: "🔴", played: 5, won: 4, drawn: 1, lost: 0, gf: 12, ga: 3, points: 13, members: ["ایمان زارعی (C)", "علی کریمی", "مهدی مهدوی‌کیا", "وحید هاشمیان"], trophies: ["قهرمان لیگ فصل ۱۵", "جام حذفی تهران"] },
    { id: 2, name: "استقلال پرو", logo: "🔵", played: 5, won: 3, drawn: 1, lost: 1, gf: 10, ga: 5, points: 10, members: ["فرهاد مجیدی", "جواد نکونام", "آرش برهانی", "آندرانیک تیموریان"], trophies: ["سوپرجام ۲۰۲۵"] },
    { id: 3, name: "سپاهان کلابز", logo: "🟡", played: 5, won: 2, drawn: 2, lost: 1, gf: 8, ga: 6, points: 8, members: ["محرم نویدکیا", "احسان حاج‌صفی", "هادی عقیلی"], trophies: ["جام ولایت"] },
    { id: 4, name: "تراکتور پرو", logo: "🔴⚪", played: 5, won: 1, drawn: 2, lost: 2, gf: 6, ga: 8, points: 5, members: ["مسعود شجاعی", "اشکان دژاگه", "احسان پهلوان"], trophies: [] },
    { id: 5, name: "فولاد پرو", logo: "🟠", played: 5, won: 1, drawn: 1, lost: 3, gf: 5, ga: 9, points: 4, members: ["سید جلال حسینی", "بختیار رحمانی"], trophies: [] },
    { id: 6, name: "ذوب آهن", logo: "🟢", played: 5, won: 0, drawn: 1, lost: 4, gf: 3, ga: 13, points: 1, members: ["قاسم حدادی‌فر", "ذوب استار"], trophies: [] },
  ],
  players: [
    { id: 1, name: "ایمان زارعی", teamId: 1, position: "مهاجم (ST)", goals: 7, assists: 3, cleanSheets: 0, rating: 8.8, photo: "🧑‍💻", weeklyStats: [8.5, 9.0, 8.8, 9.2, 8.5] },
    { id: 2, name: "علی کریمی", teamId: 1, position: "هافبک هجومی (CAM)", goals: 3, assists: 5, cleanSheets: 0, rating: 8.5, photo: "🏃", weeklyStats: [8.0, 8.5, 8.7, 8.3, 9.0] },
    { id: 3, name: "فرهاد مجیدی", teamId: 2, position: "مهاجم (ST)", goals: 6, assists: 2, cleanSheets: 0, rating: 8.4, photo: "🦁", weeklyStats: [8.2, 8.6, 8.0, 8.8, 8.4] },
    { id: 4, name: "جواد نکونام", teamId: 2, position: "هافبک دفاعی (CDM)", goals: 2, assists: 3, cleanSheets: 0, rating: 8.1, photo: "🛡️", weeklyStats: [7.8, 8.2, 8.3, 8.0, 8.2] },
    { id: 5, name: "محرم نویدکیا", teamId: 3, position: "هافبک بازیساز (CM)", goals: 1, assists: 4, cleanSheets: 0, rating: 7.9, photo: "🎯", weeklyStats: [7.5, 8.0, 8.2, 7.8, 8.0] },
    { id: 6, name: "احسان حاج‌صفی", teamId: 3, position: "مدافع چپ (LB)", goals: 2, assists: 2, cleanSheets: 1, rating: 7.7, photo: "⚡", weeklyStats: [7.6, 7.9, 7.5, 7.8, 7.7] }
  ],
  matches: [
    { id: 101, homeId: 1, awayId: 2, homeScore: 3, awayScore: 1, date: "1405-04-01", time: "21:00", played: true, scorers: [{ name: "ایمان زارعی", team: "home", min: 14 }, { name: "علی کریمی", team: "home", min: 45 }, { name: "فرهاد مجیدی", team: "away", min: 72 }, { name: "ایمان زارعی", team: "home", min: 88 }], screenshot: "screenshot1.jpg" },
    { id: 102, homeId: 3, awayId: 4, homeScore: 2, awayScore: 2, date: "1405-04-02", time: "22:00", played: true, scorers: [{ name: "محرم نویدکیا", team: "home", min: 31 }, { name: "مسعود شجاعی", team: "away", min: 55 }, { name: "احسان حاج‌صفی", team: "home", min: 78 }, { name: "اشکان دژاگه", team: "away", min: 90 }], screenshot: null },
    { id: 103, homeId: 5, awayId: 6, homeScore: 1, awayScore: 0, date: "1405-04-03", time: "20:30", played: true, scorers: [{ name: "بختیار رحمانی", team: "home", min: 67 }], screenshot: null },
    { id: 104, homeId: 1, awayId: 3, homeScore: 0, awayScore: 0, date: "1405-04-05", time: "21:30", played: false },
    { id: 105, homeId: 2, awayId: 5, homeScore: 0, awayScore: 0, date: "1405-04-06", time: "22:00", played: false },
    { id: 106, homeId: 4, awayId: 6, homeScore: 0, awayScore: 0, date: "1405-04-07", time: "19:00", played: false },
  ],
  bracket: {
    quarters: [
      { id: 1, team1: "پرسپولیس پرو", team2: "ذوب آهن", score1: 4, score2: 0, played: true, nextId: 5 },
      { id: 2, team1: "سپاهان کلابز", team2: "فولاد پرو", score1: 2, score2: 1, played: true, nextId: 5 },
      { id: 3, team1: "استقلال پرو", team2: "تراکتور پرو", score1: 1, score2: 2, played: true, nextId: 6 },
      { id: 4, team1: "ملوان بندر", team2: "سایپا کلاب", score1: 0, score2: 1, played: true, nextId: 6 }
    ],
    semis: [
      { id: 5, team1: "پرسپولیس پرو", team2: "سپاهان کلابز", score1: 3, score2: 1, played: true, nextId: 7 },
      { id: 6, team1: "تراکتور پرو", team2: "سایپا کلاب", score1: 1, score2: 2, played: true, nextId: 7 }
    ],
    finals: [
      { id: 7, team1: "پرسپولیس پرو", team2: "سایپا کلاب", score1: 0, score2: 0, played: false }
    ]
  },
  contracts: [
    { id: 1, managerTeam: "استقلال پرو", playerName: "علی کریمی", months: 6, salary: 1500, status: "pending" },
    { id: 2, managerTeam: "سپاهان کلابز", playerName: "ایمان زارعی", months: 12, salary: 2500, status: "pending" },
    { id: 3, managerTeam: "پرسپولیس پرو", playerName: "مهدی مهدوی‌کیا", months: 3, salary: 1000, status: "signed" }
  ],
  news: [
    { id: 1, title: "شروع قدرتمند لیگ Pro Clubs با نتایج درخشان", body: "فصل جدید رقابت‌های هیجان‌انگیز لیگ برتر پرو کلابز (FIFA FC) به طور رسمی آغاز شد. در جذاب‌ترین دیدار هفته، پرسپولیس پرو توانست رقیب سنتی خود، استقلال پرو را با نتیجه ۳ بر ۱ شکست دهد. بازی با هنرنمایی ایمان زارعی شروع شد که با زدن دو گل عنوان بهترین بازیکن میدان را از آن خود کرد.", date: "۱۴۰۵-۰۴-۰۱", image: "⚽" },
    { id: 2, title: "ایمان زارعی در صدر مدعیان آقای گلی لیگ", body: "با پایان بازی‌های هفته اول، ایمان زارعی ستاره تهاجمی پرسپولیس با زدن ۷ گل در دیدارهای اخیر، حاکم بلامنازع رنکینگ برترین گلزنان است. سرمربی تیم ملی پرو کلابز اعلام کرده است که وی شانس بالایی برای دعوت دارد.", date: "۱۴۰۵-۰۴-۰۳", image: "👑" },
    { id: 3, title: "قوانین جدید نقل و انتقالات و ثبت قرارداد دیجیتال", body: "کمیته انضباطی لیگ اعلام کرد از این پس تمامی قراردادهای بازیکنان باید به صورت چندماهه و با ارز دیجیتال باشگاه (سکه) ثبت شود. بازیکنان می‌توانند آزادانه پیشنهادات مربیان را بررسی و قبول یا رد کنند.", date: "۱۴۰۵-۰۴-۰۴", image: "📜" }
  ],
  videos: [
    { id: 1, title: "خلاصه دربی هیجان انگیز: پرسپولیس ۳ - ۱ استقلال", duration: "05:20", views: "۱,۲۴۰ بازدید", thumbnail: "🎥" },
    { id: 2, title: "۵ گل برتر و تکنیکی هفته اول مسابقات", duration: "03:45", views: "۸۵۰ بازدید", thumbnail: "🔥" },
    { id: 3, title: "آموزش تاکتیک‌های نوین حمله در Pro Clubs (FC 26)", duration: "10:15", views: "۲,۳۰۰ بازدید", thumbnail: "💡" }
  ],
  shopItems: [
    { id: 1, name: "تاسیس باشگاه اختصاصی", price: 500, desc: "خرید لایسنس ثبت تیم جدید در لیگ برتر پرو کلابز", icon: "🏢" },
    { id: 2, name: "بسته افزایش سریع مهارت بازیکن", price: 150, desc: "افزایش ۱۰ امتیازی سرعت و شوت بازیکن در بازی", icon: "⚡" },
    { id: 3, name: "ورودی بلیت سوپرکاپ رمضان", price: 300, desc: "کسب بلیت طلایی ورود به تورنمنت حذفی جایزه نقدی", icon: "🏆" }
  ],
  userCoins: 1200,
  isPremium: false,
  activeTab: "news"
};

let state = JSON.parse(localStorage.getItem("fifa_pro_clubs_state")) || DEFAULT_STATE;

function saveState() {
  localStorage.setItem("fifa_pro_clubs_state", JSON.stringify(state));
}

let activeModal = null;
let chatOpen = false;
let chatMessages = [
  { sender: "bot", text: "سلام! به پشتیبانی لیگ پرو کلابز خوش آمدید. چگونه می‌توانم کمکتان کنم؟ ⚽", time: "۱۹:۰۵" }
];

function setTab(tabName) {
  state.activeTab = tabName;
  saveState();
  render();
}

const getTeam = (id) => state.teams.find(t => t.id == id) || { name: "تیم نامشخص", logo: "❓" };
const getPlayer = (id) => state.players.find(p => p.id == id);

// Section 2: Main Layout and Rendering Loop
function render() {
  const appContainer = document.getElementById("app");
  if (!appContainer) return;

  appContainer.innerHTML = `
    <!-- Top Navigation Bar -->
    <header class="glass-panel sticky top-0 z-40 px-4 py-3 flex items-center justify-between border-b border-gray-800">
      <div class="flex items-center gap-3">
        <span class="text-3xl">🏆</span>
        <div>
          <h1 class="text-sm md:text-base font-bold bg-gradient-to-l from-emerald-400 to-teal-300 bg-clip-text text-transparent">Pro Clubs FIFA League</h1>
          <p class="text-[10px] text-gray-400">امکانات مشابه فوت‌ماب برای لیگ پروکلابز</p>
        </div>
      </div>

      <div class="flex items-center gap-3">
        <!-- Coins -->
        <div class="flex items-center gap-1 bg-gray-900 border border-amber-500/30 px-2 md:px-3 py-1 rounded-full text-amber-400 font-bold text-xs" title="موجودی سکه شما">
          <span>🪙</span>
          <span id="user-coins-display">${state.userCoins}</span>
          <button onclick="topUpCoins()" class="ml-1 bg-amber-500 text-gray-950 font-bold text-[9px] px-1.5 py-0.5 rounded-full hover:bg-amber-400 transition" title="شارژ سکه">+ ۵۰۰</button>
        </div>

        <!-- Premium Status -->
        ${state.isPremium 
          ? `<span class="premium-gradient text-gray-950 text-[10px] font-black px-2 py-1 rounded-full shadow-lg shadow-amber-500/20 flex items-center gap-0.5">🌟 طلایی</span>`
          : `<button onclick="openPremiumModal()" class="bg-gray-800 hover:bg-gray-700 border border-amber-500/30 text-amber-400 text-[10px] px-2.5 py-1 rounded-full font-bold transition shadow-md">⭐ ارتقا</button>`
        }

        <!-- Theme Toggle -->
        <button onclick="toggleDarkMode()" class="text-xs p-1.5 rounded-full bg-gray-900 border border-gray-800 hover:bg-gray-800 transition">🌓</button>
      </div>
    </header>

    <!-- App Body (Sidebar + Content Panel) -->
    <div class="flex flex-1 overflow-hidden">
      <!-- Desktop Sidebar -->
      <aside class="hidden md:flex flex-col w-64 bg-gray-950 border-l border-gray-800 px-4 py-6 gap-1 flex-shrink-0">
        <div class="text-[10px] font-bold text-gray-500 uppercase px-3 mb-2 tracking-wider">منوی ناوبری</div>
        ${renderNavItem("news", "📰", "اخبار و رویدادها")}
        ${renderNavItem("matches", "⚽", "نتایج و بازی‌ها")}
        ${renderNavItem("standings", "📊", "جدول لیگ")}
        ${renderNavItem("bracket", "🏆", "براکت حذفی")}
        ${renderNavItem("squads", "👥", "پروفایل تیم‌ها")}
        ${renderNavItem("player_stats", "👤", "رده‌بندی و آمار فردی")}
        ${renderNavItem("contracts", "📜", "قراردادها و بازار")}
        ${renderNavItem("shop", "🛒", "شاپ ارتقا و جوایز")}

        <div class="border-t border-gray-800 my-4"></div>
        <div class="text-[10px] font-bold text-gray-500 uppercase px-3 mb-2 tracking-wider">مدیریت و ادمین</div>
        ${renderNavItem("admin", "⚙️", "پنل مدیریت لیگ")}
      </aside>

      <!-- Main Content Area -->
      <main class="flex-1 overflow-y-auto px-4 py-6 md:px-8 bg-gray-950/20">
        <div class="max-w-5xl mx-auto animate-fade-in" id="tab-content">
          ${renderTabContent()}
        </div>
      </main>
    </div>

    <!-- Mobile Bottom Nav -->
    <nav class="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-gray-950/95 backdrop-blur-md border-t border-gray-800 flex justify-around items-center z-40 px-2">
      ${renderMobileNavItem("news", "📰", "اخبار")}
      ${renderMobileNavItem("matches", "⚽", "بازی‌ها")}
      ${renderMobileNavItem("standings", "📊", "جدول")}
      ${renderMobileNavItem("bracket", "🏆", "براکت")}
      ${renderMobileNavItem("player_stats", "👤", "آمار")}
      ${renderMobileNavItem("contracts", "📜", "بازار")}
      ${renderMobileNavItem("admin", "⚙️", "پنل")}
    </nav>

    <!-- Chat Support -->
    <div class="fixed bottom-20 md:bottom-6 left-6 z-50">
      ${chatOpen ? renderChatPanel() : `<button onclick="toggleChat(true)" class="bg-emerald-600 hover:bg-emerald-500 text-white p-3 md:p-4 rounded-full shadow-2xl flex items-center justify-center transition-transform hover:scale-105 border border-emerald-500/20"><span class="text-lg">💬</span><span class="mr-2 font-bold text-xs hidden md:inline">پشتیبانی گفتینو</span></button>`}
    </div>

    <!-- Overlays -->
    <div id="modal-container">
      ${renderModal()}
    </div>
  `;
}

function renderNavItem(tab, icon, label) {
  const active = state.activeTab === tab ? "bg-emerald-950/50 border-r-4 border-emerald-500 text-emerald-400 font-bold" : "text-gray-400 hover:bg-gray-900 hover:text-gray-200";
  return `
    <button onclick="setTab('${tab}')" class="flex items-center gap-3 px-4 py-2.5 rounded-lg text-xs w-full text-right transition-all ${active}">
      <span class="text-sm">${icon}</span>
      <span>${label}</span>
    </button>
  `;
}

function renderMobileNavItem(tab, icon, label) {
  const active = state.activeTab === tab ? "text-emerald-400 font-bold" : "text-gray-400";
  return `
    <button onclick="setTab('${tab}')" class="flex flex-col items-center justify-center w-12 h-12 rounded-lg transition-all ${active}">
      <span class="text-base">${icon}</span>
      <span class="text-[9px] mt-0.5">${label}</span>
    </button>
  `;
}

function toggleDarkMode() {
  const isLight = document.documentElement.classList.contains("light");
  if (isLight) {
    document.documentElement.classList.remove("light");
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
  }
}

function topUpCoins() {
  state.userCoins += 500;
  saveState();
  render();
  showNotification("🪙 موجودی شما افزایش یافت!", "۵۰۰ سکه به حساب شما اضافه شد.");
}

function renderTabContent() {
  switch (state.activeTab) {
    case "news":
      return renderNewsTab();
    case "matches":
      return renderMatchesTab();
    case "standings":
      return renderStandingsTab();
    case "bracket":
      return renderBracketTab();
    case "squads":
      return renderSquadsTab();
    case "player_stats":
      return renderPlayerStatsTab();
    case "contracts":
      return renderContractsTab();
    case "shop":
      return renderShopTab();
    case "admin":
      return renderAdminTab();
    default:
      return renderNewsTab();
  }
}

// Section 3: Tabs Rendering Functions

function renderNewsTab() {
  return `
    <div class="mb-6">
      <h2 class="text-xl md:text-2xl font-black text-gray-100 flex items-center gap-2">📰 اخبار داغ و اطلاعیه‌های لیگ</h2>
      <p class="text-xs text-gray-400 mt-1">آخرین رویدادها، ترانسفرهای ثبت‌شده و حواشی مسابقات لیگ پرو کلابز را در اینجا دنبال کنید.</p>
    </div>

    <!-- News Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      ${state.news.map(item => `
        <div class="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl hover:border-emerald-500/30 transition-all sport-card flex flex-col justify-between">
          <div>
            <div class="h-36 bg-gray-950 flex items-center justify-center text-5xl border-b border-gray-800/80">
              ${item.image}
            </div>
            <div class="p-4">
              <div class="flex items-center justify-between text-[10px] text-gray-400 mb-2">
                <span>📅 ${item.date}</span>
                <span class="bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded font-bold">لیگ برتر</span>
              </div>
              <h3 onclick="openNewsModal(${item.id})" class="font-bold text-sm text-gray-100 hover:text-emerald-400 transition cursor-pointer mb-2 line-clamp-2">${item.title}</h3>
              <p class="text-[11px] text-gray-400 line-clamp-3 leading-relaxed mb-4">${item.body}</p>
            </div>
          </div>
          <div class="p-4 pt-0">
            <button onclick="openNewsModal(${item.id})" class="text-[11px] text-emerald-500 font-bold hover:underline flex items-center gap-1">ادامه مطلب ⬅️</button>
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Highlights and Videos -->
    <div class="mb-4">
      <h2 class="text-lg font-bold text-gray-100 flex items-center gap-2">🎬 ویدیوها و خلاصه بازی‌ها</h2>
      <p class="text-[11px] text-gray-400">تماشای زیباترین گل‌ها و خلاصه بازی‌های ثبت شده توسط مدیران تیم‌ها</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      ${state.videos.map(vid => `
        <div class="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl flex flex-col hover:border-emerald-500/30 transition-all sport-card">
          <div class="h-36 bg-gray-950 flex items-center justify-center text-4xl relative">
            <span>${vid.thumbnail}</span>
            <div class="absolute bottom-2 left-2 bg-black/80 px-2 py-0.5 rounded text-[9px] text-gray-300 font-mono">${vid.duration}</div>
            <div class="absolute inset-0 bg-black/20 hover:bg-black/0 transition cursor-pointer flex items-center justify-center">
              <span class="bg-emerald-600/90 text-white w-8 h-8 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition">▶️</span>
            </div>
          </div>
          <div class="p-4 flex-1 flex flex-col justify-between">
            <h4 class="font-bold text-xs text-gray-100 mb-1 line-clamp-2">${vid.title}</h4>
            <div class="text-[9px] text-gray-400 flex justify-between items-center mt-2 border-t border-gray-800 pt-2">
              <span>👤 ادمین لیگ</span>
              <span>👁️ ${vid.views}</span>
            </div>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderMatchesTab() {
  const playedMatches = state.matches.filter(m => m.played);
  const upcomingMatches = state.matches.filter(m => !m.played);

  return `
    <div class="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div>
        <h2 class="text-xl md:text-2xl font-black text-gray-100 flex items-center gap-2">⚽ نتایج و برنامه‌های بازی لیگ پرو کلابز</h2>
        <p class="text-xs text-gray-400 mt-1">مشاهده آخرین مسابقات برگذار شده و برنامه بازی‌های آینده لیگ برتر</p>
      </div>
      <div class="flex gap-1.5 self-start">
        <button onclick="document.getElementById('fixtures-section').scrollIntoView({behavior: 'smooth'})" class="bg-gray-900 border border-gray-800 text-[10px] px-2.5 py-1.5 rounded-lg text-emerald-400 font-bold transition">📅 بازی‌های آینده</button>
        <button onclick="document.getElementById('results-section').scrollIntoView({behavior: 'smooth'})" class="bg-gray-900 border border-gray-800 text-[10px] px-2.5 py-1.5 rounded-lg text-emerald-400 font-bold transition">✅ نتایج اخیر</button>
      </div>
    </div>

    <!-- RESULTS SECTION -->
    <div id="results-section" class="mb-8">
      <div class="text-[10px] font-black text-emerald-400 bg-emerald-950/20 border border-emerald-800/30 px-2.5 py-1.5 rounded-lg mb-4 flex items-center gap-1.5 w-max">
        <span>✅</span>
        <span>نتایج مسابقات برگزار شده</span>
      </div>
      <div class="flex flex-col gap-3">
        ${playedMatches.map(match => {
          const home = getTeam(match.homeId);
          const away = getTeam(match.awayId);
          return `
            <div onclick="openMatchModal(${match.id})" class="bg-gray-900 border border-gray-800 hover:border-emerald-500/20 px-4 py-3 rounded-2xl flex items-center justify-between shadow-md cursor-pointer transition-all hover:translate-x-[-2px]">
              <div class="text-[10px] text-gray-400 font-mono flex flex-col leading-tight">
                <span>📅 ${match.date}</span>
                <span>⏱️ ${match.time}</span>
              </div>
              <div class="flex items-center gap-2 md:gap-8 flex-1 justify-center px-2">
                <div class="flex items-center gap-2 w-28 md:w-40 justify-end text-right">
                  <span class="font-bold text-xs text-gray-100 line-clamp-1">${home.name}</span>
                  <span class="text-lg">${home.logo}</span>
                </div>
                <div class="bg-emerald-950 text-emerald-400 border border-emerald-800/40 px-2.5 py-1 rounded-full font-mono text-xs md:text-sm font-black flex items-center gap-2 min-w-16 justify-center">
                  <span>${match.homeScore}</span>
                  <span class="text-[9px] text-emerald-600 font-normal">FT</span>
                  <span>${match.awayScore}</span>
                </div>
                <div class="flex items-center gap-2 w-28 md:w-40 justify-start text-left">
                  <span class="text-lg">${away.logo}</span>
                  <span class="font-bold text-xs text-gray-100 line-clamp-1">${away.name}</span>
                </div>
              </div>
              <div class="text-[10px] text-emerald-500 font-bold flex items-center gap-0.5 whitespace-nowrap">
                <span>جزئیات</span>
                <span>📊</span>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <!-- FIXTURES SECTION -->
    <div id="fixtures-section" class="mb-8">
      <div class="text-[10px] font-black text-amber-400 bg-amber-950/20 border border-amber-800/30 px-2.5 py-1.5 rounded-lg mb-4 flex items-center gap-1.5 w-max">
        <span>⏱️</span>
        <span>برنامه بازی‌های آینده</span>
      </div>
      <div class="flex flex-col gap-3">
        ${upcomingMatches.map(match => {
          const home = getTeam(match.homeId);
          const away = getTeam(match.awayId);
          return `
            <div class="bg-gray-900 border border-gray-800 px-4 py-3 rounded-2xl flex items-center justify-between shadow-sm">
              <div class="text-[10px] text-gray-400 font-mono">
                <span>📅 ${match.date}</span>
                <span class="block text-emerald-500 font-bold mt-0.5">⏱️ ${match.time}</span>
              </div>
              <div class="flex items-center gap-2 md:gap-8 flex-1 justify-center px-2">
                <div class="flex items-center gap-2 w-28 md:w-40 justify-end text-right">
                  <span class="font-bold text-xs text-gray-100 line-clamp-1">${home.name}</span>
                  <span class="text-lg">${home.logo}</span>
                </div>
                <div class="bg-gray-800 border border-gray-700 text-gray-400 text-[10px] px-3 py-0.5 rounded-full font-mono font-bold min-w-16 text-center">
                  VS
                </div>
                <div class="flex items-center gap-2 w-28 md:w-40 justify-start text-left">
                  <span class="text-lg">${away.logo}</span>
                  <span class="font-bold text-xs text-gray-100 line-clamp-1">${away.name}</span>
                </div>
              </div>
              <div class="text-[9px] text-gray-500 font-bold whitespace-nowrap">برگزار نشده</div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderStandingsTab() {
  const sortedTeams = [...state.teams].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    const gdA = a.gf - a.ga;
    const gdB = b.gf - b.ga;
    if (gdB !== gdA) return gdB - gdA;
    return b.gf - a.gf;
  });

  return `
    <div class="mb-6">
      <h2 class="text-xl md:text-2xl font-black text-gray-100 flex items-center gap-2">📊 جدول رده‌بندی لیگ برتر Pro Clubs</h2>
      <p class="text-xs text-gray-400 mt-1">مشاهده امتیازات، وضعیت تفاضل گل و آمار کلی تیم‌های حاضر در رقابت‌ها.</p>
    </div>

    <div class="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-xl mb-6">
      <div class="overflow-x-auto">
        <table class="w-full text-right border-collapse text-xs md:text-sm">
          <thead>
            <tr class="bg-gray-950 border-b border-gray-800 text-[10px] md:text-xs font-bold text-gray-400 uppercase">
              <th class="px-3 py-3 text-center w-10">رتبه</th>
              <th class="px-3 py-3">تیم</th>
              <th class="px-3 py-3 text-center">بازی</th>
              <th class="px-3 py-3 text-center">برد</th>
              <th class="px-3 py-3 text-center">مساوی</th>
              <th class="px-3 py-3 text-center">باخت</th>
              <th class="px-3 py-3 text-center">گل زده/خورده</th>
              <th class="px-3 py-3 text-center">تفاضل</th>
              <th class="px-3 py-3 text-center font-bold text-emerald-400 w-14">امتیاز</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/60 text-gray-300">
            ${sortedTeams.map((team, index) => {
              const gd = team.gf - team.ga;
              const isTop = index === 0;
              const isBottom = index >= sortedTeams.length - 2;
              return `
                <tr class="standing-row transition cursor-pointer" onclick="openTeamModal(${team.id})">
                  <td class="px-3 py-3 text-center font-bold font-mono">
                    ${isTop 
                      ? `<span class="bg-amber-500 text-gray-950 font-black text-[10px] w-5 h-5 inline-flex items-center justify-center rounded-full shadow-lg shadow-amber-500/20">۱</span>`
                      : `<span class="${isBottom ? 'text-rose-500' : 'text-gray-400'}">${index + 1}</span>`
                    }
                  </td>
                  <td class="px-3 py-3 font-bold text-gray-100 flex items-center gap-2">
                    <span class="text-lg">${team.logo}</span>
                    <span class="line-clamp-1">${team.name}</span>
                  </td>
                  <td class="px-3 py-3 text-center font-mono">${team.played}</td>
                  <td class="px-3 py-3 text-center font-mono">${team.won}</td>
                  <td class="px-3 py-3 text-center font-mono">${team.drawn}</td>
                  <td class="px-3 py-3 text-center font-mono">${team.lost}</td>
                  <td class="px-3 py-3 text-center font-mono text-gray-400 text-[10px]">${team.gf} - ${team.ga}</td>
                  <td class="px-3 py-3 text-center font-mono ${gd > 0 ? 'text-emerald-500' : gd < 0 ? 'text-rose-500' : 'text-gray-400'}">
                    ${gd > 0 ? `+${gd}` : gd}
                  </td>
                  <td class="px-3 py-3 text-center font-bold font-mono text-emerald-400 bg-emerald-950/10">${team.points}</td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function renderBracketTab() {
  const b = state.bracket;
  return `
    <div class="mb-6">
      <h2 class="text-xl md:text-2xl font-black text-gray-100 flex items-center gap-2">🏆 نمودار و براکت جام حذفی Pro Clubs</h2>
      <p class="text-xs text-gray-400 mt-1">مشاهده مرحله‌به‌مرحله مسابقات حذفی جام رمضان به صورت زنده و گرافیکی.</p>
    </div>

    <div class="flex flex-col lg:flex-row items-stretch justify-between gap-6 overflow-x-auto py-4">

      <!-- QUARTERFINALS -->
      <div class="flex flex-col gap-4 justify-center flex-1 min-w-[200px]">
        <div class="text-[9px] font-black text-gray-500 bg-gray-900 border border-gray-800/80 px-2.5 py-1 rounded-full w-max mx-auto">یک چهارم نهایی</div>
        ${b.quarters.map(match => renderBracketMatch(match)).join('')}
      </div>

      <!-- SEMIFINALS -->
      <div class="flex flex-col gap-8 justify-center flex-1 min-w-[200px]">
        <div class="text-[9px] font-black text-emerald-400 bg-emerald-950/20 border border-emerald-800/30 px-2.5 py-1 rounded-full w-max mx-auto">نیمه نهایی</div>
        ${b.semis.map(match => renderBracketMatch(match)).join('')}
      </div>

      <!-- FINALS -->
      <div class="flex flex-col gap-4 justify-center flex-1 min-w-[200px]">
        <div class="text-[9px] font-black text-amber-400 bg-amber-950/20 border border-amber-800/30 px-2.5 py-1 rounded-full w-max mx-auto">فینال بزرگ</div>
        ${b.finals.map(match => `
          <div class="bg-gradient-to-br from-amber-950/20 to-amber-900/5 border border-amber-500/30 p-4 rounded-xl shadow-md relative">
            <div class="flex items-center justify-between mb-2 pb-1.5 border-b border-amber-500/10 text-[9px]">
              <span class="text-amber-400 font-bold">🏆 بازی فینال</span>
              <span class="text-gray-500">برگزار نشده</span>
            </div>
            <div class="flex flex-col gap-2">
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold text-gray-300 flex items-center gap-1.5">🔴 ${match.team1}</span>
                <span class="font-bold text-gray-500 font-mono">-</span>
              </div>
              <div class="flex items-center justify-between text-xs">
                <span class="font-bold text-gray-300 flex items-center gap-1.5">🔵 ${match.team2}</span>
                <span class="font-bold text-gray-500 font-mono">-</span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

    </div>
  `;
}

function renderBracketMatch(match) {
  const t1Winner = match.played && match.score1 > match.score2;
  const t2Winner = match.played && match.score2 > match.score1;
  return `
    <div class="bg-gray-900 border border-gray-800 p-3.5 rounded-xl shadow-sm">
      <div class="flex items-center justify-between mb-1.5 border-b border-gray-800 pb-1 text-[9px] text-gray-500">
        <span>⚽ بازی ${match.id}</span>
        ${match.played ? `<span class="text-emerald-500 font-bold font-mono">FT</span>` : `<span>-</span>`}
      </div>
      <div class="flex flex-col gap-1.5">
        <div class="flex items-center justify-between text-xs">
          <span class="${t1Winner ? 'text-emerald-400 font-bold' : 'text-gray-300'}">${match.team1}</span>
          <span class="font-mono font-black ${t1Winner ? 'text-emerald-400' : 'text-gray-500'}">${match.played ? match.score1 : '-'}</span>
        </div>
        <div class="flex items-center justify-between text-xs">
          <span class="${t2Winner ? 'text-emerald-400 font-bold' : 'text-gray-300'}">${match.team2}</span>
          <span class="font-mono font-black ${t2Winner ? 'text-emerald-400' : 'text-gray-500'}">${match.played ? match.score2 : '-'}</span>
        </div>
      </div>
    </div>
  `;
}

function renderSquadsTab() {
  return `
    <div class="mb-6">
      <h2 class="text-xl md:text-2xl font-black text-gray-100 flex items-center gap-2">👥 باشگاه‌های فعال در لیگ پرو</h2>
      <p class="text-xs text-gray-400 mt-1">مشاهده لیست و اطلاعات کلی باشگاه‌ها، اعضای فعال و افتخارات کسب‌شده آن‌ها.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
      ${state.teams.map(team => `
        <div onclick="openTeamModal(${team.id})" class="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-emerald-500/30 hover:translate-y-[-2px] transition-all cursor-pointer flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="text-3xl bg-gray-950 p-2.5 rounded-xl border border-gray-800">${team.logo}</span>
              <div class="text-left">
                <span class="text-[9px] text-gray-500 block">امتیاز جدول</span>
                <span class="text-emerald-400 font-mono font-black text-base">${team.points}</span>
              </div>
            </div>
            <h3 class="text-sm font-black text-gray-100 mb-1">${team.name}</h3>
            <p class="text-[10px] text-gray-500 mb-3">🏆 افتخارات: ${team.trophies.length > 0 ? team.trophies.join('، ') : 'بدون جام'}</p>
            <div class="text-[10px] text-gray-400 bg-gray-950/40 p-2.5 rounded-lg border border-gray-800/50">
              <span class="font-bold block mb-1 text-gray-300">👥 اعضا (${team.members.length} نفر):</span>
              <p class="line-clamp-1 leading-relaxed text-gray-400 text-[9px]">${team.members.join('، ')}</p>
            </div>
          </div>
          <div class="flex items-center justify-between text-[10px] text-emerald-500 font-bold border-t border-gray-800/80 pt-3 mt-3">
            <span>پروفایل کامل باشگاه ⬅️</span>
            <span class="font-mono text-[9px] text-gray-500">W: ${team.won} / D: ${team.drawn} / L: ${team.lost}</span>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderPlayerStatsTab() {
  const topScorers = [...state.players].sort((a, b) => b.goals - a.goals);
  const topAssists = [...state.players].sort((a, b) => b.assists - a.assists);
  const topRatings = [...state.players].sort((a, b) => b.rating - a.rating);

  return `
    <div class="mb-6">
      <h2 class="text-xl md:text-2xl font-black text-gray-100 flex items-center gap-2">👤 آمار فردی و پروفایل بازیکنان برتر</h2>
      <p class="text-xs text-gray-400 mt-1">مشاهده مدعیان اصلی آقای گلی، برترین پاسورها و نمرات عملکرد تایید شده.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">

      <!-- Goals -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-4 shadow-lg">
        <h3 class="text-xs font-bold text-gray-100 border-b border-gray-800 pb-2.5 mb-3 flex items-center justify-between">
          <span class="flex items-center gap-1.5">⚽ آقای گل (برترین گلزنان)</span>
          <span class="text-[10px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded font-mono">GOALS</span>
        </h3>
        <div class="flex flex-col gap-2">
          ${topScorers.map((player, idx) => `
            <div onclick="openPlayerModal(${player.id})" class="flex items-center justify-between p-2 rounded-lg hover:bg-gray-950 transition cursor-pointer">
              <div class="flex items-center gap-2">
                <span class="text-[10px] font-bold text-gray-500 font-mono w-4">${idx + 1}</span>
                <span class="text-lg bg-gray-950 p-1 rounded border border-gray-800">${player.photo}</span>
                <div>
                  <h4 class="font-bold text-[11px] text-gray-100">${player.name}</h4>
                  <span class="text-[8px] text-gray-500">${getTeam(player.teamId).name}</span>
                </div>
              </div>
              <span class="font-mono font-black text-sm text-emerald-400">${player.goals}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Assists -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-4 shadow-lg">
        <h3 class="text-xs font-bold text-gray-100 border-b border-gray-800 pb-2.5 mb-3 flex items-center justify-between">
          <span class="flex items-center gap-1.5">🎯 سلطان پاس (پاسورها)</span>
          <span class="text-[10px] bg-emerald-950 text-emerald-400 px-1.5 py-0.5 rounded font-mono">ASSISTS</span>
        </h3>
        <div class="flex flex-col gap-2">
          ${topAssists.map((player, idx) => `
            <div onclick="openPlayerModal(${player.id})" class="flex items-center justify-between p-2 rounded-lg hover:bg-gray-950 transition cursor-pointer">
              <div class="flex items-center gap-2">
                <span class="text-[10px] font-bold text-gray-500 font-mono w-4">${idx + 1}</span>
                <span class="text-lg bg-gray-950 p-1 rounded border border-gray-800">${player.photo}</span>
                <div>
                  <h4 class="font-bold text-[11px] text-gray-100">${player.name}</h4>
                  <span class="text-[8px] text-gray-500">${getTeam(player.teamId).name}</span>
                </div>
              </div>
              <span class="font-mono font-black text-sm text-teal-400">${player.assists}</span>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Rating -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-4 shadow-lg">
        <h3 class="text-xs font-bold text-gray-100 border-b border-gray-800 pb-2.5 mb-3 flex items-center justify-between">
          <span class="flex items-center gap-1.5">🌟 برترین نمرات فنی (رنکینگ)</span>
          <span class="text-[10px] bg-amber-950/40 text-amber-400 px-1.5 py-0.5 rounded font-mono">RATING</span>
        </h3>
        <div class="flex flex-col gap-2">
          ${topRatings.map((player, idx) => `
            <div onclick="openPlayerModal(${player.id})" class="flex items-center justify-between p-2 rounded-lg hover:bg-gray-950 transition cursor-pointer">
              <div class="flex items-center gap-2">
                <span class="text-[10px] font-bold text-gray-500 font-mono w-4">${idx + 1}</span>
                <span class="text-lg bg-gray-950 p-1 rounded border border-gray-800">${player.photo}</span>
                <div>
                  <h4 class="font-bold text-[11px] text-gray-100">${player.name}</h4>
                  <span class="text-[8px] text-gray-500">${getTeam(player.teamId).name}</span>
                </div>
              </div>
              <span class="font-mono font-black text-[10px] text-amber-400 bg-amber-950/40 px-1.5 py-0.5 rounded">${player.rating.toFixed(1)}</span>
            </div>
          `).join('')}
        </div>
      </div>

    </div>
  `;
}

// Section 4: Market, Shop, and Admin Console Rendering

function renderContractsTab() {
  const pending = state.contracts.filter(c => c.status === "pending");
  const signed = state.contracts.filter(c => c.status === "signed");

  return `
    <div class="mb-6">
      <h2 class="text-xl md:text-2xl font-black text-gray-100 flex items-center gap-2">📜 بازار نقل و انتقالات و مدیریت قراردادها</h2>
      <p class="text-xs text-gray-400 mt-1">مشاهده قراردادهای امضا شده، پیشنهادات فعال مربیان به بازیکنان، و ثبت رسمی ترانسفرها.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Offers in Negotiation -->
      <div class="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-lg">
        <h3 class="text-sm font-bold text-gray-100 border-b border-gray-800 pb-2.5 mb-3 flex items-center gap-2">
          <span>📬 پیشنهادات قرارداد در انتظار امضا</span>
          <span class="bg-amber-950 text-amber-400 text-[10px] px-2 py-0.5 rounded-full font-mono">${pending.length}</span>
        </h3>

        <div class="flex flex-col gap-3">
          ${pending.length === 0 ? '<p class="text-gray-500 text-xs text-center py-6">هیچ پیشنهاد فعالی در انتظار امضا نیست.</p>' : ''}
          ${pending.map(con => `
            <div class="bg-gray-950 border border-gray-800 rounded-xl p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <span class="text-[9px] bg-amber-950 text-amber-400 font-bold px-1.5 py-0.5 rounded">در انتظار بررسی</span>
                <h4 class="font-bold text-xs text-gray-100 mt-1.5">پیشنهاد از باشگاه: ${con.managerTeam}</h4>
                <p class="text-[11px] text-gray-400 mt-0.5">بازیکن هدف: <span class="text-emerald-400 font-bold">${con.playerName}</span></p>
                <div class="flex gap-3 text-[9px] text-gray-500 mt-2 font-mono">
                  <span>📅 مدت: ${con.months} ماه</span>
                  <span class="text-amber-400 font-bold">🪙 دستمزد: ${con.salary} سکه</span>
                </div>
              </div>
              <div class="flex gap-1.5 self-start md:self-center">
                <button onclick="acceptContract(${con.id})" class="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px] px-3 py-1.5 rounded-lg transition">✅ قبول</button>
                <button onclick="rejectContract(${con.id})" class="bg-rose-900/50 hover:bg-rose-900 text-rose-200 border border-rose-800 text-[10px] px-3 py-1.5 rounded-lg transition">❌ رد</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Sign Contract Logs -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-lg">
        <h3 class="text-sm font-bold text-gray-100 border-b border-gray-800 pb-2.5 mb-3 flex items-center gap-2">
          <span>🔔 آخرین نقل و انتقالات رسمی</span>
          <span class="bg-emerald-950 text-emerald-400 text-[10px] px-2 py-0.5 rounded-full font-mono">${signed.length}</span>
        </h3>

        <div class="flex flex-col gap-2">
          ${signed.length === 0 ? '<p class="text-gray-500 text-xs text-center py-6">هنوز ترانسفر رسمی ثبت نشده است.</p>' : ''}
          ${signed.map(con => `
            <div class="bg-gray-950 border border-gray-800/55 p-2.5 rounded-xl flex items-center gap-2">
              <span class="text-xl">✍️</span>
              <div class="leading-relaxed">
                <h4 class="font-bold text-[10px] text-gray-200">قرارداد رسمی امضا شد</h4>
                <p class="text-[9px] text-gray-400 mt-0.5">بازیکن <span class="text-emerald-400 font-bold">${con.playerName}</span> به مدت <span class="font-bold">${con.months} ماه</span> به تیم <span class="text-gray-200 font-bold">${con.managerTeam}</span> پیوست!</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderShopTab() {
  return `
    <div class="mb-6">
      <h2 class="text-xl md:text-2xl font-black text-gray-100 flex items-center gap-2">🛒 فروشگاه دیجیتال و ارتقای لیگ (Premium Shop)</h2>
      <p class="text-xs text-gray-400 mt-1">از سکه‌های خود برای ارتقای مهارت‌های بازیکن، ثبت رسمی باشگاه یا تهیه اشتراک استفاده کنید.</p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      ${state.shopItems.map(item => `
        <div class="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-lg hover:border-amber-500/30 hover:translate-y-[-2px] transition-all flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between mb-3">
              <span class="text-3xl bg-gray-950 p-2 rounded-xl border border-gray-800">${item.icon}</span>
              <span class="bg-amber-950/50 text-amber-400 font-mono font-black text-[11px] border border-amber-800/30 px-2 py-0.5 rounded-full">🪙 ${item.price} سکه</span>
            </div>
            <h3 class="text-sm font-bold text-gray-100 mb-1.5">${item.name}</h3>
            <p class="text-[11px] text-gray-400 leading-relaxed mb-4">${item.desc}</p>
          </div>

          <button onclick="buyShopItem(${item.id})" class="w-full bg-amber-500 text-gray-950 font-black text-[10px] py-2 rounded-xl hover:bg-amber-400 transition shadow-lg shadow-amber-500/10 flex items-center justify-center gap-1">
            <span>🛒</span>
            <span>خرید و فعال‌سازی فوری</span>
          </button>
        </div>
      `).join('')}
    </div>

    ${!state.isPremium ? `
      <div class="bg-gradient-to-r from-amber-950/40 via-amber-900/10 to-amber-950/40 border border-amber-500/30 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl relative overflow-hidden">
        <div class="z-10">
          <span class="bg-amber-500 text-gray-950 font-black text-[9px] px-2 py-0.5 rounded-full uppercase">SPECIAL</span>
          <h3 class="text-base font-black text-amber-400 mt-2 flex items-center gap-1.5">⭐ خرید اشتراک طلایی برای استفاده کامل از تمامی امکانات</h3>
          <p class="text-[11px] text-gray-300 mt-0.5 leading-relaxed max-w-xl">با خرید یکبار اشتراک طلایی، دسترسی کامل به چت گفتینو، پنل مربیان، بازار قراردادها و ثبت نام تورنمنت‌ها داشته باشید.</p>
        </div>
        <button onclick="openPremiumModal()" class="z-10 bg-amber-500 hover:bg-amber-400 text-gray-950 font-black text-[10px] px-4 py-2.5 rounded-xl transition shadow-lg shadow-amber-500/20 whitespace-nowrap">🌟 فعالسازی اشتراک طلایی</button>
      </div>
    ` : `
      <div class="bg-emerald-950/20 border border-emerald-800/30 rounded-2xl p-5 text-center shadow-lg">
        <span class="text-2xl block mb-1">🌟</span>
        <h3 class="font-bold text-emerald-400 text-xs">اشتراک طلایی شما فعال است</h3>
        <p class="text-[10px] text-gray-400 mt-0.5">از تمامی امکانات، پشتیبانی گفتینو، فروشگاه و پنل نقل و انتقالات لذت ببرید.</p>
      </div>
    `}
  `;
}

function renderAdminTab() {
  return `
    <div class="mb-6">
      <h2 class="text-xl md:text-2xl font-black text-gray-100 flex items-center gap-2">⚙️ پنل مدیریت لیگ پرو کلابز (Admin Console)</h2>
      <p class="text-xs text-gray-400 mt-1">مخصوص مدیران و ادمین‌های لیگ جهت وارد کردن نتایج مسابقات، ساخت تیم‌های جدید و ایجاد حاشیه در اخبار.</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

      <!-- FORM 1: Add Match Result -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-lg">
        <h3 class="text-sm font-bold text-gray-100 border-b border-gray-800 pb-2.5 mb-3.5 flex items-center gap-1">
          <span>📝 ثبت فوری نتیجه بازی</span>
        </h3>

        <form onsubmit="handleAdminAddMatch(event)" class="space-y-3.5">
          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[10px] text-gray-400 mb-1">میزبان</label>
              <select id="admin-home-id" class="w-full bg-gray-950 border border-gray-800 rounded-lg p-2 text-xs text-gray-300">
                ${state.teams.map(t => `<option value="${t.id}">${t.logo} ${t.name}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-[10px] text-gray-400 mb-1">مهمان</label>
              <select id="admin-away-id" class="w-full bg-gray-950 border border-gray-800 rounded-lg p-2 text-xs text-gray-300">
                ${state.teams.map(t => `<option value="${t.id}">${t.logo} ${t.name}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[10px] text-gray-400 mb-1">گل میزبان</label>
              <input type="number" id="admin-home-score" min="0" value="0" class="w-full bg-gray-950 border border-gray-800 rounded-lg p-1.5 text-xs font-mono text-center text-gray-300">
            </div>
            <div>
              <label class="block text-[10px] text-gray-400 mb-1">گل مهمان</label>
              <input type="number" id="admin-away-score" min="0" value="0" class="w-full bg-gray-950 border border-gray-800 rounded-lg p-1.5 text-xs font-mono text-center text-gray-300">
            </div>
          </div>

          <div>
            <label class="block text-[10px] text-gray-400 mb-1">ستاره گلزن بازی</label>
            <select id="admin-scorer-id" class="w-full bg-gray-950 border border-gray-800 rounded-lg p-2 text-xs text-gray-300">
              <option value="">بدون گلزن مشخص (یا گل به خودی)</option>
              ${state.players.map(p => `<option value="${p.id}">${p.name} (${getTeam(p.teamId).name})</option>`).join('')}
            </select>
          </div>

          <div>
            <label class="block text-[10px] text-gray-400 mb-1">اسکرین‌شات تأییدیه بازی (مدرک)</label>
            <input type="file" disabled class="w-full bg-gray-950 border border-gray-800 rounded-lg p-1.5 text-[9px] text-gray-500">
            <span class="text-[9px] text-emerald-500 block">ℹ️ تأیید خودکار اسکرین‌شات آمار فوت‌ماب بر روی این نسخه شبیه‌ساز فعال است.</span>
          </div>

          <button type="submit" class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 rounded-xl transition">💾 ثبت و اعمال تغییرات روی جدول</button>
        </form>
      </div>

      <!-- FORM 2: Send Transfer Contract -->
      <div class="bg-gray-900 border border-gray-800 rounded-2xl p-5 shadow-lg">
        <h3 class="text-sm font-bold text-gray-100 border-b border-gray-800 pb-2.5 mb-3.5 flex items-center gap-1">
          <span>📜 ارسال پیشنهاد قرارداد به بازیکن</span>
        </h3>

        <form onsubmit="handleAdminAddContract(event)" class="space-y-3.5">
          <div>
            <label class="block text-[10px] text-gray-400 mb-1">باشگاه خریدار</label>
            <select id="contract-team" class="w-full bg-gray-950 border border-gray-800 rounded-lg p-2 text-xs text-gray-300">
              ${state.teams.map(t => `<option value="${t.name}">${t.logo} ${t.name}</option>`).join('')}
            </select>
          </div>

          <div>
            <label class="block text-[10px] text-gray-400 mb-1">بازیکن هدف</label>
            <select id="contract-player" class="w-full bg-gray-950 border border-gray-800 rounded-lg p-2 text-xs text-gray-300">
              ${state.players.map(p => `<option value="${p.name}">${p.name} (${getTeam(p.teamId).name})</option>`).join('')}
            </select>
          </div>

          <div class="grid grid-cols-2 gap-3">
            <div>
              <label class="block text-[10px] text-gray-400 mb-1">مدت قرارداد (ماه)</label>
              <input type="number" id="contract-months" min="1" max="24" value="6" class="w-full bg-gray-950 border border-gray-800 rounded-lg p-1.5 text-xs text-gray-300">
            </div>
            <div>
              <label class="block text-[10px] text-gray-400 mb-1">حقوق پیشنهادی (سکه)</label>
              <input type="number" id="contract-salary" min="100" max="10000" value="1500" class="w-full bg-gray-950 border border-gray-800 rounded-lg p-1.5 text-xs text-gray-300">
            </div>
          </div>

          <button type="submit" class="w-full bg-amber-500 hover:bg-amber-400 text-gray-950 font-black text-xs py-2 rounded-xl transition">📬 ارسال پیشنهاد قرارداد دیجیتال</button>
        </form>
      </div>

    </div>
  `;
}

function handleAdminAddMatch(e) {
  e.preventDefault();
  const homeId = parseInt(document.getElementById("admin-home-id").value);
  const awayId = parseInt(document.getElementById("admin-away-id").value);
  const homeScore = parseInt(document.getElementById("admin-home-score").value);
  const awayScore = parseInt(document.getElementById("admin-away-score").value);
  const scorerId = document.getElementById("admin-scorer-id").value;

  if (homeId === awayId) {
    showNotification("❌ خطای ادمین", "یک تیم نمی‌تواند با خودش بازی کند!");
    return;
  }

  const newMatchId = 100 + state.matches.length + 1;
  const newMatch = {
    id: newMatchId,
    homeId,
    awayId,
    homeScore,
    awayScore,
    date: "۱۴۰۵-۰۴-۰۸",
    time: "۲۰:۰۰",
    played: true,
    scorers: [],
    screenshot: "demo_screenshot.jpg"
  };

  if (scorerId) {
    const pl = getPlayer(parseInt(scorerId));
    if (pl) {
      newMatch.scorers.push({
        name: pl.name,
        team: pl.teamId === homeId ? "home" : "away",
        min: 45
      });
      pl.goals += homeScore > 0 ? homeScore : 1;
      pl.weeklyStats.push(8.8);
      pl.rating = pl.weeklyStats.reduce((a, b) => a + b, 0) / pl.weeklyStats.length;
    }
  }

  const homeTeam = state.teams.find(t => t.id === homeId);
  const awayTeam = state.teams.find(t => t.id === awayId);

  homeTeam.played += 1;
  awayTeam.played += 1;
  homeTeam.gf += homeScore;
  homeTeam.ga += awayScore;
  awayTeam.gf += awayScore;
  awayTeam.ga += homeScore;

  if (homeScore > awayScore) {
    homeTeam.won += 1;
    homeTeam.points += 3;
    awayTeam.lost += 1;
  } else if (homeScore < awayScore) {
    awayTeam.won += 1;
    awayTeam.points += 3;
    homeTeam.lost += 1;
  } else {
    homeTeam.drawn += 1;
    homeTeam.points += 1;
    awayTeam.drawn += 1;
    awayTeam.points += 1;
  }

  state.matches.unshift(newMatch);
  saveState();
  render();
  showNotification("✅ نتیجه با موفقیت ثبت شد", "جدول امتیازات و آمار بازیکنان در لحظه بروزرسانی شد!");
}

function handleAdminAddContract(e) {
  e.preventDefault();
  const team = document.getElementById("contract-team").value;
  const player = document.getElementById("contract-player").value;
  const months = parseInt(document.getElementById("contract-months").value);
  const salary = parseInt(document.getElementById("contract-salary").value);

  const newCon = {
    id: state.contracts.length + 1,
    managerTeam: team,
    playerName: player,
    months,
    salary,
    status: "pending"
  };

  state.contracts.unshift(newCon);
  saveState();
  render();
  showNotification("📬 پیشنهاد ارسال شد", `قرارداد دیجیتالی با موفقیت برای بازیکن ${player} ارسال گردید.`);
}

function acceptContract(id) {
  if (!state.isPremium) {
    openPremiumModal();
    return;
  }
  const con = state.contracts.find(c => c.id === id);
  if (con) {
    con.status = "signed";
    state.userCoins += con.salary;

    const team = state.teams.find(t => t.name === con.managerTeam);
    const player = state.players.find(p => p.name === con.playerName);
    if (team && player) {
      const oldTeam = state.teams.find(t => t.id === player.teamId);
      if (oldTeam) {
        oldTeam.members = oldTeam.members.filter(m => !m.includes(player.name));
      }
      player.teamId = team.id;
      team.members.push(player.name);
    }

    saveState();
    render();
    showNotification("✍️ قرارداد با موفقیت امضا شد", `شما رسماً به تیم ${con.managerTeam} پیوستید و ${con.salary} سکه پیش‌پرداخت گرفتید!`);
  }
}

function rejectContract(id) {
  if (!state.isPremium) {
    openPremiumModal();
    return;
  }
  state.contracts = state.contracts.filter(c => c.id !== id);
  saveState();
  render();
  showNotification("❌ پیشنهاد رد شد", "پیشنهاد مربی را رد کردید و به بازار بازگشتید.");
}

function buyShopItem(id) {
  if (!state.isPremium) {
    openPremiumModal();
    return;
  }
  const item = state.shopItems.find(s => s.id === id);
  if (item) {
    if (state.userCoins >= item.price) {
      state.userCoins -= item.price;
      if (item.id === 2) {
        const pl = state.players.find(p => p.id === 1);
        if (pl) {
          pl.rating += 0.5;
          pl.weeklyStats.push(9.5);
          pl.rating = pl.weeklyStats.reduce((a, b) => a + b, 0) / pl.weeklyStats.length;
        }
      }
      saveState();
      render();
      showNotification("🛒 خرید موفقیت‌آمیز بود", `آیتم ${item.name} با موفقیت خریداری و فعال شد.`);
    } else {
      showNotification("❌ موجودی ناکافی", "سکه کافی برای خرید این آیتم ندارید. ابتدا موجودی خود را شارژ کنید!");
    }
  }
}

// Section 5: Overlays, Chat Goftegu, and Bootstrap Startup

function openNewsModal(id) {
  const newsItem = state.news.find(n => n.id === id);
  if (newsItem) {
    activeModal = { type: "news", data: newsItem };
    render();
  }
}

function openMatchModal(id) {
  const match = state.matches.find(m => m.id === id);
  if (match) {
    activeModal = { type: "match", data: match };
    render();
  }
}

function openPlayerModal(id) {
  const player = state.players.find(p => p.id === id);
  if (player) {
    activeModal = { type: "player", data: player };
    render();
  }
}

function openTeamModal(id) {
  const team = state.teams.find(t => t.id === id);
  if (team) {
    activeModal = { type: "team", data: team };
    render();
  }
}

function openPremiumModal() {
  activeModal = { type: "premium" };
  render();
}

function closeModal() {
  activeModal = null;
  render();
}

function renderModal() {
  if (!activeModal) return "";

  const containerClasses = "fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in";

  if (activeModal.type === "news") {
    const item = activeModal.data;
    return `
      <div class="${containerClasses}">
        <div class="bg-gray-900 border border-gray-800 rounded-3xl max-w-lg w-full p-6 text-right relative">
          <button onclick="closeModal()" class="absolute top-4 left-4 text-gray-400 hover:text-white text-base">✖️</button>
          <span class="text-4xl block mb-3 text-center">${item.image}</span>
          <h3 class="text-lg font-black text-gray-100 mb-1">${item.title}</h3>
          <span class="text-[10px] text-gray-500 block mb-3">📅 تاریخ انتشار: ${item.date}</span>
          <p class="text-xs text-gray-300 leading-relaxed max-h-48 overflow-y-auto mb-5 pl-2">${item.body}</p>
          <button onclick="closeModal()" class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 rounded-xl transition">بستن پنجره</button>
        </div>
      </div>
    `;
  }

  if (activeModal.type === "match") {
    const match = activeModal.data;
    const home = getTeam(match.homeId);
    const away = getTeam(match.awayId);
    return `
      <div class="${containerClasses}">
        <div class="bg-gray-900 border border-gray-800 rounded-3xl max-w-md w-full p-6 text-right relative">
          <button onclick="closeModal()" class="absolute top-4 left-4 text-gray-400 hover:text-white text-base">✖️</button>

          <h3 class="text-center font-bold text-xs text-gray-400 mb-4">📊 جزئیات مسابقه پرو کلابز</h3>

          <div class="flex items-center justify-around bg-gray-950 p-4 rounded-xl border border-gray-800/80 mb-4">
            <div class="text-center">
              <span class="text-3xl block mb-1">${home.logo}</span>
              <span class="font-bold text-xs text-gray-100">${home.name}</span>
            </div>
            <div class="text-center">
              <span class="text-xl font-mono font-black text-emerald-400">${match.homeScore} - ${match.awayScore}</span>
              <span class="text-[9px] text-gray-500 block mt-0.5">پایان بازی</span>
            </div>
            <div class="text-center">
              <span class="text-3xl block mb-1">${away.logo}</span>
              <span class="font-bold text-xs text-gray-100">${away.name}</span>
            </div>
          </div>

          <div class="mb-4">
            <h4 class="font-bold text-[10px] text-gray-400 mb-1.5 border-b border-gray-800 pb-1 flex items-center gap-1">⚽ گلزنان:</h4>
            ${match.scorers && match.scorers.length > 0 
              ? match.scorers.map(s => `
                  <div class="flex items-center justify-between py-1 text-xs">
                    <span class="text-gray-300 font-bold">${s.name}</span>
                    <span class="text-gray-500 font-mono text-[9px]">${s.min}' (${s.team === 'home' ? 'میزبان' : 'مهمان'})</span>
                  </div>
                `).join('')
              : `<p class="text-gray-500 text-[10px] py-1">اطلاعات گلزنان ثبت نشده یا بازی بدون گل پایان یافته است.</p>`
            }
          </div>

          <div class="mb-5 bg-gray-950 p-3 rounded-xl border border-gray-800 flex items-center gap-3">
            <span class="text-2xl">📸</span>
            <div>
              <h4 class="font-bold text-[10px] text-gray-200">اسکرین‌شات آمار تأیید شده</h4>
              <p class="text-[9px] text-gray-500 mt-0.5">تصویر آمار نهایی بازی از FotMob برای تایید در لیگ ثبت شده است.</p>
              <button onclick="alert('نمایش اسکرین‌شات تأییدیه بازی در نسخه آزمایشی')" class="text-emerald-500 text-[9px] font-bold mt-1 block hover:underline">🔍 مشاهده عکس بازی</button>
            </div>
          </div>

          <button onclick="closeModal()" class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 rounded-xl transition">فهمیدم</button>
        </div>
      </div>
    `;
  }

  if (activeModal.type === "player") {
    const pl = activeModal.data;
    const team = getTeam(pl.teamId);

    const svgWidth = 350;
    const svgHeight = 70;
    const padding = 8;
    const stepX = (svgWidth - padding * 2) / (pl.weeklyStats.length - 1 || 1);

    const points = pl.weeklyStats.map((val, idx) => {
      const x = padding + idx * stepX;
      const y = svgHeight - padding - ((val - 5) / 5) * (svgHeight - padding * 2);
      return `${x},${y}`;
    }).join(' ');

    return `
      <div class="${containerClasses}">
        <div class="bg-gray-900 border border-gray-800 rounded-3xl max-w-sm w-full p-5 text-right relative shadow-2xl">
          <button onclick="closeModal()" class="absolute top-4 left-4 text-gray-400 hover:text-white text-base">✖️</button>

          <div class="flex items-center gap-3 mb-4">
            <span class="text-4xl bg-gray-950 p-3 rounded-2xl border border-gray-800">${pl.photo}</span>
            <div>
              <span class="text-[9px] bg-emerald-950 text-emerald-400 font-bold px-2 py-0.5 rounded-full uppercase">${pl.position}</span>
              <h3 class="text-base font-black text-gray-100 mt-1">${pl.name}</h3>
              <p class="text-xs text-gray-400 mt-0.5">عضو باشگاه: <span class="text-gray-200 font-bold">${team.name}</span></p>
            </div>
          </div>

          <div class="grid grid-cols-4 gap-2 bg-gray-950 p-3 rounded-xl border border-gray-800/80 mb-4 text-center font-mono">
            <div>
              <span class="text-[9px] text-gray-500 block mb-0.5">گل</span>
              <span class="text-emerald-400 font-bold text-sm">${pl.goals}</span>
            </div>
            <div>
              <span class="text-[9px] text-gray-500 block mb-0.5">پاس</span>
              <span class="text-teal-400 font-bold text-sm">${pl.assists}</span>
            </div>
            <div>
              <span class="text-[9px] text-gray-500 block mb-0.5">کلین</span>
              <span class="text-gray-300 font-bold text-sm">${pl.cleanSheets}</span>
            </div>
            <div>
              <span class="text-[9px] text-gray-500 block mb-0.5">نمره</span>
              <span class="text-amber-400 font-bold text-sm">${pl.rating.toFixed(1)}</span>
            </div>
          </div>

          <div class="mb-5">
            <h4 class="font-bold text-[10px] text-gray-400 mb-2 flex justify-between items-center">
              <span>📈 روند عملکرد و نمرات بازیکن (۵ بازی اخیر):</span>
              <span class="text-[9px] text-amber-500 font-mono">میانگین: ${pl.rating.toFixed(2)}</span>
            </h4>
            <div class="bg-gray-950 border border-gray-800 p-2 rounded-xl flex flex-col items-center">
              <svg viewBox="0 0 ${svgWidth} ${svgHeight}" class="w-full h-16 overflow-visible text-emerald-400">
                <polyline fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${points}" />
                ${pl.weeklyStats.map((val, idx) => {
                  const x = padding + idx * stepX;
                  const y = svgHeight - padding - ((val - 5) / 5) * (svgHeight - padding * 2);
                  return `
                    <circle cx="${x}" cy="${y}" r="3.5" fill="#fbbf24" stroke="#111827" stroke-width="1.2" />
                    <text x="${x}" y="${y - 6}" font-size="7.5" fill="#9ca3af" text-anchor="middle" font-weight="bold" font-family="sans-serif">${val.toFixed(1)}</text>
                  `;
                }).join('')}
              </svg>
            </div>
          </div>

          <button onclick="closeModal()" class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 rounded-xl transition">بستن پنجره</button>
        </div>
      </div>
    `;
  }

  if (activeModal.type === "team") {
    const team = activeModal.data;
    return `
      <div class="${containerClasses}">
        <div class="bg-gray-900 border border-gray-800 rounded-3xl max-w-sm w-full p-5 text-right relative shadow-2xl">
          <button onclick="closeModal()" class="absolute top-4 left-4 text-gray-400 hover:text-white text-base">✖️</button>

          <div class="flex items-center gap-3 mb-4">
            <span class="text-4xl bg-gray-950 p-3 rounded-2xl border border-gray-800">${team.logo}</span>
            <div>
              <h3 class="text-base font-black text-gray-100">${team.name}</h3>
              <span class="text-[10px] text-gray-400 block">فصل جاری: برد: ${team.won} / مساوی: ${team.drawn} / باخت: ${team.lost}</span>
            </div>
          </div>

          <div class="grid grid-cols-2 gap-3 mb-4">
            <div class="bg-gray-950 p-3 rounded-xl border border-gray-800 text-center">
              <span class="text-[9px] text-gray-500 block">امتیاز کلاب</span>
              <span class="text-emerald-400 font-mono font-bold text-lg">${team.points}</span>
            </div>
            <div class="bg-gray-950 p-3 rounded-xl border border-gray-800 text-center">
              <span class="text-[9px] text-gray-500 block">تعداد اعضا</span>
              <span class="text-teal-400 font-mono font-bold text-lg">${team.members.length} نفر</span>
            </div>
          </div>

          <div class="mb-4">
            <h4 class="font-bold text-[10px] text-gray-400 mb-1.5 border-b border-gray-800 pb-1">👥 اعضای کلاب:</h4>
            <div class="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
              ${team.members.map(m => `
                <span class="bg-gray-950 border border-gray-800 px-2 py-1 rounded text-[10px] text-gray-300">👤 ${m}</span>
              `).join('')}
            </div>
          </div>

          <div class="mb-5">
            <h4 class="font-bold text-[10px] text-gray-400 mb-1 border-b border-gray-800 pb-1">🏆 افتخارات:</h4>
            ${team.trophies.length > 0 
              ? team.trophies.map(t => `<div class="text-[10px] text-amber-400 font-bold py-0.5">🌟 ${t}</div>`).join('')
              : `<p class="text-gray-500 text-[10px] py-0.5">بدون جام ثبت شده.</p>`
            }
          </div>

          <button onclick="closeModal()" class="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2 rounded-xl transition">تایید و بازگشت</button>
        </div>
      </div>
    `;
  }

  if (activeModal.type === "premium") {
    return `
      <div class="${containerClasses}">
        <div class="bg-gray-900 border border-amber-500/30 rounded-3xl max-w-xs w-full p-5 text-center relative shadow-2xl">
          <button onclick="closeModal()" class="absolute top-4 left-4 text-gray-400 hover:text-white text-base">✖️</button>

          <span class="text-4xl block mb-3 animate-bounce">🌟</span>
          <h3 class="text-base font-black bg-gradient-to-r from-amber-400 to-amber-200 bg-clip-text text-transparent mb-1">پرداخت اشتراک طلایی</h3>
          <p class="text-[10px] text-gray-300 leading-relaxed mb-4">برای دسترسی به بازار قراردادها، شاپ سکه و پشتیبانی اختصاصی، اشتراک را فعال کنید.</p>

          <div class="bg-amber-950/40 border border-amber-500/20 rounded-xl p-3 mb-4 font-mono">
            <span class="text-[9px] text-amber-500 block mb-0.5">هزینه فعال‌سازی همیشگی</span>
            <span class="text-base font-bold text-amber-400">۴۹,۰۰۰ تومان</span>
          </div>

          <div class="flex flex-col gap-2">
            <button onclick="simulateSuccessfulPayment()" class="w-full bg-amber-500 hover:bg-amber-400 text-gray-950 font-black text-xs py-2.5 rounded-xl transition shadow-lg shadow-amber-500/10">💳 پرداخت و تایید (شبیه‌ساز زرین‌پال)</button>
            <button onclick="closeModal()" class="w-full bg-gray-950 border border-gray-800 text-gray-400 text-[10px] py-2 rounded-xl hover:text-white transition">انصراف</button>
          </div>
        </div>
      </div>
    `;
  }

  return "";
}

function simulateSuccessfulPayment() {
  state.isPremium = true;
  state.userCoins += 1000;
  saveState();
  closeModal();
  showNotification("🌟 حساب شما پرمیوم شد!", "بخش‌های بازار نقل و انتقالات، افزایش سریع مهارت و پشتیبانی طلایی گفتینو باز شدند. +۱۰۰۰ سکه هدیه دریافت کردید!");
}

function showNotification(title, message) {
  const notif = document.createElement("div");
  notif.className = "fixed bottom-20 md:bottom-6 right-6 bg-gray-900 border-2 border-emerald-500/40 p-4 rounded-2xl shadow-2xl z-50 text-right animate-fade-in max-w-xs";
  notif.innerHTML = `
    <h4 class="font-bold text-xs text-emerald-400 flex items-center gap-1.5 mb-0.5">🔔 ${title}</h4>
    <p class="text-[10px] text-gray-300 leading-relaxed">${message}</p>
  `;
  document.body.appendChild(notif);
  setTimeout(() => {
    notif.style.opacity = '0';
    notif.style.transform = 'translateY(10px)';
    notif.style.transition = 'all 0.4s ease';
    setTimeout(() => notif.remove(), 400);
  }, 4000);
}

function toggleChat(open) {
  chatOpen = open;
  render();
}

function handleSendChatMessage(e) {
  e.preventDefault();
  const input = document.getElementById("chat-input");
  if (!input || !input.value.trim()) return;

  const text = input.value.trim();
  chatMessages.push({ sender: "user", text, time: "۱۹:۰۶" });
  input.value = "";
  render();

  setTimeout(() => {
    let reply = "ببخشید، من یک ربات پاسخگوی خودکار هستم. برای مشکلات ثبت نام به ادمین لیگ پیام دهید!";
    if (text.includes("سکه") || text.includes("شارژ")) {
      reply = "🪙 برای دریافت سکه می‌توانید دکمه '+ ۵۰۰' در بالای صفحه را بفشارید یا حساب خود را به اشتراک طلایی ارتقا دهید.";
    } else if (text.includes("قرارداد") || text.includes("ترانسفر")) {
      reply = "📜 مربیان لیگ می‌توانند پیشنهادات قرارداد را از پنل ادمین ارسال کنند. بازیکنان با داشتن اشتراک طلایی می‌توانند آن را بررسی و قبول کنند.";
    } else if (text.includes("سلام") || text.includes("درود")) {
      reply = "سلام بازیکن عزیز! به پشتیبانی گفتینوی لیگ پرو کلابز خوش آمدید. چطور می‌توانم در مورد لیگ پرو کلابز کمکتان کنم؟ ⚽";
    } else if (text.includes("پرمیوم") || text.includes("پریمیوم") || text.includes("اشتراک")) {
      reply = "🌟 اشتراک طلایی به شما اجازه می‌دهد تا بازیکن خود را تمرین دهید، تیم خود را بسازید و جوایز نقدی دریافت کنید.";
    }
    chatMessages.push({ sender: "bot", text: reply, time: "۱۹:۰۶" });
    render();

    const box = document.getElementById("chat-messages-box");
    if (box) box.scrollTop = box.scrollHeight;
  }, 1200);
}

function renderChatPanel() {
  return `
    <div class="bg-gray-900 border-2 border-emerald-500/30 rounded-3xl shadow-2xl w-72 h-[350px] flex flex-col overflow-hidden animate-fade-in relative text-right">
      <div class="bg-emerald-600 p-3 text-white flex justify-between items-center">
        <div class="flex items-center gap-1.5">
          <span class="w-2 h-2 bg-green-400 rounded-full animate-ping"></span>
          <div>
            <h4 class="font-bold text-[11px]">پشتیبانی گفتینو (شبیه‌ساز)</h4>
            <p class="text-[8px] text-emerald-100">پاسخگوی خودکار فعال است</p>
          </div>
        </div>
        <button onclick="toggleChat(false)" class="text-white hover:text-gray-200">✖️</button>
      </div>

      <div id="chat-messages-box" class="flex-1 overflow-y-auto p-3 space-y-2.5 flex flex-col">
        ${chatMessages.map(m => `
          <div class="max-w-[75%] rounded-2xl p-2.5 text-[11px] leading-relaxed ${m.sender === 'bot' ? 'bg-gray-800 text-gray-200 self-start' : 'bg-emerald-600 text-white self-end'}">
            <p>${m.text}</p>
            <span class="text-[8px] opacity-60 block text-left mt-0.5 font-mono">${m.time}</span>
          </div>
        `).join('')}
      </div>

      <form onsubmit="handleSendChatMessage(event)" class="border-t border-gray-800 p-2 flex gap-1 bg-gray-950">
        <input type="text" id="chat-input" placeholder="اینجا بنویسید..." class="flex-1 bg-gray-900 border border-gray-800 rounded-xl px-2.5 py-1.5 text-xs text-gray-300 focus:outline-none focus:border-emerald-500">
        <button type="submit" class="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-2.5 py-1.5 rounded-xl transition">ارسال</button>
      </form>
    </div>
  `;
}

// INITIAL STARTUP CALL
render();
