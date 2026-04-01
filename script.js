const API_KEY = "43960b1034d75c5ca7994ba5ad444702";
const API_URL = "https://api.themoviedb.org/3/movie/now_playing";
const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
const TMDB_DETAIL_BASE = "https://www.themoviedb.org/movie";

const landingEl = document.getElementById("landing");
const appShellEl = document.getElementById("appShell");
const enterButtonEl = document.getElementById("enterButton");

const grid = document.getElementById("movieGrid");
const statusEl = document.getElementById("status");
const loadingHintEl = document.getElementById("loadingHint");
const errorBoxEl = document.getElementById("errorBox");

const movieHeroEl = document.getElementById("movieHero");
const movieSectionEl = document.getElementById("movieSection");
const partnerPageEl = document.getElementById("partnerPage");

const partnerMenuEl = document.getElementById("partnerMenu");
const movieMenuEl = document.getElementById("movieMenu");
const bookingMenuEl = document.getElementById("bookingMenu");
const loginMenuEl = document.getElementById("loginMenu");

const loginModalEl = document.getElementById("loginModal");
const loginModalOverlayEl = document.getElementById("loginModalOverlay");
const loginModalCloseEl = document.getElementById("loginModalClose");
const loginFormEl = document.getElementById("loginForm");

const brandTextEl = document.getElementById("brandText");
const appBrandTextEl = document.getElementById("appBrandText");
const landingMiniTextEl = document.getElementById("landingMiniText");
const landingBadgeEl = document.getElementById("landingBadge");
const landingTitleEl = document.getElementById("landingTitle");
const landingDescEl = document.getElementById("landingDesc");

const movieHeroBadgeEl = document.getElementById("movieHeroBadge");
const movieHeroTitleEl = document.getElementById("movieHeroTitle");
const movieHeroDescEl = document.getElementById("movieHeroDesc");

const partnerHeroBadgeEl = document.getElementById("partnerHeroBadge");
const partnerHeroTitleEl = document.getElementById("partnerHeroTitle");
const partnerHeroDescEl = document.getElementById("partnerHeroDesc");

const loginModalBadgeEl = document.getElementById("loginModalBadge");
const loginModalTitleEl = document.getElementById("loginModalTitle");
const loginModalDescEl = document.getElementById("loginModalDesc");
const loginIdLabelEl = document.getElementById("loginIdLabel");
const loginPasswordLabelEl = document.getElementById("loginPasswordLabel");
const loginSubmitTextEl = document.getElementById("loginSubmitText");

const loginIdInputEl = document.getElementById("loginId");
const loginPasswordInputEl = document.getElementById("loginPassword");

const langButtonEls = document.querySelectorAll(".langButton");

