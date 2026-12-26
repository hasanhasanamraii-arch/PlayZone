const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const app = $('#app');
const screen = $('.screen');
const welcomePanel = $('.welcome-panel');
const gamesSection = $('.games-section');
const bottomNav = $('.bottom-nav');

const view = document.createElement('div');
view.id = 'view';
view.hidden = true;
screen.insertBefore(view, bottomNav);

const modalRoot = document.createElement('div');
modalRoot.id = 'modalRoot';
app.appendChild(modalRoot);

const coinDisplay = $('.coin-display');
const profileAvatar = $('.topbar .avatar');

if (coinDisplay) coinDisplay.id = 'walletOpen';
if (profileAvatar) profileAvatar.id = 'profileOpen';

// ===============================
// تنظیمات تصاویر آواتار
// ===============================

const DEFAULT_AVATAR = 'cutepanda';

function setAvatarImage(img, id) {
  if (!img || !id) return;

  const extensions = ['.png', '.PNG', '.webp', '.jpg', '.jpeg', ''];
  let index = 0;

  img.onerror = () => {
    index++;

    if (index >= extensions.length) {
      img.onerror = null;
      img.style.visibility = 'hidden';
      return;
    }

    img.src = `/assets/${id}${extensions[index]}`;
  };

  img.style.visibility = 'visible';
  img.src = `/assets/${id}${extensions[0]}`;
}

const catalog = {
  avatars: [
    ['ahoo','آهو',0],
    ['angelgirl','فرشته کوچک',500],
    ['angelwoman','فرشته',900],
    ['bigdragon','اژدهای عظیم',1500],
    ['bludragon','اژدهای آبی',1200],
    ['cutedragon','اژدهای بامزه',0],
    ['cutepanda','پاندای بامزه',0],
    ['cutepangooan','پنگوئن بامزه',0],
    ['cuterobat','ربات کوچولو',0],
    ['cutewoman','دختر دوست‌داشتنی',600],
    ['devilboy','پسر شیطون',700],
    ['fazanavardboy','فضانورد',1000],
    ['fireboy','پسر آتشین',900],
    ['galaxyboy','پسر کهکشانی',1200],
    ['galaxyboy2','جنگجوی کهکشان',1400],
    ['galaxydragon','اژدهای کهکشانی',1800],
    ['galaxywoman','دختر کهکشانی',1300],
    ['goldsayborg','سایبورگ طلایی',2000],
    ['goldwoman','بانوی طلایی',1700],
    ['greeneyscat','گربه سبزچشم',500],
    ['greenwoman','بانوی سبزپوش',900],
    ['icebear','خرس یخی',800],
    ['iceboy','پسر یخی',900],
    ['icefire','یخ و آتش',1600],
    ['icewolf','گرگ یخی',1200],
    ['joghd','جغد دانا',500],
    ['khargoosh','خرگوش',0],
    ['kingwolf','گرگ پادشاه',1800],
    ['lion','شیر',1000],
    ['mokey','میمون',0],
    ['ninjaboy','نینجای سایه',1100],
    ['ninjacat','گربه نینجا',1000],
    ['palangperpule','پلنگ بنفش',1300],
    ['pinkninja','نینجای صورتی',1000],
    ['princes','شاهزاده',1200],
    ['redfox','روباه سرخ',800],
    ['redshahin','شاهین سرخ',1400],
    ['redwoman','بانوی سرخ‌پوش',1100],
    ['rockman','مرد سنگی',1500],
    ['shahingirl','دختر شاهین',1000],
    ['watchwoman','بانوی نگهبان',1200],
    ['witchboy','جادوگر جوان',900],
    ['witchwoman','جادوگر',1300],
    ['wolfblueys','گرگ آبی',1000],
    ['zeusman','زئوس',2000]
  ].map(([id, name, price]) => ({
    id,
    name,
    image: `${id}.png`,
    price
  })),

  frames: [
    ['crystal','کریستال',800],
    ['flowergreen','گل سبز',500],
    ['galaxy','کهکشانی',1200],
    ['goldshahin','شاهین طلایی',1500],
    ['king','پادشاه',1000],
    ['icedevil','شیطان یخی',1000],
    ['iceking','پادشاه یخی',1500],
    ['lion2','شیر سلطنتی',1300],
    ['parvane','پروانه',600],
    ['pinkbull','گاو صورتی',700],
    ['pinkheart','قلب صورتی',500],
    ['redflower','گل سرخ',600],
    ['robot','ربات',900],
    ['samooraii','سامورایی',1200],
    ['witch','جادوگر',1000],
    ['yoonicorn','تک‌شاخ',900]
  ].map(([id, name, price]) => ({
    id: `frame_${id}`,
    name,
    image: `${id}.png`,
    price
  })),

  effects: [
    ['نئون','💠',450],
    ['برقی','⚡',650],
    ['درخشان','✨',800]
  ].map((x,i) => ({
    id:`ef${i}`,
    name:x[0],
    icon:x[1],
    price:x[2]
  })),

  themes: [
    ['اقیانوس','🌊',600],
    ['کهکشانی','🌌',900],
    ['غروب','🌅',700]
  ].map((x,i) => ({
    id:`th${i}`,
    name:x[0],
    icon:x[1],
    price:x[2]
  }))
};

// ===============================
// بازی‌ها
// ===============================

const games = {
  ludo: {
    name:'منچ',
    icon:'🎲',
    players:'۲ تا ۴ نفر',
    rules:[
      'هر بازیکن چهار مهره دارد و باید همه مهره‌ها را از خانه شروع تا مسیر پایانی برساند.',
      'برای وارد کردن مهره به مسیر، باید ۶ بیاورید. با آوردن ۶ یک نوبت اضافه دارید.',
      'اگر روی خانه مهره حریف فرود بیایید، مهره او به خانه شروع برمی‌گردد؛ خانه‌های امن استثنا هستند.',
      'هر مهره با رسیدن دقیق به خانه پایان کامل می‌شود. اولین بازیکنی که هر چهار مهره را برساند برنده است.'
    ]
  },

  hokm: {
    name:'حکم',
    icon:'🃏',
    players:'۴ نفر، دو تیم دونفره',
    rules:[
      'با یک دسته ۵۲تایی و چهار بازیکن انجام می‌شود؛ یارها روبه‌روی هم می‌نشینند.',
      'حاکم پس از دیدن پنج کارت اول، خال حکم را انتخاب می‌کند. سپس کارت‌ها کامل می‌شوند.',
      'بازیکن باید از خال شروع‌شده بازی کند؛ اگر نداشت می‌تواند هر کارتی بیندازد.',
      'بالاترین کارت از خال شروع برنده است، مگر حکم بازی شده باشد که بالاترین حکم دست را می‌برد.',
      'تیمی که زودتر ۷ دست از ۱۳ دست را ببرد، آن دور را می‌برد.'
    ]
  },

  uno: {
    name:'اونو',
    icon:'🟥',
    players:'۲ تا ۴ نفر',
    rules:[
      'به هر بازیکن ۷ کارت بدهید؛ یک کارت رو شود و بقیه کارت‌ها دسته کشیدن هستند.',
      'در نوبت، کارتی هم‌رنگ یا هم‌شماره/هم‌نماد کارت وسط بیندازید؛ اگر ندارید یک کارت بکشید.',
      'کارت‌های ویژه شامل +۲، معکوس، توقف، تغییر رنگ و +۴ هستند.',
      'وقتی فقط یک کارت دارید باید «اونو» اعلام کنید؛ فراموش کردن آن می‌تواند جریمه داشته باشد.',
      'اولین بازیکنی که کارت‌هایش تمام شود برنده دور است.'
    ]
  },

  backgammon: {
    name:'تخته‌نرد',
    icon:'♟️',
    players:'۲ نفر',
    rules:[
      'هر بازیکن ۱۵ مهره دارد و با دو تاس حرکت می‌کند؛ هدف خارج کردن همه مهره‌ها از صفحه است.',
      'عدد هر تاس یک حرکت جداست؛ می‌توانید دو مهره را حرکت دهید یا یک مهره را با هر دو عدد حرکت دهید.',
      'مهره تنها روی یک خانه قابل زدن است و به بار می‌رود.',
      'خانه‌ای که دو یا چند مهره حریف دارد بسته است.',
      'وقتی همه مهره‌ها در خانه داخلی خود هستند، می‌توانید با تاس مناسب مهره‌ها را خارج کنید.'
    ]
  }
};

// ===============================
// ذخیره‌سازی
// ===============================

const get = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const set = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

let profile = get('pz_profile', null);

if (!profile) {
  profile = {
    name: 'بازیکن',
    avatar: DEFAULT_AVATAR,
    created: Date.now()
  };
}

if (!catalog.avatars.some(item => item.id === profile.avatar)) {
  profile.avatar = DEFAULT_AVATAR;
}