const translations = {
  ko: {
    htmlLang: "ko",
    dir: "ltr",
    brand: "하나시네마",
    landingMiniText: "NOW PLAYING EXPERIENCE",
    landingBadge: "WELCOME",
    landingTitle:
      '평생을 함께 하는 무비파트너<br /><span class="brandHighlight" id="landingBrandHighlight">하나시네마</span>입니다.',
    landingDesc: "차분하고 세련된 화면에서 최신 상영 영화 정보를 한눈에 확인해보세요.",
    enterButton: "입장하기",

    partnerMenu: "하나제휴",
    movieMenu: "현재상영작",
    bookingMenu: "예매하기",
    loginMenu: "로그인",

    movieHeroBadge: "NOW PLAYING",
    movieHeroTitle: "현재 상영작 안내",
    movieHeroDesc: "최신 상영 영화 정보를 한눈에 확인해보세요.",

    partnerHeroBadge: "HANA PARTNERSHIP",
    partnerHeroTitle: "하나제휴 혜택 안내",
    partnerHeroDesc:
      "하나시네마에서 제공하는 제휴 할인 정보를 확인해보세요. 결제 수단이나 인증 방식에 따라 다양한 혜택을 이용하실 수 있습니다.",

    loginModalBadge: "LOGIN",
    loginModalTitle: "하나시네마 로그인",
    loginModalDesc: "아이디와 비밀번호를 입력해주세요.",
    loginIdLabel: "아이디",
    loginIdPlaceholder: "아이디를 입력하세요",
    loginPasswordLabel: "비밀번호",
    loginPasswordPlaceholder: "비밀번호를 입력하세요",
    loginSubmitText: "로그인",

    statusLoading: "불러오는 중...",
    statusError: "조회에 실패했습니다",
    statusEmpty: "표시할 영화가 없습니다",
    statusPartner: "제휴 혜택 안내를 확인하세요",
    statusMovieCount: (count) => `현재 ${count}편의 영화를 확인할 수 있습니다`,
    releaseDateLabel: "개봉일",
    detailAction: "상세보기",
    emptyGrid: "현재 표시할 영화가 없습니다.",
    bookingAlert: "예매 기능은 아직 준비 중입니다.",
    loginRequired: "아이디와 비밀번호를 모두 입력해주세요.",
    loginReady: (id) => `${id}님, 로그인 기능은 아직 연결 전입니다.`,

    partnerBadge1: "제휴 01",
    partnerTitle1: "나라사랑카드 사용 할인",
    partnerDesc1: "나라사랑카드로 영화 티켓을 결제하는 고객에게 특별 할인 혜택을 제공합니다.",
    partnerList1_1: "온라인 예매 및 현장 결제 모두 적용 가능",
    partnerList1_2: "1일 1회, 월 최대 4회 할인",
    partnerList1_3: "특별관 및 일부 기획전은 제외될 수 있음",

    partnerBadge2: "제휴 02",
    partnerTitle2: "하나금융그룹 임직원 할인",
    partnerDesc2:
      "하나금융그룹 임직원 인증 시 영화 관람과 일부 매점 상품에 대한 우대 혜택을 제공합니다.",
    partnerList2_1: "사내 인증 또는 지정 코드 확인 필요",
    partnerList2_2: "본인 포함 동반 1인까지 적용 가능",
    partnerList2_3: "지점 및 시기별 운영 정책에 따라 달라질 수 있음",

    partnerBadge3: "제휴 03",
    partnerTitle3: "하나고등학교 학생증 할인",
    partnerDesc3: "하나고등학교 학생증을 제시하면 청소년 관람 할인 혜택을 받을 수 있습니다.",
    partnerList3_1: "학생증 실물 또는 모바일 인증 필요",
    partnerList3_2: "본인 1인에 한해 적용 가능",
    partnerList3_3: "시험기간 및 방학 시즌 추가 혜택 운영 가능",

    partnerBenefitLabel: "혜택 예시",
    partnerValue1: "일반관 티켓 2,000원 할인",
    partnerValue2: "영화 3,000원 할인, 콤보 10% 할인",
    partnerValue3: "청소년 티켓 1,500원 할인",
    partnerNoticeTitle: "이용 안내",
    partnerNoticeDesc:
      "제휴 혜택은 내부 정책에 따라 변경될 수 있으며, 중복 할인은 제한될 수 있습니다. 정확한 적용 여부는 예매 단계 또는 현장 매표소에서 확인해주세요."
  },

  en: {
    htmlLang: "en",
    dir: "ltr",
    brand: "Hana Cinema",
    landingMiniText: "NOW PLAYING EXPERIENCE",
    landingBadge: "WELCOME",
    landingTitle:
      'Your lifelong movie partner<br /><span class="brandHighlight" id="landingBrandHighlight">Hana Cinema</span>.',
    landingDesc: "Browse the latest movies now playing in a calm and refined interface.",
    enterButton: "Enter",

    partnerMenu: "Partners",
    movieMenu: "Now Playing",
    bookingMenu: "Booking",
    loginMenu: "Login",

    movieHeroBadge: "NOW PLAYING",
    movieHeroTitle: "Now Playing",
    movieHeroDesc: "Check the latest movies at a glance.",

    partnerHeroBadge: "HANA PARTNERSHIP",
    partnerHeroTitle: "Partner Benefits",
    partnerHeroDesc:
      "Check the partnership discounts offered by Hana Cinema. Different benefits may apply depending on payment method or verification type.",

    loginModalBadge: "LOGIN",
    loginModalTitle: "Hana Cinema Login",
    loginModalDesc: "Please enter your ID and password.",
    loginIdLabel: "ID",
    loginIdPlaceholder: "Enter your ID",
    loginPasswordLabel: "Password",
    loginPasswordPlaceholder: "Enter your password",
    loginSubmitText: "Login",

    statusLoading: "Loading...",
    statusError: "Failed to load",
    statusEmpty: "No movies available",
    statusPartner: "Check partner benefits",
    statusMovieCount: (count) => `${count} movies are currently available`,
    releaseDateLabel: "Release Date",
    detailAction: "View Details",
    emptyGrid: "There are no movies to display right now.",
    bookingAlert: "Booking is not connected yet.",
    loginRequired: "Please enter both ID and password.",
    loginReady: (id) => `${id}, the login feature is not connected yet.`,

    partnerBadge1: "Partner 01",
    partnerTitle1: "Military Card Discount",
    partnerDesc1: "Special discounts are available for customers paying with the Korea Military Service Card.",
    partnerList1_1: "Available for online booking and on-site payment",
    partnerList1_2: "Once per day, up to 4 times per month",
    partnerList1_3: "Special halls and selected events may be excluded",

    partnerBadge2: "Partner 02",
    partnerTitle2: "Hana Financial Group Employee Discount",
    partnerDesc2: "Employees of Hana Financial Group can receive benefits on movie tickets and selected concession items.",
    partnerList2_1: "Employee verification or a designated code is required",
    partnerList2_2: "Valid for the employee and one companion",
    partnerList2_3: "May vary by branch and season",

    partnerBadge3: "Partner 03",
    partnerTitle3: "Hana High School Student ID Discount",
    partnerDesc3: "Students presenting a Hana High School ID can receive a youth ticket discount.",
    partnerList3_1: "Physical or mobile student ID required",
    partnerList3_2: "Valid for one person only",
    partnerList3_3: "Additional seasonal benefits may apply",

    partnerBenefitLabel: "Benefit Example",
    partnerValue1: "2,000 KRW off regular tickets",
    partnerValue2: "3,000 KRW off tickets, 10% off combo",
    partnerValue3: "1,500 KRW off youth tickets",
    partnerNoticeTitle: "Notice",
    partnerNoticeDesc:
      "Partnership benefits may change according to internal policy, and duplicate discounts may be restricted. Please check the exact eligibility during booking or at the ticket counter."
  },

  ja: {
    htmlLang: "ja",
    dir: "ltr",
    brand: "ハナシネマ",
    landingMiniText: "NOW PLAYING EXPERIENCE",
    landingBadge: "WELCOME",
    landingTitle:
      '一生の映画パートナー<br /><span class="brandHighlight" id="landingBrandHighlight">ハナシネマ</span>です。',
    landingDesc: "落ち着いた洗練された画面で最新上映作品をひと目で確認できます。",
    enterButton: "入場する",

    partnerMenu: "提携特典",
    movieMenu: "上映中",
    bookingMenu: "予約",
    loginMenu: "ログイン",

    movieHeroBadge: "NOW PLAYING",
    movieHeroTitle: "上映中の作品案内",
    movieHeroDesc: "最新上映作品をひと目で確認できます。",

    partnerHeroBadge: "HANA PARTNERSHIP",
    partnerHeroTitle: "提携特典のご案内",
    partnerHeroDesc:
      "ハナシネマで提供する提携割引情報をご確認ください。決済方法や認証方法に応じて様々な特典をご利用いただけます。",

    loginModalBadge: "LOGIN",
    loginModalTitle: "ハナシネマ ログイン",
    loginModalDesc: "IDとパスワードを入力してください。",
    loginIdLabel: "ID",
    loginIdPlaceholder: "IDを入力してください",
    loginPasswordLabel: "パスワード",
    loginPasswordPlaceholder: "パスワードを入力してください",
    loginSubmitText: "ログイン",

    statusLoading: "読み込み中...",
    statusError: "読み込みに失敗しました",
    statusEmpty: "表示できる作品がありません",
    statusPartner: "提携特典をご確認ください",
    statusMovieCount: (count) => `現在 ${count} 本の映画を確認できます`,
    releaseDateLabel: "公開日",
    detailAction: "詳細を見る",
    emptyGrid: "現在表示できる映画がありません。",
    bookingAlert: "予約機能はまだ接続されていません。",
    loginRequired: "IDとパスワードを入力してください。",
    loginReady: (id) => `${id} さん、ログイン機能はまだ接続されていません。`,

    partnerBadge1: "提携 01",
    partnerTitle1: "国民の力カード割引",
    partnerDesc1: "国民の力カードで映画チケットを決済するお客様に特別割引をご提供します。",
    partnerList1_1: "オンライン予約・現地決済の両方に適用可能",
    partnerList1_2: "1日1回、月最大4回まで割引",
    partnerList1_3: "特別館や一部企画展は除外される場合があります",

    partnerBadge2: "提携 02",
    partnerTitle2: "ハナ金融グループ社員割引",
    partnerDesc2: "ハナ金融グループ社員認証時、映画鑑賞と一部売店商品に優待特典を提供します。",
    partnerList2_1: "社内認証または指定コードの確認が必要",
    partnerList2_2: "本人を含め同伴1名まで適用可能",
    partnerList2_3: "支店や時期により運営方針が異なる場合があります",

    partnerBadge3: "提携 03",
    partnerTitle3: "ハナ高校 学生証割引",
    partnerDesc3: "ハナ高校の学生証を提示すると青少年観覧割引を受けられます。",
    partnerList3_1: "学生証の実物またはモバイル認証が必要",
    partnerList3_2: "本人1名のみ適用可能",
    partnerList3_3: "試験期間や休暇シーズンに追加特典がある場合があります",

    partnerBenefitLabel: "特典例",
    partnerValue1: "一般館チケット 2,000ウォン割引",
    partnerValue2: "映画 3,000ウォン割引、コンボ 10%割引",
    partnerValue3: "青少年チケット 1,500ウォン割引",
    partnerNoticeTitle: "ご利用案内",
    partnerNoticeDesc:
      "提携特典は内部方針により変更される場合があり、重複割引は制限されることがあります。正確な適用可否は予約段階または窓口でご確認ください。"
  },

  ar: {
    htmlLang: "ar",
    dir: "rtl",
    brand: "هانا سينما",
    landingMiniText: "تجربة الأفلام المعروضة الآن",
    landingBadge: "مرحبًا",
    landingTitle:
      'شريكك السينمائي مدى الحياة<br /><span class="brandHighlight" id="landingBrandHighlight">هانا سينما</span>',
    landingDesc: "تصفح أحدث الأفلام المعروضة الآن من خلال واجهة هادئة وأنيقة.",
    enterButton: "الدخول",

    partnerMenu: "الشراكات",
    movieMenu: "الأفلام الحالية",
    bookingMenu: "الحجز",
    loginMenu: "تسجيل الدخول",

    movieHeroBadge: "NOW PLAYING",
    movieHeroTitle: "الأفلام المعروضة حاليًا",
    movieHeroDesc: "اطّلع على أحدث الأفلام المعروضة بنظرة واحدة.",

    partnerHeroBadge: "HANA PARTNERSHIP",
    partnerHeroTitle: "مزايا الشراكة",
    partnerHeroDesc:
      "اطّلع على الخصومات والشراكات التي تقدمها هانا سينما. قد تختلف المزايا حسب وسيلة الدفع أو طريقة التحقق.",

    loginModalBadge: "LOGIN",
    loginModalTitle: "تسجيل الدخول إلى هانا سينما",
    loginModalDesc: "يرجى إدخال اسم المستخدم وكلمة المرور.",
    loginIdLabel: "اسم المستخدم",
    loginIdPlaceholder: "أدخل اسم المستخدم",
    loginPasswordLabel: "كلمة المرور",
    loginPasswordPlaceholder: "أدخل كلمة المرور",
    loginSubmitText: "تسجيل الدخول",

    statusLoading: "جارٍ التحميل...",
    statusError: "فشل التحميل",
    statusEmpty: "لا توجد أفلام متاحة",
    statusPartner: "اطّلع على مزايا الشراكة",
    statusMovieCount: (count) => `يمكنك الآن الاطلاع على ${count} فيلمًا`,
    releaseDateLabel: "تاريخ الإصدار",
    detailAction: "عرض التفاصيل",
    emptyGrid: "لا توجد أفلام معروضة حاليًا.",
    bookingAlert: "ميزة الحجز غير متصلة بعد.",
    loginRequired: "يرجى إدخال اسم المستخدم وكلمة المرور.",
    loginReady: (id) => `${id}، ميزة تسجيل الدخول غير متصلة بعد.`,

    partnerBadge1: "شراكة 01",
    partnerTitle1: "خصم بطاقة نارا سارانغ",
    partnerDesc1: "يتم تقديم خصم خاص للعملاء الذين يدفعون تذاكر السينما باستخدام بطاقة نارا سارانغ.",
    partnerList1_1: "متاح للحجز عبر الإنترنت والدفع في الموقع",
    partnerList1_2: "مرة واحدة يوميًا وبحد أقصى 4 مرات شهريًا",
    partnerList1_3: "قد تُستثنى القاعات الخاصة وبعض الفعاليات",

    partnerBadge2: "شراكة 02",
    partnerTitle2: "خصم موظفي مجموعة هانا المالية",
    partnerDesc2: "عند التحقق من موظفي مجموعة هانا المالية، تتوفر مزايا على التذاكر وبعض منتجات الكشك.",
    partnerList2_1: "مطلوب تحقق داخلي أو رمز مخصص",
    partnerList2_2: "يسري على الموظف ومرافق واحد",
    partnerList2_3: "قد تختلف السياسة حسب الفرع والموسم",

    partnerBadge3: "شراكة 03",
    partnerTitle3: "خصم بطاقة طالب مدرسة هانا الثانوية",
    partnerDesc3: "يمكن للطلاب الذين يبرزون بطاقة مدرسة هانا الثانوية الحصول على خصم تذاكر الشباب.",
    partnerList3_1: "مطلوب بطاقة طالب فعلية أو رقمية",
    partnerList3_2: "يسري على شخص واحد فقط",
    partnerList3_3: "قد تتوفر مزايا إضافية خلال مواسم الاختبارات والعطلات",

    partnerBenefitLabel: "مثال على الميزة",
    partnerValue1: "خصم 2000 وون على التذكرة العادية",
    partnerValue2: "خصم 3000 وون على الفيلم و10٪ على الكومبو",
    partnerValue3: "خصم 1500 وون على تذكرة الشباب",
    partnerNoticeTitle: "ملاحظة",
    partnerNoticeDesc:
      "قد تتغير مزايا الشراكة وفقًا للسياسات الداخلية، وقد تكون الخصومات المزدوجة محدودة. يرجى التحقق من إمكانية التطبيق أثناء الحجز أو عند شباك التذاكر."
  }
};