let coins = Number(localStorage.getItem('playzone_coins') ?? 1000);
coins = 999999999;
saveCoins();
let owned = get('pz_owned', [
  'ahoo',
  'cutedragon',
  'cutepanda',
  'cutepangooan',
  'cuterobat'
]);

owned = owned.map(id => ({
  av0: 'ahoo',
  av1: 'cutedragon',
  av2: 'cutepanda',
  av3: 'cutepangooan',
  av4: 'cuterobat'
}[id] || id));

owned = [...new Set(owned)];

const validFrameIds = catalog.frames.map(item => item.id);

owned = owned.filter(id =>
  !String(id).startsWith('frame_') || validFrameIds.includes(id)
);

if (!owned.includes(DEFAULT_AVATAR)) {
  owned.push(DEFAULT_AVATAR);
}

let selected = get('pz_selected', {
  avatar: DEFAULT_AVATAR,
  frame: null,
  effect: null,
  theme: null
});

if (
  !catalog.avatars.some(item => item.id === selected.avatar) ||
  !owned.includes(selected.avatar)
) {
  selected.avatar = DEFAULT_AVATAR;
}

if (
  selected.frame &&
  (
    !catalog.frames.some(item => item.id === selected.frame) ||
    !owned.includes(selected.frame)
  )
) {
  selected.frame = null;
}

set('pz_owned', owned);
set('pz_selected', selected);
set('pz_profile', profile);

// ===============================
// ابزارهای عمومی
// ===============================

function formatCoins(value) {
  return Number(value).toLocaleString('fa-IR');
}

function saveCoins() {
  localStorage.setItem('playzone_coins', String(coins));

  const topCoins = $('#coins');
  if (topCoins) {
    topCoins.textContent = coins.toLocaleString('en-US');
  }

  const pageCoins = $('#coinCount');
  if (pageCoins) {
    pageCoins.textContent = formatCoins(coins);
  }
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[char]));
}

// ===============================
// نمایش قاب روی آواتار
// ===============================

function addFrameOverlay(container) {
  if (!container) return;

  const oldFrame = container.querySelector('.pz-frame-overlay');
  if (oldFrame) oldFrame.remove();

  if (!selected.frame) return;

  const frameItem = catalog.frames.find(
    item => item.id === selected.frame
  );

  if (!frameItem) return;

  const frameId = frameItem.image.replace(/\.[^.]+$/, '');

  container.style.position = 'relative';
  container.style.overflow = 'visible';
  container.style.isolation = 'isolate';

  const frameImg = document.createElement('img');

  frameImg.className = 'pz-frame-overlay';
  frameImg.alt = '';
  frameImg.setAttribute('aria-hidden', 'true');

  frameImg.style.cssText = `
    position: absolute;
    width: 165%;
    height: 165%;
    max-width: none;
    max-height: none;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    object-fit: contain;
    z-index: 0;
    pointer-events: none;
    display: block;
    margin: 0;
  `;

  // قاب پشت عکس قرار می‌گیرد
  container.insertBefore(frameImg, container.firstChild);

  setAvatarImage(frameImg, frameId);
}

// ===============================
// نمایش آواتار
// ===============================

function updateAvatar() {
  const item = catalog.avatars.find(x => x.id === profile.avatar)
    || catalog.avatars.find(x => x.id === DEFAULT_AVATAR);

  if (!item) return;

  const topAvatar = $('.topbar .avatar');

  if (topAvatar) {
    let img = topAvatar.querySelector('img:not(.pz-frame-overlay)');

    if (!img) {
      img = document.createElement('img');
      topAvatar.appendChild(img);
    }

    setAvatarImage(img, item.id);

    img.alt = item.name;
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    img.style.display = 'block';
    img.style.borderRadius = '50%';
    img.style.position = 'relative';
    img.style.zIndex = '1';

    const oldEmoji = topAvatar.querySelector('.avatar-emoji');
    if (oldEmoji) oldEmoji.remove();

    addFrameOverlay(topAvatar);
  }

  const pageAvatar = $('.profile-avatar');

  if (pageAvatar) {
    pageAvatar.innerHTML = '';

    pageAvatar.style.position = 'relative';
    pageAvatar.style.overflow = 'visible';
    pageAvatar.style.isolation = 'isolate';

    const img = document.createElement('img');

    img.alt = item.name;
    img.style.width = '100%';
    img.style.height = '100%';
    img.style.objectFit = 'cover';
    img.style.borderRadius = '50%';
    img.style.display = 'block';
    img.style.position = 'relative';
    img.style.zIndex = '1';

    pageAvatar.appendChild(img);
    setAvatarImage(img, item.id);

    addFrameOverlay(pageAvatar);
  }
}

// ===============================
// پنجره‌ها
// ===============================

function openModal(title, body) {
  modalRoot.innerHTML = `
    <div class="modal-backdrop">
      <section class="modal">
        <div class="modal-head">
          <h2>${title}</h2>
          <button class="close" data-close type="button">×</button>
        </div>
        ${body}
      </section>
    </div>
  `;

  $('.modal-backdrop').addEventListener('click', event => {
    if (
      event.target.classList.contains('modal-backdrop') ||
      event.target.closest('[data-close]')
    ) {
      closeModal();
    }
  });
}

function closeModal() {
  modalRoot.innerHTML = '';
}

// ===============================
// جابه‌جایی صفحات
// ===============================

function setPage(page) {
  $$('.bottom-nav a[data-page]').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
    link.classList.toggle('on', link.dataset.page === page);
  });

  if (page === 'home') {
    view.hidden = true;
    welcomePanel.hidden = false;
    gamesSection.hidden = false;
    closeModal();
    window.scrollTo({top:0, behavior:'smooth'});
    return;
  }

  welcomePanel.hidden = true;
  gamesSection.hidden = true;
  view.hidden = false;

  const pages = {
    friends: friendsPage,
    chat: chatPage,
    profile: profilePage,
    store: storePage
  };

  (pages[page] || homePage)();
  window.scrollTo({top:0, behavior:'smooth'});
}

function homePage() {
  setPage('home');
}

// ===============================
// پروفایل
// ===============================

function profilePage() {
  view.innerHTML = `
    <h1 class="page-title">پروفایل من</h1>
    <p class="muted">حساب کاربری PlayZone</p>

    <div class="panel">
      <div class="profile-head">
        <div class="profile-avatar"></div>
        <div>
          <div class="profile-name">${esc(profile.name)}</div>
          <div class="muted">عضو PlayZone</div>
          <button class="secondary" data-action="edit-name">ویرایش نام</button>
        </div>
      </div>

      <div class="stat-grid">
        <div class="stat">
          <b>${formatCoins(coins)}</b>
          <small>سکه</small>
        </div>
        <div class="stat">
          <b>${formatCoins(owned.length)}</b>
          <small>آیتم‌ها</small>
        </div>
        <div class="stat">
          <b>${formatCoins(Number(localStorage.getItem('pz_games_played') || 0))}</b>
          <small>بازی‌ها</small>
        </div>
      </div>
    </div>

    <div class="panel">
      <div class="list-row">
        <span>🙂 آواتار من</span>
        <button class="secondary" data-action="choose-avatar">انتخاب آواتار</button>
      </div>
      <div class="list-row">
        <span>🖼️ قاب و ظاهر</span>
        <button class="secondary" data-page-link="store">رفتن به فروشگاه</button>
      </div>
      <div class="list-row">
        <span>⭐ اشتراک VIP</span>
        <button class="secondary" data-page-link="store" data-store-target="vip">مشاهده پلن‌ها</button>
      </div>
      <div class="list-row">
        <span>🪙 کیف پول</span>
        <b>${formatCoins(coins)}</b>
      </div>
    </div>
  `;

  updateAvatar();
}

// ===============================
// فروشگاه
// ===============================