const apiLanguageMap = {
  ko: "ko-KR",
  en: "en-US",
  ja: "ja-JP",
  ar: "ar-SA"
};

let currentLanguage = "ko";
let currentMovies = [];
let currentView = "movies";
let currentStatusMode = "idle";

function t(key, ...args) {
  const pack = translations[currentLanguage] || translations.ko;
  const value = pack[key];

  if (typeof value === "function") {
    return value(...args);
  }

  return value ?? key;
}

function setButtonActive(lang) {
  langButtonEls.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === lang);
  });
}

function applyStaticTranslations() {
  if (brandTextEl) brandTextEl.textContent = t("brand");
  if (appBrandTextEl) appBrandTextEl.textContent = t("brand");
  if (landingMiniTextEl) landingMiniTextEl.textContent = t("landingMiniText");
  if (landingBadgeEl) landingBadgeEl.textContent = t("landingBadge");
  if (landingTitleEl) landingTitleEl.innerHTML = t("landingTitle");
  if (landingDescEl) landingDescEl.textContent = t("landingDesc");
  if (enterButtonEl) enterButtonEl.textContent = t("enterButton");

  if (partnerMenuEl) partnerMenuEl.textContent = t("partnerMenu");
  if (movieMenuEl) movieMenuEl.textContent = t("movieMenu");
  if (bookingMenuEl) bookingMenuEl.textContent = t("bookingMenu");
  if (loginMenuEl) loginMenuEl.textContent = t("loginMenu");

  if (movieHeroBadgeEl) movieHeroBadgeEl.textContent = t("movieHeroBadge");
  if (movieHeroTitleEl) movieHeroTitleEl.textContent = t("movieHeroTitle");
  if (movieHeroDescEl) movieHeroDescEl.textContent = t("movieHeroDesc");

  if (partnerHeroBadgeEl) partnerHeroBadgeEl.textContent = t("partnerHeroBadge");
  if (partnerHeroTitleEl) partnerHeroTitleEl.textContent = t("partnerHeroTitle");
  if (partnerHeroDescEl) partnerHeroDescEl.textContent = t("partnerHeroDesc");

  if (loginModalBadgeEl) loginModalBadgeEl.textContent = t("loginModalBadge");
  if (loginModalTitleEl) loginModalTitleEl.textContent = t("loginModalTitle");
  if (loginModalDescEl) loginModalDescEl.textContent = t("loginModalDesc");
  if (loginIdLabelEl) loginIdLabelEl.textContent = t("loginIdLabel");
  if (loginPasswordLabelEl) loginPasswordLabelEl.textContent = t("loginPasswordLabel");
  if (loginSubmitTextEl) loginSubmitTextEl.textContent = t("loginSubmitText");

  if (loginIdInputEl) loginIdInputEl.placeholder = t("loginIdPlaceholder");
  if (loginPasswordInputEl) loginPasswordInputEl.placeholder = t("loginPasswordPlaceholder");

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = t(key);
  });
}