function storePage(category = 'avatars') {
  const categories = {
    avatars:'آواتارها',
    frames:'قاب‌ها',
    effects:'افکت اسم',
    themes:'قالب‌ها',
    vip:'اشتراک VIP',
    coins:'خرید سکه'
  };

  let body = '';

  if (category === 'vip') {
    body = `
      <div class="vip-card">
        <div style="font-size:32px">⭐</div>
        <h2>PlayZone VIP</h2>
        <p>گفتگوی نامحدود، نشان ویژه، هدیه آواتار و ظاهر اختصاصی.</p>
        <p>کاربران عادی روزانه می‌توانند با حداکثر ۱۰ کاربر جدید گفتگو را شروع کنند.</p>
      </div>

      ${[
        {days:7,price:'۸۹٬۹۰۰',coins:5000},
        {days:30,price:'۱۵۹٬۹۰۰',coins:9000},
        {days:90,price:'۵۳۹٬۹۰۰',coins:20000}
      ].map(plan => `
        <div class="vip-plan">
          <b>${plan.days} روز VIP</b>
          <p class="muted">${plan.price} تومان</p>
          <p class="muted">یا ${formatCoins(plan.coins)} سکه</p>
          <button class="primary" data-vip="${plan.days}" data-vipcoins="${plan.coins}">
            فعال‌سازی آزمایشی با سکه
          </button>
          <p class="muted">
            پرداخت واقعی بله بعد از اتصال سرویس پرداخت و تأیید تراکنش در سرور فعال می‌شود.
          </p>
        </div>
      `).join('')}
    `;
  } else if (category === 'coins') {
    body = `
      <div class="notice">
        خرید واقعی سکه به اتصال پرداخت بله و تأیید پرداخت در سرور نیاز دارد.
        قیمت بسته‌ها هنوز نهایی نشده است.
      </div>

      ${[1000,5000,10000].map(amount => `
        <div class="vip-plan">
          <b>🪙 ${formatCoins(amount)} سکه</b>
          <p class="muted">بسته سکه</p>
          <button class="secondary" disabled>به‌زودی</button>
        </div>
      `).join('')}
    `;
  } else {
    body = `
      <div class="store-grid">
        ${(catalog[category] || []).map(item => {
          const has = owned.includes(item.id);

          const selectedKey = {
            avatars:'avatar',
            frames:'frame',
            effects:'effect',
            themes:'theme'
          }[category];

          const isSelected = selected[selectedKey] === item.id;

          const artwork = category === 'avatars'
            ? `<div style="width:76px;height:76px;max-width:100%;margin:0 auto 10px;overflow:hidden;border-radius:16px;background:#eaf4ff">
                 <img
                    data-avatar-id="${item.id}"
                    alt="${esc(item.name)}"
                    loading="lazy"
                    style="display:block;width:100%;height:100%;object-fit:cover"
                 >
               </div>`
            : category === 'frames'
            ? `<div style="width:90px;height:90px;margin:0 auto 10px">
                 <img
                    data-frame-image="${item.image}"
                    alt="${esc(item.name)}"
                    loading="lazy"
                    style="width:100%;height:100%;object-fit:contain"
                 >
               </div>`
            : `<div class="emoji">${item.icon}</div>`;

          return `
            <div class="store-item">
              ${artwork}

              <b>${esc(item.name)}</b>

              <small>
                ${item.price === 0 ? 'رایگان' : formatCoins(item.price) + ' سکه'}
              </small>

              ${has ? `
                <button class="${isSelected ? 'owned' : ''}" disabled>
                  ${isSelected ? 'انتخاب شده' : 'خریداری شده'}
                </button>
                <button style="margin-top:6px" data-equip="${item.id}" data-cat="${category}">
                  استفاده
                </button>
              ` : `
                <button data-buy="${item.id}" data-cat="${category}">
                  ${item.price === 0 ? 'دریافت رایگان' : 'خرید'}
                </button>
              `}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  view.innerHTML = `
    <h1 class="page-title">فروشگاه</h1>
    <p class="muted">ظاهر دلخواهت رو انتخاب کن.</p>

    <div class="panel" style="display:flex;justify-content:space-between">
      <b>موجودی کیف پول</b>
      <strong>🪙 ${formatCoins(coins)}</strong>
    </div>

    <div class="store-tabs">
      ${Object.entries(categories).map(([key,label]) => `
        <button class="store-tab ${category === key ? 'active' : ''}" data-cat-tab="${key}">
          ${label}
        </button>
      `).join('')}
    </div>

    ${body}
  `;

  $$('[data-avatar-id]', view).forEach(img => {
    setAvatarImage(img, img.dataset.avatarId);
  });

  $$('[data-frame-image]', view).forEach(img => {
    img.onerror = () => {
      img.onerror = null;
      img.style.display = 'none';
    };

    img.src = `/assets/${img.dataset.frameImage}`;
  });
}

// ===============================
// دوستان و گفتگو
// ===============================

function friendsPage() {
  view.innerHTML = `
    <h1 class="page-title">دوستان</h1>
    <p class="muted">دوستانت رو به اتاق بازی دعوت کن.</p>

    <div class="panel">
      <div class="empty">
        👥
        <h3>هنوز دوستی اضافه نکردی</h3>
        <p>جستجوی کاربران و افزودن دوست پس از اتصال سرور فعال می‌شود.</p>
      </div>
      <button class="primary" data-action="invite">دعوت از دوستان</button>
    </div>
  `;
}

function chatPage() {
  view.innerHTML = `
    <h1 class="page-title">گفتگو</h1>
    <p class="muted">گفتگو با بازیکنان PlayZone</p>

    <div class="panel">
      <div class="empty">
        💬
        <h3>هنوز گفتگویی نداری</h3>
        <p>گفتگوی واقعی بین کاربران به حساب کاربری و سرور نیاز دارد.</p>
      </div>

      <div class="notice">
        کاربران عادی روزانه امکان شروع حداکثر ۱۰ گفتگوی جدید را دارند.
        کاربران VIP محدودیت شروع گفتگو ندارند.
      </div>
    </div>
  `;
}

// ===============================
// اطلاعات بازی
// ===============================

function gameInfo(id) {
  const game = games[id];
  if (!game) return;

  openModal(`${game.icon} ${game.name}`, `
    <p class="muted">${game.players}</p>
    <h3>قوانین بازی</h3>

    <ol class="rules">
      ${game.rules.map(rule => `<li>${rule}</li>`).join('')}
    </ol>

    <div class="notice">
      این بخش راهنمای قوانین و میز نمایشی است؛ بازی آنلاین چندنفره هنوز به سرور و موتور بازی نیاز دارد.
    </div>

    <button class="primary" style="width:100%;margin-top:12px" data-practice="${id}">
      شروع میز آزمایشی
    </button>
  `);
}

function practice(id) {
  const game = games[id];
  if (!game) return;

  localStorage.setItem(
    'pz_games_played',
    String(Number(localStorage.getItem('pz_games_played') || 0) + 1)
  );

  openModal(`${game.icon} میز ${game.name}`, `
    <div class="notice">
      میز آزمایشی محلی؛ بازیکنان دیگر هنوز از طریق سرور متصل نمی‌شوند.
    </div>

    <div class="board">
      ${Array.from({length:16}, (_,i) => `
        <div class="board-cell">
          ${id === 'ludo'
            ? ['🔴','🔵','🟢','🟡'][i%4]
            : id === 'uno'
            ? ['🟥','🟦','🟩','🟨'][i%4]
            : id === 'hokm'
            ? ['♠️','♥️','♦️','♣️'][i%4]
            : ['⚫','⚪','⚫','⚪'][i%4]}
        </div>
      `).join('')}
    </div>

    <p class="muted">این صفحه فعلاً نمونه نمایشی است، نه اجرای کامل قوانین بازی.</p>
    <button class="secondary" data-rules="${id}">مشاهده قوانین</button>
  `);
}

// ===============================
// ساخت و ورود به اتاق
// ===============================

function createRoom() {
  openModal('ساخت اتاق بازی', `
    <label class="muted">انتخاب بازی</label>

    <select class="field" id="roomGame">
      ${Object.entries(games).map(([id,game]) => `
        <option value="${id}">${game.name}</option>
      `).join('')}
    </select>

    <label class="muted">نام اتاق</label>
    <input class="field" id="roomName" maxlength="24" placeholder="مثلاً دورهمی دوستان">

    <label class="muted">ظرفیت بازیکن</label>
    <select class="field" id="roomPlayers">
      <option value="2">۲</option>
      <option value="3">۳</option>
      <option value="4">۴</option>
    </select>

    <button class="primary" style="width:100%" data-create-room>
      ساخت اتاق آزمایشی
    </button>
  `);
}

function joinRoom() {
  openModal('ورود به اتاق', `
    <p class="muted">کد اتاق را وارد کن.</p>
    <input class="field" id="joinCode" maxlength="6" placeholder="کد ۶ رقمی">

    <button class="primary" style="width:100%" data-join-room>
      ورود
    </button>

    <p class="muted">ورود کاربران دیگر پس از راه‌اندازی سرور فعال می‌شود.</p>
  `);
}

// ===============================
// جایزه روزانه
// ===============================

function daily() {
  const last = localStorage.getItem('pz_daily');
  const today = new Date().toDateString();

  if (last === today) {
    alert('جایزه امروزت رو قبلاً گرفتی!');
    return;
  }

  coins += 100;
  saveCoins();

  localStorage.setItem('pz_daily', today);
  alert('۱۰۰ سکه به کیف پولت اضافه شد 🎁');
}

// ===============================
// خرید و استفاده از آیتم‌ها
// ===============================

function buy(id, category) {
  const item = Object.values(catalog).flat().find(x => x.id === id);
  if (!item) return;

  if (owned.includes(id)) {
    alert('این آیتم رو قبلاً خریدی!');
    return;
  }

  if (item.price > coins) {
    alert('سکه کافی نداری!');
    return;
  }

  coins -= item.price;
  owned.push(id);

  set('pz_owned', owned);
  saveCoins();

  if (item.price === 0) {
    alert('آیتم رایگان دریافت شد!');
  }

  storePage(category);
}

function equip(id, category) {
  const key = {
    avatars:'avatar',
    frames:'frame',
    effects:'effect',
    themes:'theme'
  }[category];

  if (!key || !owned.includes(id)) return;

  selected[key] = id;
  set('pz_selected', selected);

  if (category === 'avatars') {
    profile.avatar = id;
    set('pz_profile', profile);
  }

  updateAvatar();

  storePage(category);
}

function chooseAvatar() {
  setPage('store');
  storePage('avatars');
}

// ===============================
// کیف پول
// ===============================

function wallet() {
  openModal('کیف پول', `
    <div class="panel">
      <h2>🪙 ${formatCoins(coins)}</h2>
      <p class="muted">موجودی سکه‌های شما</p>
    </div>

    <button class="primary" style="width:100%" data-page-link="store" data-store-target="coins">
      رفتن به فروشگاه سکه
    </button>
  `);
}

// ===============================
// رویدادهای اصلی
// ===============================

$('#walletOpen')?.addEventListener('click', wallet);

$('#walletOpen')?.addEventListener('keydown', event => {
  if (event.key === 'Enter' || event.key === ' ') {
    wallet();
  }
});

$('#profileOpen')?.addEventListener('click', () => {
  setPage('profile');
});

bottomNav?.addEventListener('click', event => {
  const link = event.target.closest('a[data-page]');
  if (!link) return;

  event.preventDefault();
  setPage(link.dataset.page);
});

$('#quickMatch')?.addEventListener('click', () => {
  openModal('بازی سریع', `
    <p class="muted">برای مسابقه آنلاین، سرور بازی باید راه‌اندازی شود.</p>
    <button class="primary" data-page-link="friends">مشاهده دوستان</button>
  `);
});

$('#createRoom')?.addEventListener('click', createRoom);
$('#joinRoom')?.addEventListener('click', joinRoom);

// ===============================
// مدیریت کلیک‌ها
// ===============================

document.addEventListener('click', event => {
  const gameButton = event.target.closest('[data-game]');

  if (gameButton) {
    gameInfo(gameButton.dataset.game);
    return;
  }

  const pageLink = event.target.closest('[data-page-link]');

  if (pageLink) {
    closeModal();

    const page = pageLink.dataset.pageLink;
    setPage(page);

    if (pageLink.dataset.storeTarget) {
      storePage(pageLink.dataset.storeTarget);
    }

    return;
  }

  const actionElement = event.target.closest('[data-action]');
  const action = actionElement?.dataset.action;

  if (action) {
    if (action === 'create') createRoom();
    if (action === 'join') joinRoom();
    if (action === 'daily') daily();

    if (action === 'quick') {
      openModal('بازی سریع', `
        <p class="muted">برای مسابقه آنلاین، سرور بازی باید راه‌اندازی شود.</p>
        <button class="primary" data-page-link="friends">مشاهده دوستان</button>
      `);
    }

    if (action === 'invite') {
      openModal('دعوت دوستان', `
        <p class="muted">لینک دعوت پس از اتصال ربات و سرور ساخته می‌شود.</p>
      `);
    }

    if (action === 'edit-name') {
      openModal('ویرایش نام', `
        <input class="field" id="newName" maxlength="20" value="${esc(profile.name)}">
        <button class="primary" data-save-name>ذخیره</button>
      `);
    }

    if (action === 'choose-avatar') {
      chooseAvatar();
    }

    return;
  }

  const tab = event.target.closest('[data-cat-tab]');

  if (tab) {
    storePage(tab.dataset.catTab);
    return;
  }

  const buyButton = event.target.closest('[data-buy]');

  if (buyButton) {
    buy(buyButton.dataset.buy, buyButton.dataset.cat);
    return;
  }

  const equipButton = event.target.closest('[data-equip]');

  if (equipButton) {
    equip(equipButton.dataset.equip, equipButton.dataset.cat);
    return;
  }

  const practiceButton = event.target.closest('[data-practice]');

  if (practiceButton) {
    practice(practiceButton.dataset.practice);
    return;
  }

  const rulesButton = event.target.closest('[data-rules]');

  if (rulesButton) {
    gameInfo(rulesButton.dataset.rules);
    return;
  }

  if (event.target.closest('[data-save-name]')) {
    const input = $('#newName');
    const name = input?.value.trim();

    if (name) {
      profile.name = name;
      set('pz_profile', profile);
      closeModal();
      profilePage();
    }

    return;
  }

  const createButton = event.target.closest('[data-create-room]');

  if (createButton) {
    const code = String(Math.floor(100000 + Math.random() * 900000));

    const data = {
      code,
      game: $('#roomGame').value,
      name: $('#roomName').value || 'اتاق دوستان',
      players: $('#roomPlayers').value
    };

    set('pz_demo_room', data);

    openModal('اتاق ساخته شد', `
      <p class="muted">کد ورود را برای دوستانت بفرست.</p>
      <div class="room-code">${code}</div>
      <button class="primary" style="width:100%" data-copy="${code}">کپی کد</button>
      <p class="notice">این اتاق فعلاً فقط روی همین دستگاه ذخیره می‌شود.</p>
    `);

    return;
  }

  const joinButton = event.target.closest('[data-join-room]');

  if (joinButton) {
    const code = $('#joinCode').value.trim();
    const room = get('pz_demo_room', null);

    if (room && room.code === code) {
      openModal('اتاق آزمایشی', `
        اتاق ${esc(room.name)} آماده است؛ اتصال آنلاین در نسخه سرور فعال می‌شود.
      `);
    } else {
      alert('این کد در دستگاه فعلی پیدا نشد.');
    }

    return;
  }

  const vipButton = event.target.closest('[data-vip]');

  if (vipButton) {
    const cost = Number(vipButton.dataset.vipcoins);

    if (coins < cost) {
      alert('سکه کافی نداری.');
      return;
    }

    coins -= cost;
    saveCoins();

    const days = Number(vipButton.dataset.vip);
    const oldExpiry = Number(localStorage.getItem('pz_vip_expiry') || 0);
    const start = Math.max(Date.now(), oldExpiry);

    localStorage.setItem(
      'pz_vip_expiry',
      String(start + days * 86400000)
    );

    const giftItem = catalog.avatars[
      Math.floor(Math.random() * catalog.avatars.length)
    ];

    profile.avatar = giftItem.id;

    if (!owned.includes(giftItem.id)) {
      owned.push(giftItem.id);
    }

    selected.avatar = giftItem.id;

    set('pz_profile', profile);
    set('pz_owned', owned);
    set('pz_selected', selected);

    updateAvatar();

    alert('عضویت آزمایشی VIP فعال شد و آواتار هدیه گرفتی!');
    storePage('vip');

    return;
  }

  const copyButton = event.target.closest('[data-copy]');

  if (copyButton) {
    const text = copyButton.dataset.copy;

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => alert('کد اتاق کپی شد.'))
        .catch(() => alert(`کد اتاق: ${text}`));
    } else {
      alert(`کد اتاق: ${text}`);
    }
  }
});

// ===============================
// دکمه اعلان
// ===============================

$('.notification-btn')?.addEventListener('click', () => {
  openModal('اعلان‌ها', `
    <div class="empty">
      🔔
      <h3>اعلان جدیدی نداری</h3>
      <p>اعلان‌های بازی و دوستانت اینجا نمایش داده می‌شوند.</p>
    </div>
  `);
});

// ===============================
// استایل اصلاح قاب‌ها
// ===============================

const avatarFix = document.createElement('style');

avatarFix.textContent = `
  .topbar .avatar {
    width: 42px !important;
    height: 42px !important;
    min-width: 42px !important;
    min-height: 42px !important;
    max-width: 42px !important;
    max-height: 42px !important;
    overflow: visible !important;
    border-radius: 50% !important;
    position: relative !important;
    isolation: isolate !important;
  }

  .topbar .avatar img:not(.pz-frame-overlay),
  .profile-avatar img:not(.pz-frame-overlay) {
    width: 100% !important;
    height: 100% !important;
    max-width: 100% !important;
    max-height: 100% !important;
    object-fit: cover !important;
    border-radius: 50% !important;
    position: relative !important;
    z-index: 1 !important;
  }

  .profile-avatar {
    position: relative !important;
    overflow: visible !important;
    isolation: isolate !important;
  }

  .pz-frame-overlay {
    position: absolute !important;
    width: 260% !important;
    height: 260% !important;
    max-width: none !important;
    max-height: none !important;
    left: 50% !important;
    top: 50% !important;
    transform: translate(-50%, -50%) !important;
    object-fit: contain !important;
    z-index: 0 !important;
    pointer-events: none !important;
  }
`;

document.head.appendChild(avatarFix);

// ===============================
// شروع برنامه
// ===============================

saveCoins();
updateAvatar();
setPage('home');