function updateStatusText() {
  if (!statusEl) return;

  if (currentView === "partner") {
    statusEl.textContent = t("statusPartner");
    return;
  }

  if (currentStatusMode === "loading") {
    statusEl.textContent = t("statusLoading");
    return;
  }

  if (currentStatusMode === "error") {
    statusEl.textContent = t("statusError");
    return;
  }

  if (currentStatusMode === "empty") {
    statusEl.textContent = t("statusEmpty");
    return;
  }

  if (currentMovies.length > 0) {
    statusEl.textContent = t("statusMovieCount", currentMovies.length);
    return;
  }

  statusEl.textContent = t("statusLoading");
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (char) => {
    const map = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };
    return map[char];
  });
}

function formatReleaseDate(dateStr) {
  if (!dateStr) {
    return "-";
  }

  try {
    const date = new Date(`${dateStr}T00:00:00`);

    if (Number.isNaN(date.getTime())) {
      return dateStr;
    }

    return new Intl.DateTimeFormat(document.documentElement.lang || "ko-KR", {
      year: "numeric",
      month: "long",
      day: "numeric"
    }).format(date);
  } catch {
    return dateStr;
  }
}

function createFallbackPoster(title) {
  return (
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="500" height="750">
        <rect width="100%" height="100%" fill="#eef5f3"/>
        <text
          x="50%"
          y="50%"
          dominant-baseline="middle"
          text-anchor="middle"
          font-size="22"
          fill="#5f7d76"
        >
          ${escapeHtml(title)}
        </text>
      </svg>
    `)
  );
}

function makeSkeletonCard() {
  const card = document.createElement("div");
  card.className = "card skeleton";
  return card;
}

function setLoadingState() {
  currentStatusMode = "loading";
  updateStatusText();

  if (errorBoxEl) {
    errorBoxEl.hidden = true;
    errorBoxEl.textContent = "";
  }

  if (loadingHintEl) {
    loadingHintEl.hidden = false;
    loadingHintEl.textContent = t("statusLoading");
  }

  if (!grid) return;

  grid.innerHTML = "";
  for (let i = 0; i < 12; i += 1) {
    grid.appendChild(makeSkeletonCard());
  }
}

function showError(message) {
  currentStatusMode = "error";
  updateStatusText();

  if (loadingHintEl) {
    loadingHintEl.hidden = true;
  }

  if (errorBoxEl) {
    errorBoxEl.hidden = false;
    errorBoxEl.textContent = message || t("statusError");
  }
}

function showEmptyState() {
  currentStatusMode = "empty";
  updateStatusText();

  if (!grid) return;

  grid.innerHTML = "";

  if (loadingHintEl) {
    loadingHintEl.hidden = true;
  }

  const emptyBox = document.createElement("div");
  emptyBox.className = "loadingHint";
  emptyBox.textContent = t("emptyGrid");
  grid.appendChild(emptyBox);
}

function createMovieCard(movie) {
  const title = movie.title || movie.name || "Untitled";
  const releaseDateText = formatReleaseDate(movie.release_date);
  const posterSrc = movie.poster_path
    ? `${IMAGE_BASE}${movie.poster_path}`
    : createFallbackPoster(title);

  const card = document.createElement("article");
  card.className = "card";

  const link = document.createElement("a");
  link.href = `${TMDB_DETAIL_BASE}/${movie.id}`;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.className = "cardLink";
  link.setAttribute("aria-label", `${title} 상세 페이지로 이동`);

  const img = document.createElement("img");
  img.className = "poster";
  img.src = posterSrc;
  img.alt = `${title} 포스터`;
  img.loading = "lazy";
  img.decoding = "async";

  const body = document.createElement("div");
  body.className = "cardBody";

  const h3 = document.createElement("h3");
  h3.className = "title";
  h3.textContent = title;

  const meta = document.createElement("div");
  meta.className = "meta";

  const label = document.createElement("span");
  label.className = "metaLabel";
  label.textContent = t("releaseDateLabel");

  const value = document.createElement("span");
  value.className = "metaValue";
  value.textContent = releaseDateText;

  const action = document.createElement("div");
  action.className = "cardAction";
  action.textContent = t("detailAction");

  meta.appendChild(label);
  meta.appendChild(value);

  body.appendChild(h3);
  body.appendChild(meta);
  body.appendChild(action);

  link.appendChild(img);
  link.appendChild(body);
  card.appendChild(link);

  return card;
}

function renderMovies(movies) {
  if (!grid) return;

  currentMovies = Array.isArray(movies) ? movies : [];
  grid.innerHTML = "";

  if (currentMovies.length === 0) {
    showEmptyState();
    return;
  }

  const fragment = document.createDocumentFragment();

  currentMovies.forEach((movie) => {
    fragment.appendChild(createMovieCard(movie));
  });

  grid.appendChild(fragment);

  if (loadingHintEl) {
    loadingHintEl.hidden = true;
  }

  currentStatusMode = "success";
  updateStatusText();
}

function rerenderCurrentGrid() {
  if (currentView === "movies" && currentMovies.length > 0) {
    renderMovies(currentMovies);
  } else {
    updateStatusText();
  }
}

function applyLanguage(lang) {
  const pack = translations[lang];
  if (!pack) return;

  currentLanguage = lang;
  document.documentElement.lang = pack.htmlLang;
  document.documentElement.dir = pack.dir;

  applyStaticTranslations();
  updateStatusText();
  rerenderCurrentGrid();
  setButtonActive(lang);
}

async function fetchNowPlaying({ page = 1, lang = currentLanguage } = {}) {
  setLoadingState();

  const apiLang = apiLanguageMap[lang] || "ko-KR";

  const url =
    `${API_URL}?api_key=${encodeURIComponent(API_KEY)}` +
    `&language=${encodeURIComponent(apiLang)}` +
    `&page=${encodeURIComponent(page)}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      throw new Error(
        `영화 정보를 불러오지 못했습니다. (${response.status} ${response.statusText})${
          errorText ? ` - ${errorText}` : ""
        }`
      );
    }

    const data = await response.json();
    renderMovies(data.results);
  } catch (error) {
    showError(error?.message || "영화 정보를 불러오지 못했습니다.");
  }
}

function enterCinema() {
  if (landingEl) {
    landingEl.classList.add("is-hidden");
  }

  if (appShellEl) {
    appShellEl.classList.remove("is-hidden");
  }

  showMoviePage(false);

  window.scrollTo({
    top: 0,
    behavior: "auto"
  });
}

function showMoviePage(shouldScroll = true) {
  currentView = "movies";

  if (movieHeroEl) {
    movieHeroEl.classList.remove("is-hidden");
  }

  if (movieSectionEl) {
    movieSectionEl.classList.remove("is-hidden");
  }

  if (partnerPageEl) {
    partnerPageEl.classList.add("is-hidden");
  }

  updateStatusText();

  if (shouldScroll) {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }
}

function showPartnerPage() {
  currentView = "partner";

  if (movieHeroEl) {
    movieHeroEl.classList.add("is-hidden");
  }

  if (movieSectionEl) {
    movieSectionEl.classList.add("is-hidden");
  }

  if (partnerPageEl) {
    partnerPageEl.classList.remove("is-hidden");
  }

  updateStatusText();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function openLoginModal() {
  if (!loginModalEl) return;
  loginModalEl.hidden = false;
  document.body.classList.add("modal-open");
}

function closeLoginModal() {
  if (!loginModalEl) return;
  loginModalEl.hidden = true;
  document.body.classList.remove("modal-open");
}

function bindEvents() {
  langButtonEls.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedLang = button.dataset.lang;
      applyLanguage(selectedLang);
      fetchNowPlaying({ page: 1, lang: selectedLang });
    });
  });

  enterButtonEl?.addEventListener("click", enterCinema);

  partnerMenuEl?.addEventListener("click", (event) => {
    event.preventDefault();
    showPartnerPage();
  });

  movieMenuEl?.addEventListener("click", (event) => {
    event.preventDefault();
    showMoviePage();
  });

  bookingMenuEl?.addEventListener("click", (event) => {
    event.preventDefault();
    alert(t("bookingAlert"));
  });

  loginMenuEl?.addEventListener("click", (event) => {
    event.preventDefault();
    openLoginModal();
  });

  loginModalOverlayEl?.addEventListener("click", closeLoginModal);
  loginModalCloseEl?.addEventListener("click", closeLoginModal);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && loginModalEl && !loginModalEl.hidden) {
      closeLoginModal();
    }
  });

  loginFormEl?.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(loginFormEl);
    const loginId = String(formData.get("loginId") || "").trim();
    const loginPassword = String(formData.get("loginPassword") || "").trim();

    if (!loginId || !loginPassword) {
      alert(t("loginRequired"));
      return;
    }

    alert(t("loginReady", loginId));
    closeLoginModal();
    loginFormEl.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  bindEvents();
  applyLanguage("ko");
  fetchNowPlaying({ page: 1, lang: "ko" });
});