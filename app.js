/**
 * ZKino — Web Application Logic & State Controller
 * Enhanced Version:
 * - Multi-ticket display: Each purchased seat gets its own individual ticket voucher
 * - Separate tabs for Active vs Cancelled/History tickets
 * - Guest mode protection: If not logged in, tickets are hidden and email receipt note is shown
 * - Drag-to-scroll swipe for dates on Home page (mouse drag & touch swipe)
 * - Working Video Trailer (RUTUBE embed + direct watch button + stills gallery)
 * - Vladimir city support & Руськино cinema
 * - Full Spiderman listing in Afisha & Home
 */

// ==================== FUTURE DATE UTILITIES (STRICTLY > TODAY) ====================
const RU_MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const RU_MONTHS_SHORT = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const RU_WEEKDAYS_SHORT = ['ВС', 'ПН', 'ВТ', 'СР', 'ЧТ', 'ПТ', 'СБ'];
const RU_WEEKDAYS_FULL = ['Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'];

function toLocalIsoDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getFutureIsoDate(offsetDays = 1) {
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() + offsetDays);
  return toLocalIsoDate(d);
}

function getMinAllowedMovieIsoDate() {
  return getFutureIsoDate(1);
}

function parseIsoToLocalDate(isoStr) {
  const m = String(isoStr || '').trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  const d = new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10), 12, 0, 0);
  if (isNaN(d.getTime())) return null;
  return d;
}

function isStrictlyFutureIsoDate(isoStr) {
  const d = parseIsoToLocalDate(isoStr);
  if (!d) return false;
  return toLocalIsoDate(d) >= getMinAllowedMovieIsoDate();
}

function formatIsoDateRu(isoStr) {
  const d = parseIsoToLocalDate(isoStr);
  if (!d) return String(isoStr || '');
  return `${d.getDate()} ${RU_MONTHS_GEN[d.getMonth()]}`;
}

function formatIsoDateShortRu(isoStr) {
  const d = parseIsoToLocalDate(isoStr);
  if (!d) return { wd: '', num: String(isoStr || '') };
  return {
    wd: RU_WEEKDAYS_SHORT[d.getDay()],
    num: `${d.getDate()} ${RU_MONTHS_SHORT[d.getMonth()]}`
  };
}

function formatIsoDateFullRu(isoStr) {
  const d = parseIsoToLocalDate(isoStr);
  if (!d) return String(isoStr || '');
  return `${RU_WEEKDAYS_FULL[d.getDay()]}, ${d.getDate()} ${RU_MONTHS_GEN[d.getMonth()]}`;
}

function getMovieIsoDate(movie) {
  if (movie && movie.isoDate && parseIsoToLocalDate(movie.isoDate)) {
    return movie.isoDate;
  }
  return getFutureIsoDate(1);
}

// Default Movie Catalog Database (persisted in localStorage, spread across future days)
function buildDefaultMoviesData() {
  const d1 = getFutureIsoDate(1);
  const d2 = getFutureIsoDate(2);
  const d3 = getFutureIsoDate(3);
  const d4 = getFutureIsoDate(4);
  return {
  'spiderman': {
    id: 'spiderman',
    title: 'Человек паук: новый день',
    isoDate: d1,
    date: `${formatIsoDateRu(d1)} · 11:00`,
    sessions: ['11:00', '14:00', '17:00', '20:00'],
    isNightOnly: false,
    passportWarning: false,
    type: 'Концерт / Кино',
    cinema: 'Руськино',
    city: 'Владимир',
    hall: 'Зал 1',
    format: 'IMAX 3D',
    price: 1800,
    vipPrice: 2200,
    rating: '8.3',
    age: '16+',
    duration: '2 ч 28 мин',
    genre: 'Фантастика, боевик, приключения',
    director: 'Джон Уоттс',
    cast: 'Том Холланд, Зендея, Бенедикт Камбербэтч, Уиллем Дефо',
    description: 'Питер Паркер начинает новую главу жизни в Нью-Йорке после того, как мир забыл его имя. Пытаясь совмещать повседневность и бремя супергероя, Человек-паук сталкивается с новыми вызовами и опасностями «Нового дня».',
    poster: 'assets/poster-spiderman.png',
    thumb: 'assets/poster-spiderman.png',
    category: 'action',
    trailerEmbedUrl: 'https://rutube.ru/play/embed/c7664f89718247b94ff3745e8eba433c/',
    trailerWatchUrl: 'https://rutube.ru/video/c7664f89718247b94ff3745e8eba433c/',
    stills: [
      'assets/poster-spiderman.png',
      'assets/poster-avengers-endgame.png',
      'assets/poster-avengers-infinity.png'
    ]
  },
  'avengers-endgame': {
    id: 'avengers-endgame',
    title: 'Мстители: финал',
    isoDate: d1,
    date: `${formatIsoDateRu(d1)} · 12:00`,
    sessions: ['12:00', '15:45', '19:30'],
    isNightOnly: false,
    passportWarning: false,
    cinema: 'Руськино',
    city: 'Владимир',
    hall: 'Зал 2',
    format: '3D Laser',
    price: 1800,
    vipPrice: 2200,
    rating: '8.8',
    age: '16+',
    duration: '3 ч 01 мин',
    genre: 'Фантастика, боевик, драма',
    director: 'Энтони и Джо Руссо',
    cast: 'Роберт Дауни мл., Крис Эванс, Марк Руффало, Крис Хемсворт, Скарлетт Йоханссон',
    description: 'Оставшиеся в живых члены команды Мстителей и их союзники должны разработать новый план, который поможет отменить разрушительные действия Таноса и спасти вселенную.',
    poster: 'assets/poster-avengers-endgame.png',
    thumb: 'assets/poster-avengers-endgame.png',
    category: 'action',
    trailerEmbedUrl: 'https://rutube.ru/play/embed/ff931dd64c2204d079b0b6b3c202deb0/',
    trailerWatchUrl: 'https://rutube.ru/video/ff931dd64c2204d079b0b6b3c202deb0/',
    stills: [
      'assets/poster-avengers-endgame.png',
      'assets/poster-spiderman.png',
      'assets/poster-avengers-infinity.png'
    ]
  },
  'avengers-infinity': {
    id: 'avengers-infinity',
    title: 'Мстители: война бесконечности',
    isoDate: d2,
    date: `${formatIsoDateRu(d2)} · 12:30`,
    sessions: ['12:30', '15:30', '18:30'],
    isNightOnly: false,
    passportWarning: false,
    cinema: 'Киномакс',
    city: 'Владимир',
    hall: 'Зал 2',
    format: '2D Dolby Atmos',
    price: 1500,
    vipPrice: 1900,
    rating: '8.5',
    age: '16+',
    duration: '2 ч 29 мин',
    genre: 'Фантастика, боевик, приключения',
    director: 'Энтони и Джо Руссо',
    cast: 'Роберт Дауни мл., Крис Хемсворт, Джош Бролин, Чедвик Боузман',
    description: 'Мстители и их союзники продолжают защищать мир от угроз, которые слишком велики для одного супергероя. Из космических теней возникает новая опасность — Танос.',
    poster: 'assets/poster-avengers-infinity.png',
    thumb: 'assets/poster-avengers-infinity.png',
    category: 'action',
    trailerEmbedUrl: 'https://rutube.ru/play/embed/6481f4619a02366d70b92bd794c002ac/',
    trailerWatchUrl: 'https://rutube.ru/video/6481f4619a02366d70b92bd794c002ac/',
    stills: [
      'assets/poster-avengers-infinity.png',
      'assets/poster-avengers-endgame.png',
      'assets/poster-spiderman.png'
    ]
  },
  'kolobok': {
    id: 'kolobok',
    title: 'Колобок',
    isoDate: d2,
    date: `${formatIsoDateRu(d2)} · 11:00`,
    sessions: ['11:00', '13:15', '15:30', '17:45'],
    isNightOnly: false,
    passportWarning: false,
    cinema: 'Руськино',
    city: 'Владимир',
    hall: 'Зал 3',
    format: '2D',
    price: 1,
    vipPrice: 500,
    rating: '7.4',
    age: '6+',
    duration: '1 ч 35 мин',
    genre: 'Сказка, семейный, комедия',
    director: 'Дмитрий Дьяченко',
    cast: 'Виктор Хориняк, Мила Сивацкая, Сергей Бурунов',
    description: 'Весёлое и поучительное переосмысление знаменитой сказки. Колобок отправляется в грандиозное путешествие по волшебному Белогорью в поисках верных друзей.',
    poster: 'assets/poster-kolobok.png',
    thumb: 'assets/poster-kolobok.png',
    category: 'comedy',
    trailerEmbedUrl: 'https://rutube.ru/play/embed/bb4eec4c41921b1f612148bbdb165fa5/',
    trailerWatchUrl: 'https://rutube.ru/video/bb4eec4c41921b1f612148bbdb165fa5/',
    stills: [
      'assets/poster-kolobok.png',
      'assets/poster-kuzya.png',
      'assets/poster-spiderman.png'
    ]
  },
  'kuzya': {
    id: 'kuzya',
    title: 'Домовёнок Кузя',
    isoDate: d3,
    date: `${formatIsoDateRu(d3)} · 11:30`,
    sessions: ['11:30', '14:00', '16:30', '19:00'],
    isNightOnly: false,
    passportWarning: false,
    cinema: 'Киномакс',
    city: 'Владимир',
    hall: 'Зал 1',
    format: '2D',
    price: 2,
    vipPrice: 500,
    rating: '7.8',
    age: '6+',
    duration: '1 ч 40 мин',
    genre: 'Семейный, приключения, комедия',
    director: 'Виктор Лакисов',
    cast: 'Марк Богатырёв, София Петрова, Сергей Бурунов (голос Кузи)',
    description: 'Любимый сказочный персонаж возвращается! Домовёнок Кузя сбегает из плена Бабы Яги и оказывается в современной квартире девочки Наташи, где начинаются настоящие приключения.',
    poster: 'assets/poster-kuzya.png',
    thumb: 'assets/poster-kuzya.png',
    category: 'comedy',
    trailerEmbedUrl: 'https://rutube.ru/play/embed/2556322aabe008a8ca59efd0c87f9313/',
    trailerWatchUrl: 'https://rutube.ru/video/2556322aabe008a8ca59efd0c87f9313/',
    stills: [
      'assets/poster-kuzya.png',
      'assets/poster-kolobok.png',
      'assets/poster-spiderman.png'
    ]
  },
  'smile-2': {
    id: 'smile-2',
    title: 'Улыбка 2',
    isoDate: d2,
    date: `${formatIsoDateRu(d2)} · 23:30`,
    sessions: ['23:30', '02:15'],
    isNightOnly: true,
    passportWarning: true,
    cinema: 'Руськино',
    city: 'Владимир',
    hall: 'Зал 1',
    format: '2D Dolby Atmos',
    price: 1600,
    vipPrice: 2000,
    rating: '7.9',
    age: '18+',
    duration: '2 ч 07 мин',
    genre: 'Ужасы, триллер',
    director: 'Паркер Финн',
    cast: 'Наоми Скотт, Розмари ДеУитт, Лукас Гейдж',
    description: 'Мировая поп-сенсация Скай Райли отправляется в масштабное мировое турне, но сталкивается со зловещей цепочкой пугающих событий. Возрастное ограничение 18+: вход в зал только при предъявлении паспорта РФ.',
    poster: 'assets/still-smile2-1.jpg',
    thumb: 'assets/poster-smile2.jpg',
    category: 'horror',
    trailerEmbedUrl: 'https://rutube.ru/play/embed/b00742ec48a5a775ad0bcaac377b4ec5/',
    trailerWatchUrl: 'https://rutube.ru/video/b00742ec48a5a775ad0bcaac377b4ec5/',
    stills: [
      'assets/still-smile2-1.jpg',
      'assets/still-smile2-2.jpg',
      'assets/still-smile2-3.jpg'
    ]
  },
  'astral': {
    id: 'astral',
    title: 'Астрал: Красная дверь',
    isoDate: d3,
    date: `${formatIsoDateRu(d3)} · 23:00`,
    sessions: ['23:00', '01:20'],
    isNightOnly: true,
    passportWarning: true,
    cinema: 'Киномакс',
    city: 'Владимир',
    hall: 'Зал 2',
    format: '2D Digital',
    price: 1500,
    vipPrice: 1900,
    rating: '7.6',
    age: '18+',
    duration: '1 ч 47 мин',
    genre: 'Ужасы, мистика',
    director: 'Патрик Уилсон',
    cast: 'Тай Симпкинс, Патрик Уилсон, Роуз Бирн',
    description: 'Чтобы навсегда похоронить своих демонов, семья Ламберт должна погрузиться в пугающий Астрал глубже, чем когда-либо. Возрастное ограничение 18+: вход строго по паспорту РФ для подтверждения совершеннолетия.',
    poster: 'assets/still-astral-1.jpg',
    thumb: 'assets/poster-astral.jpg',
    category: 'horror',
    trailerEmbedUrl: 'https://rutube.ru/play/embed/a3276e48f376f20a82a10ea32c957aeb/',
    trailerWatchUrl: 'https://rutube.ru/video/a3276e48f376f20a82a10ea32c957aeb/',
    stills: [
      'assets/still-astral-1.jpg',
      'assets/still-astral-2.jpg',
      'assets/still-astral-3.jpg'
    ]
  },
  'conjuring': {
    id: 'conjuring',
    title: 'Заклятие 4: Последний обряд',
    isoDate: d4,
    date: `${formatIsoDateRu(d4)} · 23:30`,
    sessions: ['23:30', '02:15'],
    isNightOnly: true,
    passportWarning: true,
    cinema: 'Руськино',
    city: 'Владимир',
    hall: 'Зал 3',
    format: '2D Atmos',
    price: 1400,
    vipPrice: 1800,
    rating: '8.1',
    age: '18+',
    duration: '2 ч 15 мин',
    genre: 'Ужасы, детектив',
    director: 'Майкл Чавес',
    cast: 'Патрик Уилсон, Вера Фармига, Миа Томлинсон',
    description: 'Исследователи паранормальных явлений Эд и Лоррейн Уоррен берутся за самое пугающее дело в своей карьере. Возрастное ограничение 18+: обязательна проверка паспорта РФ на контроле.',
    poster: 'assets/still-conjuring-1.jpg',
    thumb: 'assets/poster-conjuring.jpg',
    category: 'horror',
    trailerEmbedUrl: 'https://rutube.ru/play/embed/4daf03fbb4f0ec8099ecefc621ad3ed7/',
    trailerWatchUrl: 'https://rutube.ru/video/4daf03fbb4f0ec8099ecefc621ad3ed7/',
    stills: [
      'assets/still-conjuring-1.jpg',
      'assets/still-conjuring-2.jpg',
      'assets/still-conjuring-3.jpg'
    ]
  }
  };
}

const DEFAULT_MOVIES_DATA = buildDefaultMoviesData();
const MOVIES_STORAGE_KEY = 'zkino_movies_v2';
const FEATURED_MOVIE_KEY = 'zkino_featured_movie_v2';
const SCHEDULE_MIGRATION_KEY = 'zkino_schedule_future_v4';

function cloneDefaultMovies() {
  return buildDefaultMoviesData();
}

function loadMoviesCatalog() {
  const freshDefaults = buildDefaultMoviesData();
  try {
    const raw = localStorage.getItem(MOVIES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        let changed = false;
        const needsMigration = !localStorage.getItem(SCHEDULE_MIGRATION_KEY);

        // Migrate / keep default movies always on strictly future days (> today)
        Object.keys(freshDefaults).forEach(defId => {
          if (parsed[defId]) {
            const m = parsed[defId];
            if (needsMigration || !m.isoDate || !isStrictlyFutureIsoDate(m.isoDate)) {
              m.cinema = freshDefaults[defId].cinema;
              m.hall = freshDefaults[defId].hall;
              m.isoDate = freshDefaults[defId].isoDate;
              m.date = freshDefaults[defId].date;
              m.sessions = freshDefaults[defId].sessions.slice();
              m.duration = freshDefaults[defId].duration;
              changed = true;
            }
          }
        });

        // Ensure any custom movies also have a valid future isoDate
        Object.values(parsed).forEach(m => {
          if (!freshDefaults[m.id]) {
            if (!m.isoDate || !isStrictlyFutureIsoDate(m.isoDate)) {
              const futureIso = getFutureIsoDate(5);
              m.isoDate = futureIso;
              const firstTime = (m.sessions && m.sessions[0]) || '18:00';
              m.date = `${formatIsoDateRu(futureIso)} · ${firstTime}`;
              changed = true;
            }
          }
        });

        if (needsMigration) {
          try { localStorage.setItem(SCHEDULE_MIGRATION_KEY, '1'); } catch (e) {}
          changed = true;
        }
        if (changed) saveMoviesCatalog(parsed);
        return parsed;
      }
    }
  } catch (e) {}
  try { localStorage.setItem(SCHEDULE_MIGRATION_KEY, '1'); } catch (e) {}
  saveMoviesCatalog(freshDefaults);
  return freshDefaults;
}

function saveMoviesCatalog(catalogObj) {
  try {
    localStorage.setItem(MOVIES_STORAGE_KEY, JSON.stringify(catalogObj || MOVIES_DATA));
    return true;
  } catch (e) {
    showToast('Не удалось сохранить в память браузера: выберите постер меньшего размера');
    return false;
  }
}

let MOVIES_DATA = loadMoviesCatalog();

function getFeaturedMovieId() {
  try {
    const saved = localStorage.getItem(FEATURED_MOVIE_KEY);
    if (saved && MOVIES_DATA[saved]) return saved;
  } catch (e) {}
  if (MOVIES_DATA['spiderman']) return 'spiderman';
  const keys = Object.keys(MOVIES_DATA);
  return keys.length > 0 ? keys[0] : null;
}

function setFeaturedMovieId(movieId) {
  try {
    localStorage.setItem(FEATURED_MOVIE_KEY, movieId || '');
  } catch (e) {}
}

// ==================== ACCOUNTS & ROLE STORAGE ====================
const DEFAULT_USERS = [
  {
    id: 'user_admin_1',
    username: 'bobka',
    password: '12345678',
    name: 'Bobka',
    email: 'bobka.admin@zkino.ru',
    phone: '+7 (999) 000-00-01',
    role: 'admin',
    permissions: ['admin_panel', 'manage_movies', 'manage_sessions', 'manage_users'],
    cards: [
      {
        id: 'card_bobka_1',
        number: '2200 1234 5678 9012',
        holder: 'BOBKA ADMIN',
        expiry: '09/28',
        brand: 'mir',
        isDefault: true
      },
      {
        id: 'card_bobka_2',
        number: '4276 3800 5555 4321',
        holder: 'BOBKA ADMIN',
        expiry: '11/27',
        brand: 'visa',
        isDefault: false
      }
    ]
  },
  {
    id: 'user_regular_1',
    username: 'aboba',
    password: '12345678',
    name: 'Aboba',
    email: 'aboba@zkino.ru',
    phone: '+7 (999) 111-22-33',
    role: 'user',
    permissions: ['book_tickets'],
    cards: [
      {
        id: 'card_aboba_1',
        number: '5469 1100 8888 7777',
        holder: 'ABOBA USER',
        expiry: '05/29',
        brand: 'mastercard',
        isDefault: true
      }
    ]
  }
];

const USERS_CLEAN_MIGRATION_KEY = 'zkino_users_clean_v5';

function getUsersDatabase() {
  try {
    // One-time cleanup requested by user: remove extra test accounts and restore clean bobka + aboba (12345678)
    if (!localStorage.getItem(USERS_CLEAN_MIGRATION_KEY)) {
      const cleanUsers = JSON.parse(JSON.stringify(DEFAULT_USERS));
      saveUsersDatabase(cleanUsers);
      localStorage.setItem(USERS_CLEAN_MIGRATION_KEY, '1');
      try {
        const curRaw = localStorage.getItem('zkino_current_user');
        if (curRaw) {
          const cur = JSON.parse(curRaw);
          const match = cleanUsers.find(u => u.username.toLowerCase() === String(cur.username || '').toLowerCase());
          localStorage.setItem('zkino_current_user', JSON.stringify(match || cleanUsers[0]));
        }
      } catch (e) {}
      return cleanUsers;
    }

    const raw = localStorage.getItem('zkino_users');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        let changed = false;
        parsed.forEach(u => {
          if (u.username === 'bobka' && !u.role) {
            u.id = u.id || 'user_admin_1';
            u.role = 'admin';
            u.permissions = ['admin_panel', 'manage_movies', 'manage_sessions', 'manage_users'];
            changed = true;
          } else if (!u.role) {
            u.role = 'user';
            u.permissions = ['book_tickets'];
            changed = true;
          }
        });
        if (changed) saveUsersDatabase(parsed);
        return parsed;
      }
    }
  } catch (e) {}
  const fallback = JSON.parse(JSON.stringify(DEFAULT_USERS));
  saveUsersDatabase(fallback);
  return fallback;
}

function saveUsersDatabase(users) {
  try {
    localStorage.setItem('zkino_users', JSON.stringify(users));
  } catch (e) {}
}

function findUserByCredentials(loginOrPhoneOrEmail) {
  const users = getUsersDatabase();
  const q = String(loginOrPhoneOrEmail || '').trim().toLowerCase();
  if (!q) return null;
  const qDigits = q.replace(/\D/g, '');

  return users.find(u => {
    const uname = String(u.username || '').trim().toLowerCase();
    const uemail = String(u.email || '').trim().toLowerCase();
    const uphone = String(u.phone || '').trim().toLowerCase();
    const uphoneDigits = uphone.replace(/\D/g, '');

    if (uname && uname === q) return true;
    if (uemail && uemail === q) return true;
    if (uphone && uphone === q) return true;
    // Match by phone digits ONLY when the query actually contains a phone number (>= 6 digits)
    if (qDigits.length >= 6 && uphoneDigits.length >= 6 && uphoneDigits === qDigits) return true;
    return false;
  });
}

function isCurrentUserAdmin() {
  return Boolean(state.isLoggedIn && state.user && state.user.role === 'admin');
}

function syncCurrentUserToStorage(updatedUser, previousUsername = null) {
  const users = getUsersDatabase();
  const idx = users.findIndex(u =>
    (updatedUser.id && u.id === updatedUser.id) ||
    (previousUsername && u.username === previousUsername) ||
    u.username === updatedUser.username
  );
  if (idx !== -1) {
    users[idx] = updatedUser;
  } else {
    users.push(updatedUser);
  }
  saveUsersDatabase(users);
  state.user = updatedUser;
  try {
    localStorage.setItem('zkino_current_user', JSON.stringify(updatedUser));
  } catch (e) {}
  updateUserProfileUI();
}

function getInitialCurrentUser() {
  try {
    const saved = localStorage.getItem('zkino_current_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      const users = getUsersDatabase();
      const fresh = users.find(u =>
        (parsed.id && u.id === parsed.id) ||
        (parsed.username && u.username.toLowerCase() === parsed.username.toLowerCase())
      );
      if (fresh) return fresh;
      return parsed;
    }
  } catch (e) {}
  return DEFAULT_USERS[0];
}

const TICKETS_STORAGE_KEY = 'zkino_tickets_v2';
const TICKETS_MIGRATION_KEY = 'zkino_tickets_future_v4';
const TICKETS_GROUP_MIGRATION_KEY = 'zkino_tickets_grouped_v5';

function getTicketSeats(t) {
  if (!t) return [];
  if (Array.isArray(t.seats) && t.seats.length > 0) {
    return t.seats
      .map(s => ({ row: Number(s.row), col: Number(s.col), isVip: Boolean(s.isVip) }))
      .sort((a, b) => (a.row - b.row) || (a.col - b.col));
  }
  if (t.row !== undefined && t.col !== undefined) {
    return [{ row: Number(t.row), col: Number(t.col), isVip: Boolean(t.isVip) }];
  }
  return [];
}

function formatTicketSeatsText(t, asHtml = false) {
  const seats = getTicketSeats(t);
  if (seats.length === 0) return 'Место не указано';

  const byRow = new Map();
  seats.forEach(s => {
    if (!byRow.has(s.row)) byRow.set(s.row, []);
    byRow.get(s.row).push(s);
  });

  const parts = [];
  let hasAnyVip = false;
  for (const [rowNum, rowSeats] of byRow.entries()) {
    const cols = rowSeats.map(s => s.col).join(', ');
    if (rowSeats.some(s => s.isVip)) hasAnyVip = true;
    const seatWord = rowSeats.length === 1 ? 'Место' : 'Места';
    parts.push(`Ряд ${rowNum} · ${seatWord} ${cols}`);
  }

  const joined = parts.join('; ');
  if (!hasAnyVip) return joined;
  return asHtml
    ? `${joined} <span class="vip-seat-pill">VIP</span>`
    : `${joined} (VIP)`;
}

function mergeSeatArrays(seatsA, seatsB) {
  const map = new Map();
  [...(seatsA || []), ...(seatsB || [])].forEach(s => {
    const row = Number(s.row);
    const col = Number(s.col);
    if (!Number.isFinite(row) || !Number.isFinite(col)) return;
    map.set(`${row}-${col}`, { row, col, isVip: Boolean(s.isVip) });
  });
  return Array.from(map.values()).sort((a, b) => (a.row - b.row) || (a.col - b.col));
}

function groupActiveTicketsByScreening(ticketsArr) {
  const result = [];
  const activeByKey = new Map();

  (ticketsArr || []).forEach(rawTicket => {
    if (!rawTicket) return;
    const seats = getTicketSeats(rawTicket);
    const normalized = {
      ...rawTicket,
      seats,
      row: seats[0] ? seats[0].row : rawTicket.row,
      col: seats[0] ? seats[0].col : rawTicket.col,
      isVip: seats.some(s => s.isVip)
    };

    const owner = String(normalized.ownerUsername || '__guest__').toLowerCase();
    if (normalized.status !== 'active' || owner === '__guest__') {
      result.push(normalized);
      return;
    }

    const key = `${owner}|${normalized.movieId || ''}|${normalized.sessionDate || ''}|${normalized.sessionTime || ''}`;
    const existing = activeByKey.get(key);
    if (existing) {
      const mergedSeats = mergeSeatArrays(existing.seats, normalized.seats);
      existing.seats = mergedSeats;
      existing.row = mergedSeats[0] ? mergedSeats[0].row : existing.row;
      existing.col = mergedSeats[0] ? mergedSeats[0].col : existing.col;
      existing.isVip = mergedSeats.some(s => s.isVip);
      existing.price = (Number(existing.price) || 0) + (Number(normalized.price) || 0);
      existing.refundAmount = (Number(existing.refundAmount) || 0) + (Number(normalized.refundAmount) || Number(normalized.price) || 0);
      // Clean legacy split suffix like ZK-849201-1 -> ZK-849201
      if (/^ZK-\d+-\d+$/.test(existing.id)) {
        const cleanId = existing.id.replace(/-\d+$/, '');
        if (!result.some(item => item !== existing && item.id === cleanId)) {
          existing.id = cleanId;
        }
      }
    } else {
      activeByKey.set(key, normalized);
      result.push(normalized);
    }
  });

  return result;
}

function buildDefaultTickets() {
  const d1 = getFutureIsoDate(1);
  const d1Ru = formatIsoDateRu(d1);
  return [
    {
      id: 'ZK-849201',
      ownerUsername: 'bobka',
      ownerName: 'Bobka',
      movieId: 'avengers-endgame',
      movieTitle: 'Мстители: финал',
      movieThumb: 'assets/poster-avengers-endgame.png',
      movieCinema: 'Руськино',
      movieCity: 'Владимир',
      movieHall: 'Зал 2',
      movieFormat: '3D Laser',
      movieAge: '16+',
      passportWarning: false,
      sessionIsoDate: d1,
      sessionDate: d1Ru,
      sessionTime: '19:30',
      seats: [
        { row: 5, col: 7, isVip: true },
        { row: 5, col: 8, isVip: true }
      ],
      row: 5,
      col: 7,
      isVip: true,
      price: 4400,
      status: 'active',
      purchasedAt: 'Сегодня, 12:15',
      refundRequestedAt: null,
      refundAmount: 4400
    },
    {
      id: 'ZK-849305',
      ownerUsername: 'aboba',
      ownerName: 'Aboba',
      movieId: 'spiderman',
      movieTitle: 'Человек паук: новый день',
      movieThumb: 'assets/poster-spiderman.png',
      movieCinema: 'Руськино',
      movieCity: 'Владимир',
      movieHall: 'Зал 1',
      movieFormat: 'IMAX 3D',
      movieAge: '16+',
      passportWarning: false,
      sessionIsoDate: d1,
      sessionDate: d1Ru,
      sessionTime: '14:00',
      seats: [
        { row: 4, col: 2, isVip: false }
      ],
      row: 4,
      col: 2,
      isVip: false,
      price: 1800,
      status: 'active',
      purchasedAt: 'Сегодня, 14:20',
      refundRequestedAt: null,
      refundAmount: 1800
    }
  ];
}

function loadTicketsDatabase() {
  const defaults = buildDefaultTickets();
  const d1 = getFutureIsoDate(1);
  const d1Ru = formatIsoDateRu(d1);
  try {
    const raw = localStorage.getItem(TICKETS_STORAGE_KEY);
    if (raw) {
      let parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        let changed = false;
        if (!localStorage.getItem(TICKETS_MIGRATION_KEY)) {
          // Refresh outdated default tickets to future date
          parsed.forEach(t => {
            if (t.id === 'ZK-849201-1' || t.id === 'ZK-849201-2' || t.id === 'ZK-849201') {
              t.sessionIsoDate = d1;
              t.sessionDate = d1Ru;
              t.sessionTime = '19:30';
              t.movieHall = 'Зал 2';
              changed = true;
            }
          });
          // Ensure demo ticket from aboba exists so admin can immediately verify multi-account tickets
          if (!parsed.some(t => (t.ownerUsername || '').toLowerCase() === 'aboba')) {
            parsed.push(defaults[1]);
            changed = true;
          }
          try { localStorage.setItem(TICKETS_MIGRATION_KEY, '1'); } catch (e) {}
        }
        if (!localStorage.getItem(TICKETS_GROUP_MIGRATION_KEY)) {
          parsed = groupActiveTicketsByScreening(parsed);
          changed = true;
          try { localStorage.setItem(TICKETS_GROUP_MIGRATION_KEY, '1'); } catch (e) {}
        }
        // Completed refunds disappear once the page is closed/reloaded
        const withoutCompletedRefunds = parsed.filter(t => !(t && t.status === 'cancelled' && t.refundStatus === 'completed'));
        if (withoutCompletedRefunds.length !== parsed.length) {
          parsed = withoutCompletedRefunds;
          changed = true;
        }
        if (changed) saveTicketsDatabase(parsed);
        return parsed;
      }
    }
  } catch (e) {}
  try {
    localStorage.setItem(TICKETS_MIGRATION_KEY, '1');
    localStorage.setItem(TICKETS_GROUP_MIGRATION_KEY, '1');
  } catch (e) {}
  saveTicketsDatabase(defaults);
  return defaults;
}

function saveTicketsDatabase(ticketsArr) {
  try {
    localStorage.setItem(TICKETS_STORAGE_KEY, JSON.stringify(ticketsArr || state.tickets));
  } catch (e) {}
}

function getCurrentUserTickets() {
  if (!state.isLoggedIn || !state.user) return [];
  const uname = (state.user.username || '').toLowerCase();
  return (state.tickets || []).filter(t => (t.ownerUsername || '').toLowerCase() === uname);
}

function getTicketRefundStatus(t) {
  return (t && t.refundStatus === 'completed') ? 'completed' : 'processing';
}

function purgeCompletedRefunds() {
  if (!Array.isArray(state.tickets)) return false;
  const before = state.tickets.length;
  state.tickets = state.tickets.filter(t => !(t && t.status === 'cancelled' && t.refundStatus === 'completed'));
  if (state.tickets.length !== before) {
    saveTicketsDatabase(state.tickets);
    updateUserProfileUI();
    return true;
  }
  return false;
}

function getTicketMovieInfo(t) {
  const catalogMovie = MOVIES_DATA[t.movieId] || null;
  const sessionDate = t.sessionDate || (catalogMovie ? catalogMovie.date.split('·')[0].trim() : '14 ноября');
  const sessionTime = t.sessionTime || (catalogMovie ? (catalogMovie.date.split('·')[1] || '20:00').trim() : '20:00');
  return {
    title: t.movieTitle || (catalogMovie ? catalogMovie.title : 'Киносеанс'),
    thumb: t.movieThumb || (catalogMovie ? catalogMovie.thumb : 'assets/poster-spiderman.png'),
    cinema: t.movieCinema || (catalogMovie ? catalogMovie.cinema : 'Руськино'),
    city: t.movieCity || (catalogMovie ? catalogMovie.city : 'Владимир'),
    hall: t.movieHall || (catalogMovie ? catalogMovie.hall : 'Зал 1'),
    format: t.movieFormat || (catalogMovie ? catalogMovie.format : '2D'),
    age: t.movieAge || (catalogMovie ? catalogMovie.age : '12+'),
    passportWarning: Boolean(t.passportWarning || t.movieAge === '18+' || (catalogMovie && (catalogMovie.passportWarning || catalogMovie.age === '18+'))),
    dateLabel: `${sessionDate} · ${sessionTime}`,
    sessionDate,
    sessionTime
  };
}

// Hall Seat Layout specification from Figma Node 38:2
// 1 = Free Standard, 0 = Occupied ('×'), Row 5 = VIP (index 4)
const SEAT_LAYOUT = [
  // Row 1: 1, 2, x, x, 5, 6, 7, 8
  [1, 1, 0, 0, 1, 1, 1, 1],
  // Row 2: 1, 2, 3, 4, 5, x, 7, 8
  [1, 1, 1, 1, 1, 0, 1, 1],
  // Row 3: 1, x, x, 4, 5, 6, x, 8
  [1, 0, 0, 1, 1, 1, 0, 1],
  // Row 4: 1, 2, 3, 4, x, x, 7, 8
  [1, 1, 1, 1, 0, 0, 1, 1],
  // Row 5 (VIP Row): 1, 2, x, 4, 5, 6, 7, 8
  [1, 1, 0, 1, 1, 1, 1, 1]
];

// App Global State
const state = {
  currentView: 'home',
  navigationHistory: ['home'],
  currentMovieId: 'avengers-endgame',
  currentMovieDate: formatIsoDateRu(getFutureIsoDate(1)),
  currentMovieSession: '19:30',
  selectedSeats: [],
  isProcessingPayment: false,
  activePaymentMethod: 'card', // 'card' | 'sbp'
  selectedPaymentCardId: null, // Selected card ID in payment flow
  isLoggedIn: true,
  user: getInitialCurrentUser(),
  tempRegData: null,
  tempProfileEditData: null,
  activeTicketsTab: 'active', // 'active' | 'cancelled'
  // Individual Tickets Collection persisted in localStorage per account
  tickets: loadTicketsDatabase(),
  pendingCancelTicketId: null, // ticket ID targeted for cancellation
  activeRefundModalTicketId: null, // ticket ID opened in refund status modal
  activeFilter: 'all',
  activeFormat: 'Все',
  adminActiveTab: 'schedule',
  adminScheduleDateIso: getFutureIsoDate(1),
  adminAgeFilter: 'all',
  adminTicketStatusFilter: 'all',
  adminSelectedSessions: [],
  adminPendingDeleteMovieId: null,
  adminTempPosterDataUrl: '',
  selectedCity: 'Владимир',
  selectedDateIso: 'all',
  selectedDate: 'Все дни',
  theme: 'light', // 'light' | 'dark'
  qrTimerSeconds: 15 * 60,
  qrTimerInterval: null
};

// Format currency
function formatRub(val) {
  return new Intl.NumberFormat('ru-RU').format(val) + ' ₽';
}

// Set View Mode (Phone Mockup vs Fluid Desktop)
function setViewMode(mode) {
  const body = document.body;
  const btnPhone = document.getElementById('btnPhoneMode');
  const btnFluid = document.getElementById('btnFluidMode');

  if (mode === 'fluid') {
    body.classList.remove('phone-mode');
    body.classList.add('fluid-mode');
    btnFluid.classList.add('active');
    btnPhone.classList.remove('active');
  } else {
    body.classList.remove('fluid-mode');
    body.classList.add('phone-mode');
    btnPhone.classList.add('active');
    btnFluid.classList.remove('active');
  }
}

// Dark / Light Theme Toggle
function toggleTheme() {
  const root = document.documentElement;
  const currentTheme = root.getAttribute('data-theme') || 'light';
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', newTheme);
  state.theme = newTheme;

  const themeIcon = document.getElementById('themeToggleBtn');
  if (themeIcon) {
    themeIcon.innerHTML = newTheme === 'dark' 
      ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg> <span>Светлая</span>'
      : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg> <span>Кино-тема</span>';
  }
  const mobileThemeIcon = document.getElementById('mobileThemeToggleBtn');
  if (mobileThemeIcon) {
    mobileThemeIcon.innerHTML = newTheme === 'dark'
      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>'
      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  }
  showToast(newTheme === 'dark' ? 'Включена ночная кино-тема' : 'Включена светлая тема');
}

// Router: Navigate to view
function navigateTo(viewName, addToHistory = true) {
  // RBAC Guard: protect admin panel from non-admin users
  if (viewName === 'admin' && !isCurrentUserAdmin()) {
    showToast('Доступ разрешён только администратору');
    viewName = 'home';
  }

  const views = [
    'home', 'afisha', 'booking', 'payment', 
    'payment-failed', 'payment-success', 'tickets', 
    'search', 'profile', 'admin'
  ];

  views.forEach(v => {
    const el = document.getElementById('view-' + v);
    if (el) {
      if (v === viewName) {
        el.style.display = 'block';
        el.classList.add('view-fade-in');
      } else {
        el.style.display = 'none';
        el.classList.remove('view-fade-in');
      }
    }
  });

  const prevView = state.currentView;
  if (
    (prevView === 'admin' && viewName !== 'admin') ||
    (prevView === 'tickets' && state.activeTicketsTab === 'cancelled' && viewName !== 'tickets')
  ) {
    purgeCompletedRefunds();
  }

  if (addToHistory && state.currentView !== viewName) {
    state.navigationHistory.push(viewName);
  }
  state.currentView = viewName;

  // Header back button visibility (hidden on main tabs)
  const isMainTab = ['home', 'afisha', 'tickets', 'search', 'profile'].includes(viewName);
  const backBtn = document.getElementById('headerBackBtn');
  if (backBtn) {
    backBtn.style.display = isMainTab ? 'none' : 'flex';
  }

  // Update Bottom Nav active state
  document.querySelectorAll('.nav-item').forEach(btn => {
    const nav = btn.getAttribute('data-nav');
    btn.classList.toggle('active', nav === viewName);
  });

  // Update Desktop Nav active state
  document.querySelectorAll('.desktop-nav-link').forEach(link => {
    const tab = link.getAttribute('data-tab');
    link.classList.toggle('active', tab === viewName);
  });

  // Update Header Admin button active state
  const headerAdminBtn = document.getElementById('headerAdminBtn');
  if (headerAdminBtn) {
    headerAdminBtn.classList.toggle('active', viewName === 'admin');
  }

  // Scroll content area to top
  const scroller = document.querySelector('.content-scroll');
  if (scroller) scroller.scrollTop = 0;
  if (document.body.classList.contains('fluid-mode')) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Special view updates
  if (viewName === 'search') {
    renderSearchResults(document.getElementById('searchInput')?.value || '');
  } else if (viewName === 'tickets') {
    renderTickets();
  } else if (viewName === 'admin') {
    renderAdminPanel();
  }
}

// Navigate Back in history
function navigateBack() {
  if (state.navigationHistory.length > 1) {
    state.navigationHistory.pop();
    const prev = state.navigationHistory[state.navigationHistory.length - 1];
    navigateTo(prev, false);
  } else {
    navigateTo('home', false);
  }
}

function getOccupiedSeatsSet(movieId, sessionDate, sessionTime) {
  const occupied = new Set();
  SEAT_LAYOUT.forEach((row, rIdx) => {
    row.forEach((isFree, cIdx) => {
      if (isFree === 0) occupied.add(`${rIdx + 1}-${cIdx + 1}`);
    });
  });

  (state.tickets || []).forEach(t => {
    if (t.status !== 'active') return;
    if (t.movieId !== movieId) return;
    const tDate = t.sessionDate || '';
    const tTime = t.sessionTime || '';
    if (tDate === sessionDate && tTime === sessionTime) {
      getTicketSeats(t).forEach(s => {
        occupied.add(`${s.row}-${s.col}`);
      });
    }
  });
  return occupied;
}

function pickInitialFreeSeat(movieId, sessionDate, sessionTime) {
  const occupied = getOccupiedSeatsSet(movieId, sessionDate, sessionTime);
  // Prefer a good central seat if available
  const preferred = [
    { row: 4, col: 3, isVip: false },
    { row: 4, col: 4, isVip: false },
    { row: 5, col: 6, isVip: true },
    { row: 5, col: 8, isVip: true }
  ];
  for (const s of preferred) {
    if (!occupied.has(`${s.row}-${s.col}`)) return [s];
  }
  for (let r = 0; r < SEAT_LAYOUT.length; r++) {
    for (let c = 0; c < SEAT_LAYOUT[r].length; c++) {
      const rowNum = r + 1;
      const colNum = c + 1;
      if (!occupied.has(`${rowNum}-${colNum}`)) {
        return [{ row: rowNum, col: colNum, isVip: rowNum === 5 }];
      }
    }
  }
  return [];
}

// Start Booking Flow for selected movie
function startBooking(movieId) {
  if (MOVIES_DATA[movieId]) {
    state.currentMovieId = movieId;
  } else if (!MOVIES_DATA[state.currentMovieId]) {
    const fb = getFallbackMovie();
    if (!fb) {
      showToast('Нет доступных фильмов для бронирования');
      return;
    }
    state.currentMovieId = fb.id;
  }
  const movie = MOVIES_DATA[state.currentMovieId];
  if (!movie) return;

  const sessionDate = (movie.date || '').split('·')[0].trim() || state.selectedDate || '14 ноября';
  state.currentMovieDate = sessionDate;

  // Render Session pills first so state.currentMovieSession is set
  renderBookingSessions(movie);

  // Update booking screen content
  document.getElementById('bookingMovieThumb').src = movie.thumb;
  document.getElementById('bookingMovieTitle').textContent = movie.title;
  document.getElementById('bookingMovieDate').textContent = `${state.currentMovieDate} · ${state.currentMovieSession}`;
  document.getElementById('bookingMovieCinema').textContent = `${movie.cinema} (г. ${movie.city}) · ${movie.hall}`;
  
  const formatEl = document.getElementById('bookingMovieFormat');
  if (formatEl) formatEl.textContent = movie.format;

  // 18+ Passport Warning Banner
  const warningEl = document.getElementById('bookingPassportWarning');
  if (warningEl) {
    warningEl.style.display = (movie.passportWarning || movie.age === '18+') ? 'flex' : 'none';
  }

  // Pick first free seat for this movie + date + session
  state.selectedSeats = pickInitialFreeSeat(movie.id, state.currentMovieDate, state.currentMovieSession);
  updateBookingSummary();
  renderHallGrid();

  navigateTo('booking');
}

// Render dynamic session buttons in booking screen
function renderBookingSessions(movie) {
  const container = document.getElementById('bookingSessionPills');
  const noteEl = document.getElementById('bookingSessionModeNote');
  if (!container) return;

  const sessions = movie.sessions || ['18:00', '20:00'];
  const isNight = Boolean(movie.isNightOnly);

  if (noteEl) {
    noteEl.textContent = 'Выберите время сеанса';
    noteEl.style.color = 'var(--text-secondary)';
    noteEl.style.fontWeight = '400';
  }

  state.currentMovieSession = sessions[0];

  container.innerHTML = sessions.map((sess, idx) => `
    <button type="button" class="session-time-pill ${isNight ? 'night-pill' : ''} ${idx === 0 ? 'active' : ''}" 
      onclick="selectBookingSession('${sess}', this)">
      ${sess}
    </button>
  `).join('');
}

function selectBookingSession(time, btn) {
  state.currentMovieSession = time;
  document.querySelectorAll('.session-time-pill').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const dateEl = document.getElementById('bookingMovieDate');
  if (dateEl) {
    dateEl.textContent = `${state.currentMovieDate} · ${state.currentMovieSession}`;
  }

  // Filter out any selected seats that are already booked on the newly selected session
  const occupied = getOccupiedSeatsSet(state.currentMovieId, state.currentMovieDate, state.currentMovieSession);
  state.selectedSeats = state.selectedSeats.filter(s => !occupied.has(`${s.row}-${s.col}`));
  if (state.selectedSeats.length === 0) {
    state.selectedSeats = pickInitialFreeSeat(state.currentMovieId, state.currentMovieDate, state.currentMovieSession);
  }

  updateBookingSummary();
  renderHallGrid();
  showToast(`Выбрано время сеанса: ${time}`);
}

// Calculate total for all selected seats
function calculateTotalPrice() {
  const movie = MOVIES_DATA[state.currentMovieId] || getFallbackMovie();
  if (!movie) return 0;
  return state.selectedSeats.reduce((sum, seat) => {
    return sum + (seat.isVip ? movie.vipPrice : movie.price);
  }, 0);
}

// Update Booking text and price summary
function updateBookingSummary() {
  const movie = MOVIES_DATA[state.currentMovieId] || getFallbackMovie();
  if (!movie) return;
  const count = state.selectedSeats.length;

  if (count === 0) {
    document.getElementById('bookingSeatLabel').textContent = 'Места не выбраны';
    document.getElementById('hallHeaderSeat').textContent = 'Выберите места на схеме';
    document.getElementById('bookingTicketPrice').textContent = '0 ₽';
    document.getElementById('bookingTotalPrice').textContent = '0 ₽';
    document.getElementById('bookingPayBtn').disabled = true;
    return;
  }

  document.getElementById('bookingPayBtn').disabled = false;

  // Format list of selected seats
  const seatsDesc = state.selectedSeats.map(s => `Р${s.row}·М${s.col}${s.isVip ? ' (VIP)' : ''}`).join(', ');
  document.getElementById('bookingSeatLabel').textContent = `${movie.hall} · ${seatsDesc}`;
  document.getElementById('hallHeaderSeat').textContent = seatsDesc;

  const total = calculateTotalPrice();
  const noun = getNoun(count, 'билет', 'билета', 'билетов');
  document.getElementById('bookingTicketCountLabel').textContent = `${count} ${noun}`;
  document.getElementById('bookingTicketPrice').textContent = formatRub(total);
  document.getElementById('bookingTotalPrice').textContent = formatRub(total);
  document.getElementById('bookingPayBtnText').textContent = `Перейти к оплате · ${formatRub(total)}`;
}

// Render Cinema Hall Armchairs (Realistic Seats with Live Persisted Bookings)
function renderHallGrid() {
  const grid = document.getElementById('seatGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const movie = MOVIES_DATA[state.currentMovieId] || getFallbackMovie();
  if (!movie) return;

  const occupied = getOccupiedSeatsSet(movie.id, state.currentMovieDate, state.currentMovieSession);

  SEAT_LAYOUT.forEach((row, rowIdx) => {
    const rowNum = rowIdx + 1;
    const isVipRow = (rowNum === 5);
    const rowEl = document.createElement('div');
    rowEl.className = 'seat-row' + (isVipRow ? ' vip-row' : '');

    // Left row number
    const numLeft = document.createElement('div');
    numLeft.className = 'seat-row-number';
    numLeft.textContent = rowNum;
    rowEl.appendChild(numLeft);

    // Row Seats
    const seatsWrap = document.createElement('div');
    seatsWrap.className = 'seat-row-chairs';

    row.forEach((isFree, colIdx) => {
      const colNum = colIdx + 1;
      const isTaken = occupied.has(`${rowNum}-${colNum}`);
      const isSelected = !isTaken && state.selectedSeats.some(s => s.row === rowNum && s.col === colNum);

      const seatBtn = document.createElement('button');
      seatBtn.type = 'button';
      seatBtn.className = 'seat-chair';
      
      let statusClass = 'free';
      if (isTaken) {
        statusClass = 'taken';
      } else if (isSelected) {
        statusClass = 'selected';
      } else if (isVipRow) {
        statusClass = 'vip';
      }
      seatBtn.classList.add(statusClass);

      const seatPrice = isVipRow ? movie.vipPrice : movie.price;
      const tooltip = isTaken 
        ? `Ряд ${rowNum}, Место ${colNum} — Занято`
        : `Ряд ${rowNum}, Место ${colNum}${isVipRow ? ' (VIP)' : ''} — ${formatRub(seatPrice)}`;
      seatBtn.title = tooltip;

      // Realistic Cinema Armchair SVG
      seatBtn.innerHTML = `
        <svg class="chair-svg" viewBox="0 0 32 30" width="30" height="28" aria-hidden="true">
          <!-- Backrest -->
          <path class="chair-back" d="M6 3 a3 3 0 0 1 3-3 h14 a3 3 0 0 1 3 3 v13 a2 2 0 0 1-2 2 h-16 a2 2 0 0 1-2-2 z"/>
          <!-- Armrests -->
          <rect class="chair-arm left" x="1" y="8" width="4" height="16" rx="2"/>
          <rect class="chair-arm right" x="27" y="8" width="4" height="16" rx="2"/>
          <!-- Cushion Base -->
          <path class="chair-cushion" d="M5 14 a2 2 0 0 1 2-2 h18 a2 2 0 0 1 2 2 v10 a3 3 0 0 1-3 3 h-16 a3 3 0 0 1-3-3 z"/>
          <!-- Seat Number / Cross -->
          <text class="chair-num" x="16" y="22" text-anchor="middle">${isTaken ? '×' : colNum}</text>
        </svg>
      `;

      if (!isTaken) {
        seatBtn.onclick = () => toggleSeat(rowNum, colNum, isVipRow);
      }

      seatsWrap.appendChild(seatBtn);
    });

    rowEl.appendChild(seatsWrap);

    // Right row number
    const numRight = document.createElement('div');
    numRight.className = 'seat-row-number';
    numRight.textContent = rowNum;
    rowEl.appendChild(numRight);

    grid.appendChild(rowEl);
  });
}

// Toggle Seat Selection (Multi-seat support)
function toggleSeat(row, col, isVip) {
  const existingIdx = state.selectedSeats.findIndex(s => s.row === row && s.col === col);
  
  if (existingIdx > -1) {
    state.selectedSeats.splice(existingIdx, 1);
  } else {
    if (state.selectedSeats.length >= 6) {
      showToast('Можно выбрать не более 6 билетов в одном заказе');
      return;
    }
    state.selectedSeats.push({ row, col, isVip });
  }

  updateBookingSummary();
  renderHallGrid();
}

// Proceed from Booking to Payment View (05)
function proceedToPayment() {
  if (state.selectedSeats.length === 0) {
    showToast('Пожалуйста, выберите хотя бы одно место');
    return;
  }

  const movie = MOVIES_DATA[state.currentMovieId];
  const total = calculateTotalPrice();
  const seatsText = state.selectedSeats.map(s => `Р${s.row}·М${s.col}${s.isVip ? ' (VIP)' : ''}`).join(', ');
  const sessionTime = state.currentMovieSession || (movie.sessions && movie.sessions[0]) || '20:00';

  document.getElementById('payMovieTitle').textContent = movie.title;
  document.getElementById('payMovieDate').textContent = `${movie.date.split('·')[0].trim()} · ${sessionTime}`;
  document.getElementById('payMovieCinema').textContent = `${movie.cinema} (г. ${movie.city}) · ${movie.hall}`;
  document.getElementById('paySeatLabel').textContent = `${movie.hall} · ${seatsText}`;
  document.getElementById('payAmount').textContent = formatRub(total);
  document.getElementById('payCardBtnAmount').textContent = formatRub(total);
  document.getElementById('paySbpBtnAmount').textContent = formatRub(total);

  // 18+ Passport Warning Banner
  const payWarning = document.getElementById('paymentPassportWarning');
  if (payWarning) {
    payWarning.style.display = (movie.passportWarning || movie.age === '18+') ? 'flex' : 'none';
  }

  // Update card mockup amount
  document.getElementById('cardMockTotal').textContent = formatRub(total);

  // Default to saved primary card if available (hiding manual fields)
  state.selectedPaymentCardId = null;

  // Render Saved Cards
  renderPaymentSavedCards();

  // Reset payment method to card
  switchPaymentMethod('card');

  navigateTo('payment');
}

// Switch Payment Method (Card vs SBP)
function switchPaymentMethod(method) {
  state.activePaymentMethod = method;

  const btnCard = document.getElementById('tabPayCard');
  const btnSbp = document.getElementById('tabPaySbp');
  const panelCard = document.getElementById('panelPayCard');
  const panelSbp = document.getElementById('panelPaySbp');

  if (method === 'card') {
    btnCard.classList.add('active');
    btnSbp.classList.remove('active');
    panelCard.style.display = 'block';
    panelSbp.style.display = 'none';
  } else {
    btnSbp.classList.add('active');
    btnCard.classList.remove('active');
    panelSbp.style.display = 'block';
    panelCard.style.display = 'none';
  }
}

// Credit Card Input Formatters & Live Mockup
function onCardNumberInput(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 16);
  let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
  input.value = formatted;

  const displayEl = document.getElementById('cardMockNumber');
  if (displayEl) displayEl.textContent = formatted || '•••• •••• •••• ••••';

  // Detect card brand
  const brandEl = document.getElementById('cardMockBrand');
  if (brandEl) {
    if (val.startsWith('2')) {
      brandEl.textContent = 'МИР';
    } else if (val.startsWith('4')) {
      brandEl.textContent = 'VISA';
    } else if (val.startsWith('5')) {
      brandEl.textContent = 'MC';
    } else {
      brandEl.textContent = 'МИР';
    }
  }
}

function onCardExpiryInput(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 4);
  if (val.length >= 2) {
    val = val.substring(0, 2) + '/' + val.substring(2);
  }
  input.value = val;

  const displayEl = document.getElementById('cardMockExpiry');
  if (displayEl) displayEl.textContent = val || '••/••';
}

function onCardCvcInput(input) {
  input.value = input.value.replace(/\D/g, '').substring(0, 3);
}

function onCardHolderInput(input) {
  const err = document.getElementById('cardHolderErrorMsg');
  const hasCyrillic = /[а-яА-ЯёЁ]/.test(input.value);

  if (hasCyrillic) {
    if (err) err.classList.add('visible');
    input.classList.add('form-input-error');
    input.value = input.value.replace(/[а-яА-ЯёЁ]/g, '');
  } else {
    if (err) err.classList.remove('visible');
    input.classList.remove('form-input-error');
  }

  let val = input.value.replace(/[^a-zA-Z\s]/g, '').toUpperCase().substring(0, 24);
  input.value = val;

  const displayEl = document.getElementById('cardMockHolder');
  if (displayEl) displayEl.textContent = val || 'CARD HOLDER';
}

// Submit Card Payment
function submitCardPayment() {
  if (state.isProcessingPayment) return;
  if (!state.selectedSeats || state.selectedSeats.length === 0) {
    showToast('Выберите места перед оплатой');
    navigateTo('booking');
    return;
  }

  const selectedSavedCard = (
    state.isLoggedIn &&
    state.user &&
    Array.isArray(state.user.cards) &&
    state.selectedPaymentCardId &&
    state.selectedPaymentCardId !== 'new_card'
  ) ? state.user.cards.find(c => c.id === state.selectedPaymentCardId) : null;

  let paymentMethodLabel = 'Банковская карта';

  if (selectedSavedCard) {
    // Paying directly with an already saved card — no manual inputs required
    const savedLast4 = String(selectedSavedCard.number || '').replace(/\s/g, '').slice(-4);
    paymentMethodLabel = savedLast4 ? `Банковская карта •••• ${savedLast4}` : 'Банковская карта';
  } else {
    const cardNum = document.getElementById('cardInputNumber').value.replace(/\s/g, '');
    if (cardNum.length < 16) {
      showToast('Введите корректный 16-значный номер карты');
      return;
    }

    const exp = document.getElementById('cardInputExpiry').value;
    if (exp.length < 5) {
      showToast('Введите срок действия карты (ММ/ГГ)');
      return;
    }

    const cvc = document.getElementById('cardInputCvc').value.replace(/\D/g, '');
    if (!/^\d{3}$/.test(cvc)) {
      showToast('Введите 3 цифры CVC/CVV кода');
      return;
    }

    const holder = document.getElementById('cardInputHolder').value.trim();
    const errHolder = document.getElementById('cardHolderErrorMsg');
    if (!holder || /[а-яА-ЯёЁ]/.test(holder) || !/^[A-Z\s]+$/.test(holder)) {
      if (errHolder) errHolder.classList.add('visible');
      showToast('Имя на карте должно быть строго латиницей (A-Z)');
      return;
    } else if (errHolder) {
      errHolder.classList.remove('visible');
    }

    // Optionally save card to profile if checked
    const saveCheck = document.getElementById('saveCardCheckbox');
    if (saveCheck && saveCheck.checked && state.isLoggedIn) {
      if (!state.user.cards) state.user.cards = [];
      const existingCard = state.user.cards.find(c => c.number.replace(/\s/g, '') === cardNum);
      if (!existingCard) {
        let brand = 'mir';
        if (cardNum.startsWith('4')) brand = 'visa';
        else if (cardNum.startsWith('5')) brand = 'mastercard';

        const newSavedCard = {
          id: 'card_' + Date.now(),
          number: document.getElementById('cardInputNumber').value,
          holder: holder,
          expiry: exp,
          brand: brand,
          isDefault: state.user.cards.length === 0
        };
        state.user.cards.push(newSavedCard);
        state.selectedPaymentCardId = newSavedCard.id;
        syncCurrentUserToStorage(state.user);
        renderPaymentSavedCards();
      } else {
        state.selectedPaymentCardId = existingCard.id;
      }
    }

    paymentMethodLabel = `Банковская карта •••• ${cardNum.slice(-4)}`;
  }

  state.isProcessingPayment = true;
  const btn = document.getElementById('btnSubmitCard');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<span class="spinner-dot"></span> Обработка платежа...';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled = false;
    state.isProcessingPayment = false;
    confirmPaymentSuccess(paymentMethodLabel);
  }, 1200);
}

// Submit SBP Payment
function submitSbpPayment() {
  if (state.isProcessingPayment) return;
  if (!state.selectedSeats || state.selectedSeats.length === 0) {
    showToast('Выберите места перед оплатой');
    navigateTo('booking');
    return;
  }

  state.isProcessingPayment = true;
  const btn = document.getElementById('btnSubmitSbp');
  const originalText = btn.innerHTML;
  btn.innerHTML = '<span class="spinner-dot"></span> Открытие банка...';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled = false;
    state.isProcessingPayment = false;
    confirmPaymentSuccess('СБП (Банковский перевод)');
  }, 1000);
}

// Open Dedicated Payment QR Modal
function openPaymentQrModal() {
  if (!state.selectedSeats || state.selectedSeats.length === 0) {
    showToast('Выберите места перед оплатой');
    navigateTo('booking');
    return;
  }

  const modal = document.getElementById('paymentQrModal');
  if (!modal) return;

  const movie = MOVIES_DATA[state.currentMovieId];
  const total = calculateTotalPrice();

  document.getElementById('qrModalAmount').textContent = formatRub(total);
  document.getElementById('qrModalMovieDesc').textContent = `${movie.title} (${movie.hall})`;

  startQrCountdown();
  modal.classList.add('open');
}

function startQrCountdown() {
  clearInterval(state.qrTimerInterval);
  state.qrTimerSeconds = 14 * 60 + 59;

  const timerEl = document.getElementById('qrModalCountdown');
  
  function updateTimer() {
    const min = Math.floor(state.qrTimerSeconds / 60);
    const sec = state.qrTimerSeconds % 60;
    timerEl.textContent = `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
    
    if (state.qrTimerSeconds <= 0) {
      clearInterval(state.qrTimerInterval);
      showToast('Время действия QR-кода истекло');
    }
    state.qrTimerSeconds--;
  }

  updateTimer();
  state.qrTimerInterval = setInterval(updateTimer, 1000);
}

// Confirm Payment Success (06) — Combines all seats for the same screening into ONE ticket per account
function confirmPaymentSuccess(paymentMethodName = 'СБП') {
  if (state.isProcessingPayment) return;
  closeModal('paymentQrModal');
  clearInterval(state.qrTimerInterval);

  if (!state.selectedSeats || state.selectedSeats.length === 0) {
    showToast('Заказ уже оформлен или места не выбраны');
    return;
  }

  const movie = MOVIES_DATA[state.currentMovieId];
  if (!movie) {
    showToast('Фильм не найден');
    return;
  }

  const sessionDate = state.currentMovieDate || (movie.date || '').split('·')[0].trim() || '14 ноября';
  const sessionTime = state.currentMovieSession || (movie.sessions && movie.sessions[0]) || '20:00';

  // Final race/double-book check against persisted occupied seats
  const occupied = getOccupiedSeatsSet(movie.id, sessionDate, sessionTime);
  const conflict = state.selectedSeats.find(s => occupied.has(`${s.row}-${s.col}`));
  if (conflict) {
    showToast(`Место Р${conflict.row}·М${conflict.col} уже занято. Выберите другое место`);
    state.selectedSeats = state.selectedSeats.filter(s => !occupied.has(`${s.row}-${s.col}`));
    renderHallGrid();
    updateBookingSummary();
    navigateTo('booking');
    return;
  }

  state.isProcessingPayment = true;
  const purchasedSeats = mergeSeatArrays([], state.selectedSeats);
  const seatCount = purchasedSeats.length;
  const total = calculateTotalPrice();
  const seatsText = formatTicketSeatsText({ seats: purchasedSeats }, false);

  // Update success view with the exact chosen session date & time
  document.getElementById('successMovieThumb').src = movie.thumb;
  document.getElementById('successMovieTitle').textContent = movie.title;
  document.getElementById('successMovieDate').textContent = `${sessionDate} · ${sessionTime}`;
  document.getElementById('successMovieCinema').textContent = `${movie.cinema} (г. ${movie.city}) · ${movie.hall}`;
  document.getElementById('successSeatLabel').textContent = `${movie.hall} · ${seatsText}`;
  document.getElementById('successTicketCount').textContent = `${seatCount} ${getNoun(seatCount, 'место', 'места', 'мест')} (1 билет)`;
  document.getElementById('successTicketPrice').textContent = formatRub(total);
  document.getElementById('successTotalPrice').textContent = formatRub(total);
  document.getElementById('successPaymentMethod').textContent = `Оплачено через: ${paymentMethodName}`;

  const successWarning = document.getElementById('successPassportWarning');
  if (successWarning) {
    successWarning.style.display = (movie.passportWarning || movie.age === '18+') ? 'flex' : 'none';
  }

  // Format current timestamp for purchase record
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const purchasedAtLabel = `Сегодня, ${hh}:${mm}`;

  const ownerUsername = (state.isLoggedIn && state.user) ? state.user.username : '__guest__';
  const ownerName = (state.isLoggedIn && state.user) ? (state.user.name || state.user.username) : 'Гость';

  // If this account already has an active ticket for the exact same movie + date + session, merge seats into it
  const existingTicket = (ownerUsername !== '__guest__')
    ? state.tickets.find(t =>
        t.status === 'active' &&
        (t.ownerUsername || '').toLowerCase() === ownerUsername.toLowerCase() &&
        t.movieId === movie.id &&
        (t.sessionDate || '') === sessionDate &&
        (t.sessionTime || '') === sessionTime
      )
    : null;

  let mergedIntoExisting = false;
  if (existingTicket) {
    const mergedSeats = mergeSeatArrays(getTicketSeats(existingTicket), purchasedSeats);
    existingTicket.seats = mergedSeats;
    existingTicket.row = mergedSeats[0].row;
    existingTicket.col = mergedSeats[0].col;
    existingTicket.isVip = mergedSeats.some(s => s.isVip);
    existingTicket.price = (Number(existingTicket.price) || 0) + total;
    existingTicket.refundAmount = existingTicket.price;
    existingTicket.purchasedAt = purchasedAtLabel;
    mergedIntoExisting = true;
  } else {
    // Generate guaranteed-unique ticket code
    let baseBarcode = String(Date.now()).slice(-6);
    while (state.tickets.some(t => t.id === `ZK-${baseBarcode}` || t.id.startsWith(`ZK-${baseBarcode}-`))) {
      baseBarcode = String(Math.floor(100000 + Math.random() * 900000));
    }

    state.tickets.push({
      id: `ZK-${baseBarcode}`,
      ownerUsername,
      ownerName,
      movieId: movie.id,
      movieTitle: movie.title,
      movieThumb: movie.thumb,
      movieCinema: movie.cinema,
      movieCity: movie.city,
      movieHall: movie.hall,
      movieFormat: movie.format,
      movieAge: movie.age,
      passportWarning: Boolean(movie.passportWarning || movie.age === '18+'),
      sessionIsoDate: movie.isoDate || '',
      sessionDate,
      sessionTime,
      seats: purchasedSeats,
      row: purchasedSeats[0].row,
      col: purchasedSeats[0].col,
      isVip: purchasedSeats.some(s => s.isVip),
      price: total,
      status: 'active',
      purchasedAt: purchasedAtLabel,
      refundRequestedAt: null,
      refundAmount: total
    });
  }

  // Persist tickets and immediately clear selectedSeats so Back/double-click cannot duplicate!
  saveTicketsDatabase(state.tickets);
  state.selectedSeats = [];
  state.isProcessingPayment = false;

  state.activeTicketsTab = 'active';
  renderHallGrid();
  updateBookingSummary();
  renderTickets();
  updateUserProfileUI();
  if (isCurrentUserAdmin()) {
    renderAdminPanel();
  }

  navigateTo('payment-success');
  if (mergedIntoExisting) {
    showToast(`Добавлено ${seatCount} ${getNoun(seatCount, 'место', 'места', 'мест')} к вашему билету на этот сеанс!`);
  } else {
    showToast(`Билет на ${seatCount} ${getNoun(seatCount, 'место', 'места', 'мест')} оформлен и сохранён в аккаунте!`);
  }
}

// ==================== TICKETS RENDERING & SEPARATION ====================
// Handles:
// 1) Guest state: If not logged in, tickets are hidden and email receipt note is shown
// 2) Active vs Cancelled sub-tabs
// 3) Multi-ticket rendering: each seat gets its own separate ticket card

function switchTicketsTab(tab) {
  if (state.activeTicketsTab === 'cancelled' && tab !== 'cancelled') {
    purgeCompletedRefunds();
  }
  state.activeTicketsTab = tab;
  document.getElementById('tabTicketsActive').classList.toggle('active', tab === 'active');
  document.getElementById('tabTicketsCancelled').classList.toggle('active', tab === 'cancelled');
  renderTickets();
}

function renderTickets() {
  const container = document.getElementById('ticketsContainer');
  const guestLockedBox = document.getElementById('ticketsGuestLocked');
  const tabsNav = document.getElementById('ticketsTabsNav');
  const accountBadge = document.getElementById('ticketsAccountBadge');
  if (!container) return;

  // 1. Guest Mode Check: if user is not logged in, hide tickets and show guest lock screen
  if (!state.isLoggedIn) {
    if (tabsNav) tabsNav.style.display = 'none';
    if (guestLockedBox) guestLockedBox.style.display = 'block';
    if (accountBadge) {
      accountBadge.innerHTML = `
        <div class="account-badge-title">Гостевой режим</div>
        <div class="account-badge-sub">Войдите в аккаунт, чтобы управлять билетами</div>
      `;
    }
    container.innerHTML = '';
    return;
  }

  // Logged-in mode
  if (guestLockedBox) guestLockedBox.style.display = 'none';
  if (tabsNav) tabsNav.style.display = 'flex';
  if (accountBadge) {
    accountBadge.innerHTML = `
      <div class="account-badge-title">Вход выполнен: ${state.user.name}</div>
      <div class="account-badge-sub">${state.user.phone} · ${state.user.email}</div>
    `;
  }

  const userTickets = getCurrentUserTickets();
  const activeTickets = userTickets.filter(t => t.status === 'active').slice().reverse();
  const cancelledTickets = userTickets.filter(t => t.status === 'cancelled').slice().reverse();

  // Update badge counters on tabs
  const badgeActive = document.getElementById('badgeTicketsActive');
  const badgeCancelled = document.getElementById('badgeTicketsCancelled');
  if (badgeActive) badgeActive.textContent = activeTickets.length;
  if (badgeCancelled) badgeCancelled.textContent = cancelledTickets.length;

  container.innerHTML = '';

  // 2. ACTIVE TICKETS TAB
  if (state.activeTicketsTab === 'active') {
    if (activeTickets.length === 0) {
      container.innerHTML = `
        <div class="tickets-empty-box">
          <div class="empty-icon" aria-hidden="true">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="2" cy="12" r="2" fill="currentColor"/><circle cx="22" cy="12" r="2" fill="currentColor"/><line x1="9" y1="6" x2="9" y2="18" stroke-dasharray="2 2"/></svg>
          </div>
          <h3>Нет активных билетов</h3>
          <p>Вы пока не приобрели билеты или все билеты были отменены.</p>
          <button class="btn-primary" onclick="navigateTo('afisha')" style="margin-top: 12px; height: 46px;">
            Выбрать фильм в афише
          </button>
        </div>
      `;
      return;
    }

    // Render each ticket (all seats for one screening combined in one voucher)
    activeTickets.forEach((t) => {
      const info = getTicketMovieInfo(t);
      const is18Plus = info.passportWarning;
      const seats = getTicketSeats(t);
      const seatCount = seats.length;
      const seatCountLabel = `${seatCount} ${getNoun(seatCount, 'место', 'места', 'мест')}`;
      const seatsHtml = formatTicketSeatsText(t, true);
      const ticketCard = document.createElement('div');
      ticketCard.className = 'ticket-voucher';
      ticketCard.innerHTML = `
        <div class="voucher-notch left"></div>
        <div class="voucher-notch right"></div>

        <div class="voucher-header">
          <div class="voucher-status">
            <span class="status-pulse-dot"></span>
            <span>${seatCountLabel} · Готов к показу</span>
          </div>
          <span class="voucher-format">${escapeHtml(info.format)}</span>
        </div>

        <div class="voucher-body">
          <div class="event-thumb">
            <img src="${info.thumb}" alt="${escapeHtml(info.title)}">
          </div>
          <div class="event-card-info">
            <span class="event-date">${escapeHtml(info.dateLabel)}</span>
            <h3 class="event-name">${escapeHtml(info.title)}</h3>
            <span class="event-cinema">${escapeHtml(info.cinema)} (г. ${escapeHtml(info.city)}) · ${escapeHtml(info.hall)}</span>
            <div class="order-seat-info" style="color: #f59e0b; font-weight: 700;">
              ${seatsHtml}
            </div>
            ${is18Plus ? '<div style="font-size: 11px; font-weight: 700; color: #ef4444; margin-top: 4px;">18+ · При входе потребуется оригинал паспорта РФ</div>' : ''}
          </div>
        </div>

        <div class="voucher-divider"></div>

        <div class="voucher-footer">
          <div class="barcode-graphic" onclick="copyTicketCode('${t.id}')" title="Нажмите, чтобы скопировать номер">
            <div class="barcode-lines"></div>
            <span class="barcode-num">${t.id}</span>
          </div>
          <div style="font-size: 15px; font-weight: 800; color: var(--text-primary);">${formatRub(t.price)}</div>
        </div>

        <div class="voucher-actions">
          <button class="btn-primary" style="height: 48px;" onclick="openQrModalForTicket('${t.id}')">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
            <span>Показать QR контролеру</span>
          </button>
          <button class="btn-secondary" style="height: 44px; font-size: 13px;" onclick="openCancelModalForTicket('${t.id}')">
            ${seatCount > 1 ? `Отменить билет · ${seatCountLabel} (возврат)` : 'Отменить билет (возврат)'}
          </button>
        </div>
      `;
      container.appendChild(ticketCard);
    });

    // Add email copy reminder at the bottom of active tickets
    const emailBanner = document.createElement('div');
    emailBanner.className = 'tickets-email-bottom-note';
    emailBanner.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
      <span>Электронные билеты также отправлены на <strong>${escapeHtml(state.user.email)}</strong>. Вы можете открыть их прямо из почты без входа в приложение.</span>
    `;
    container.appendChild(emailBanner);

  } else {
    // 3. CANCELLED / REFUNDED TICKETS TAB
    if (cancelledTickets.length === 0) {
      container.innerHTML = `
        <div class="tickets-empty-box">
          <div class="empty-icon">↺</div>
          <h3>Нет отменённых билетов</h3>
          <p>В этом разделе будут храниться возвращённые билеты и статусы выплат.</p>
        </div>
      `;
      return;
    }

    cancelledTickets.forEach((t) => {
      const info = getTicketMovieInfo(t);
      const seatsText = formatTicketSeatsText(t, false);
      const isDone = getTicketRefundStatus(t) === 'completed';
      const cancelledCard = document.createElement('div');
      cancelledCard.className = 'order-summary-card cancelled-ticket-item';
      cancelledCard.innerHTML = `
        <div class="order-movie-row">
          <div class="event-thumb">
            <img src="${info.thumb}" alt="${escapeHtml(info.title)}">
          </div>
          <div class="event-card-info">
            <span class="event-date">${escapeHtml(info.dateLabel)}</span>
            <h3 class="event-name">${escapeHtml(info.title)}</h3>
            <span class="event-cinema">${escapeHtml(info.cinema)} · ${escapeHtml(info.hall)}</span>
            <div style="font-size: 13px; color: var(--text-secondary); margin-top: 2px;">
              ${escapeHtml(seatsText)} · Код ${t.id}
            </div>
          </div>
        </div>
        <div class="order-divider"></div>
        <div class="refund-status-box ${isDone ? 'completed' : ''}">
          <div class="refund-status-row">
            <span class="refund-pill ${isDone ? 'completed' : 'processing'}">
              ${isDone ? '✓ Возврат выполнен' : '↺ Возврат выполняется'}
            </span>
            <span style="font-size: 12px; font-weight: 700; color: var(--text-primary);">${formatRub(t.refundAmount)}</span>
          </div>
          <div class="refund-status-desc">
            ${isDone
              ? `Возврат успешно выполнен (${escapeHtml(t.refundCheckedAt || 'Сегодня')}). Ошибок не обнаружено — средства зачислены на карту или счёт СБП.`
              : `Заявка в обработке банка (${escapeHtml(t.refundRequestedAt || 'Сегодня')}). Ошибок нет, скоро деньги придут на вашу карту или счёт СБП (обычно 1–3 рабочих дня).`
            }
          </div>
        </div>
        <button type="button" class="btn-secondary" style="height: 40px; font-size: 13px; margin-top: 4px;" onclick="openRefundStatusModal('${t.id}', false)">
          Подробнее о возврате
        </button>
      `;
      container.appendChild(cancelledCard);
    });
  }
}

// Open Specific Ticket QR Modal
function openQrModalForTicket(ticketId) {
  const ticket = state.tickets.find(t => t.id === ticketId);
  if (!ticket) return;

  const info = getTicketMovieInfo(ticket);
  const seatCount = getTicketSeats(ticket).length;
  const seatsText = formatTicketSeatsText(ticket, false);
  const countSuffix = seatCount > 1 ? ` (${seatCount} ${getNoun(seatCount, 'место', 'места', 'мест')})` : '';
  document.getElementById('modalQrMovieTitle').textContent = info.title;
  document.getElementById('modalQrDateCinema').textContent = `${info.dateLabel} · ${info.cinema} (г. ${info.city})`;
  document.getElementById('modalQrSeat').textContent = `${info.hall} · ${seatsText}${countSuffix}`;
  document.getElementById('modalQrBarcodeLabel').textContent = `Билет: ${ticket.id}`;

  const qrWarning = document.getElementById('qrPassportWarning');
  if (qrWarning) {
    qrWarning.style.display = info.passportWarning ? 'flex' : 'none';
  }

  const modal = document.getElementById('qrModal');
  if (modal) modal.classList.add('open');
}

// Open Cancel Modal for Specific Ticket
function openCancelModalForTicket(ticketId) {
  state.pendingCancelTicketId = ticketId;
  const ticket = state.tickets.find(t => t.id === ticketId);
  if (!ticket) return;

  const info = getTicketMovieInfo(ticket);
  const seatsText = formatTicketSeatsText(ticket, false);
  document.getElementById('cancelModalMovieDesc').textContent = `«${info.title}» (${info.dateLabel}), ${seatsText}`;
  document.getElementById('cancelModalRefundAmount').textContent = formatRub(ticket.price);

  const modal = document.getElementById('cancelModal');
  if (modal) modal.classList.add('open');
}

// Confirm Ticket Cancellation (persists & frees all seats in hall!)
function confirmTicketCancellation() {
  closeModal('cancelModal');
  const ticketId = state.pendingCancelTicketId;
  const ticket = state.tickets.find(t => t.id === ticketId);

  if (ticket && ticket.status === 'active') {
    const seatCount = getTicketSeats(ticket).length;
    const seatsText = formatTicketSeatsText(ticket, false);
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    ticket.status = 'cancelled';
    ticket.refundRequestedAt = `Сегодня, ${hh}:${mm}`;
    ticket.refundStatus = 'processing';
    ticket.refundCheckedAt = null;
    saveTicketsDatabase(state.tickets);
    renderTickets();
    renderHallGrid();
    updateUserProfileUI();
    if (isCurrentUserAdmin()) {
      renderAdminPanel();
    }
    showToast(`Билет (${seatsText}) отменён, ${seatCount > 1 ? 'места освобождены' : 'место освобождено'}. Возврат ${formatRub(ticket.price)} отправлен в банк.`);
  }
  state.pendingCancelTicketId = null;
}

// Open Refund Status Details Modal (User & Admin)
function openRefundStatusModal(ticketId, isAdminMode = false) {
  const ticket = (state.tickets || []).find(t => t.id === ticketId && t.status === 'cancelled');
  if (!ticket) return;

  state.activeRefundModalTicketId = ticketId;
  const info = getTicketMovieInfo(ticket);
  const seatsText = formatTicketSeatsText(ticket, false);
  const isDone = getTicketRefundStatus(ticket) === 'completed';

  const badge = document.getElementById('refundModalBadge');
  const titleEl = document.getElementById('refundModalMovieTitle');
  const metaEl = document.getElementById('refundModalMeta');
  const amountEl = document.getElementById('refundModalAmount');
  const timelineEl = document.getElementById('refundModalTimeline');
  const noteEl = document.getElementById('refundModalNote');
  const adminActionsEl = document.getElementById('refundModalAdminActions');

  if (badge) {
    badge.className = `refund-pill ${isDone ? 'completed' : 'processing'}`;
    badge.textContent = isDone ? '✓ Возврат выполнен' : '↺ Выполняется';
  }
  if (titleEl) titleEl.textContent = info.title;
  if (metaEl) {
    const buyerText = isAdminMode
      ? ` · Покупатель: ${ticket.ownerUsername && ticket.ownerUsername !== '__guest__' ? '@' + ticket.ownerUsername : 'Гость'}`
      : '';
    metaEl.textContent = `${info.dateLabel} · ${info.cinema} (${info.hall}) · ${seatsText}${buyerText}`;
  }
  if (amountEl) {
    amountEl.textContent = `Сумма возврата: ${formatRub(ticket.refundAmount)} · Код ${ticket.id}`;
  }
  if (timelineEl) {
    timelineEl.innerHTML = `
      <div class="refund-step done">
        <div class="refund-step-dot">✓</div>
        <div>
          <div class="refund-step-title">Заявка на возврат создана</div>
          <div class="refund-step-sub">${escapeHtml(ticket.refundRequestedAt || 'Сегодня')} · Билет аннулирован, места освобождены</div>
        </div>
      </div>
      <div class="refund-step ${isDone ? 'done' : 'active'}">
        <div class="refund-step-dot">${isDone ? '✓' : '2'}</div>
        <div>
          <div class="refund-step-title">${isDone ? 'Проверка банка пройдена' : 'Выполняется обработка банком'}</div>
          <div class="refund-step-sub">${isDone ? `Проверено (${escapeHtml(ticket.refundCheckedAt || 'Сегодня')}) · Ошибок не обнаружено` : 'Платёжный шлюз обрабатывает возврат, ошибок нет'}</div>
        </div>
      </div>
      <div class="refund-step ${isDone ? 'done' : ''}">
        <div class="refund-step-dot">${isDone ? '✓' : '3'}</div>
        <div>
          <div class="refund-step-title">${isDone ? 'Возврат выполнен' : 'Зачисление средств'}</div>
          <div class="refund-step-sub">${isDone ? 'Средства успешно возвращены на карту или счёт СБП' : 'Скоро деньги поступят на карту или счёт СБП (1–3 рабочих дня)'}</div>
        </div>
      </div>
    `;
  }
  if (noteEl) {
    noteEl.className = `refund-note-box ${isDone ? 'completed' : ''}`;
    noteEl.textContent = isDone
      ? `Возврат ${formatRub(ticket.refundAmount)} успешно выполнен без ошибок. Средства перечислены на счёт покупателя.`
      : `Возврат выполняется в штатном режиме. Ошибок не выявлено — скоро деньги поступят на карту или счёт СБП.`;
  }
  if (adminActionsEl) {
    adminActionsEl.style.display = (isAdminMode && isCurrentUserAdmin() && !isDone) ? 'block' : 'none';
  }

  const modal = document.getElementById('refundStatusModal');
  if (modal) modal.classList.add('open');
}

// Admin checks refund status in bank -> marks it completed (will auto-disappear after closing refunds view)
function adminRefreshRefundStatus(ticketId, btnEl = null) {
  if (!isCurrentUserAdmin()) {
    showToast('Доступ разрешён только администратору');
    return;
  }

  const ticket = (state.tickets || []).find(t => t.id === ticketId && t.status === 'cancelled');
  if (!ticket) return;

  if (ticket.refundStatus === 'completed') {
    showToast(`Возврат по билету ${ticket.id} уже выполнен`);
    return;
  }

  const originalHtml = btnEl ? btnEl.innerHTML : '';
  if (btnEl) {
    btnEl.disabled = true;
    btnEl.innerHTML = '<span class="spinner-dot"></span> Проверка...';
  }

  setTimeout(() => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');
    ticket.refundStatus = 'completed';
    ticket.refundCheckedAt = `Сегодня, ${hh}:${mm}`;
    saveTicketsDatabase(state.tickets);

    if (btnEl) {
      btnEl.disabled = false;
      btnEl.innerHTML = originalHtml;
    }

    renderAdminTicketsList();
    renderTickets();

    const modal = document.getElementById('refundStatusModal');
    if (modal && modal.classList.contains('open') && state.activeRefundModalTicketId === ticketId) {
      openRefundStatusModal(ticketId, true);
    }

    showToast(`Статус обновлён: ошибок нет, возврат по билету ${ticket.id} выполнен`);
  }, 550);
}

function adminRefreshRefundFromModal() {
  if (!state.activeRefundModalTicketId) return;
  const btn = document.getElementById('refundModalRefreshBtn');
  adminRefreshRefundStatus(state.activeRefundModalTicketId, btn);
}

// Copy ticket code
function copyTicketCode(code) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(code).then(() => {
      showToast(`Номер билета ${code} скопирован!`);
    });
  } else {
    showToast(`Номер билета: ${code}`);
  }
}

// Movie Detail & Working Trailer Modal
function openMovieDetail(movieId) {
  const movie = MOVIES_DATA[movieId];
  if (!movie) return;

  state.currentMovieId = movieId;

  document.getElementById('detailMoviePoster').src = movie.poster;
  document.getElementById('detailMovieTitle').textContent = movie.title;
  document.getElementById('detailMovieRating').textContent = `★ ${movie.rating}`;
  document.getElementById('detailMovieAge').textContent = movie.age;
  document.getElementById('detailMovieFormat').textContent = movie.format;
  document.getElementById('detailMovieDuration').textContent = movie.duration;
  document.getElementById('detailMovieGenre').textContent = movie.genre;
  document.getElementById('detailMovieDesc').textContent = movie.description;
  document.getElementById('detailMovieDirector').textContent = movie.director;
  document.getElementById('detailMovieCast').textContent = movie.cast;
  document.getElementById('detailMovieDateCinema').textContent = `${movie.date} · ${movie.cinema} (г. ${movie.city})`;
  document.getElementById('detailMoviePriceBtn').textContent = `Выбрать места · от ${formatRub(movie.price)}`;

  // 18+ Passport Warning Banner
  const detailWarning = document.getElementById('detailPassportWarning');
  if (detailWarning) {
    detailWarning.style.display = (movie.passportWarning || movie.age === '18+') ? 'flex' : 'none';
  }

  // Direct watch on RUTUBE button
  const rutubeBtn = document.getElementById('btnWatchOnRutube') || document.getElementById('btnWatchOnYoutube');
  if (rutubeBtn) {
    rutubeBtn.href = movie.trailerWatchUrl;
  }

  // Populate stills gallery
  const gallery = document.getElementById('detailMovieStillsReel');
  if (gallery) {
    gallery.innerHTML = movie.stills.map(s => `
      <div class="still-thumb" onclick="openStillPreview('${s}')">
        <img src="${s}" alt="Кадр из фильма">
      </div>
    `).join('');
  }

  // Reset trailer player state
  stopMovieTrailer();

  const modal = document.getElementById('movieDetailModal');
  if (modal) modal.classList.add('open');
}

// Play embedded RUTUBE Trailer inside modal
function playMovieTrailer() {
  const movie = MOVIES_DATA[state.currentMovieId];
  if (!movie) return;

  if (!movie.trailerEmbedUrl) {
    showToast('Встроенный трейлер не указан. Нажмите «Смотреть трейлер на RUTUBE» ниже');
    return;
  }

  const playerBox = document.getElementById('detailTrailerVideoWrap');
  const overlay = document.getElementById('detailTrailerPosterWrap');

  if (playerBox && overlay) {
    overlay.style.display = 'none';
    playerBox.style.display = 'block';
    playerBox.innerHTML = `
      <iframe class="trailer-iframe" 
        src="${movie.trailerEmbedUrl}?autoplay=1" 
        title="Трейлер ${escapeHtml(movie.title)}" 
        frameborder="0" 
        allow="clipboard-write; autoplay; fullscreen" 
        webkitAllowFullScreen mozallowfullscreen allowfullscreen></iframe>
    `;
  }
}

// Stop trailer on modal close
function stopMovieTrailer() {
  const playerBox = document.getElementById('detailTrailerVideoWrap');
  const overlay = document.getElementById('detailTrailerPosterWrap');
  if (playerBox) {
    playerBox.innerHTML = '';
    playerBox.style.display = 'none';
  }
  if (overlay) {
    overlay.style.display = 'block';
  }
}

function openStillPreview(src) {
  stopMovieTrailer();
  const posterEl = document.getElementById('detailMoviePoster');
  if (posterEl && src) {
    posterEl.src = src;
  }
}

function proceedFromDetailToBooking() {
  closeModal('movieDetailModal');
  startBooking(state.currentMovieId);
}

// Close Modal helper
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('open');
  if (modalId === 'paymentQrModal') {
    clearInterval(state.qrTimerInterval);
  }
  if (modalId === 'movieDetailModal') {
    stopMovieTrailer();
  }
}

function closeModalOnOverlay(e, modalId) {
  if (e.target.id === modalId) {
    closeModal(modalId);
  }
}

// Category & Date Filters
function filterCategory(cat, btn) {
  state.activeFilter = cat;
  document.querySelectorAll('.filter-pill').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderHomeMovies();
  renderFeaturedHero();
}

function renderHomeDatePills() {
  const bar = document.getElementById('datePillsBar');
  if (!bar) return;

  const activeIso = state.selectedDateIso || 'all';
  const pills = [];
  pills.push(`
    <button class="date-pill ${activeIso === 'all' ? 'active' : ''}" onclick="selectDatePill('all', this)">
      <span class="dp-day">ВСЕ</span>
      <span class="dp-num">Все дни</span>
    </button>
  `);

  for (let i = 1; i <= 10; i++) {
    const iso = getFutureIsoDate(i);
    const { wd, num } = formatIsoDateShortRu(iso);
    pills.push(`
      <button class="date-pill ${activeIso === iso ? 'active' : ''}" onclick="selectDatePill('${iso}', this)">
        <span class="dp-day">${wd}</span>
        <span class="dp-num">${num}</span>
      </button>
    `);
  }
  bar.innerHTML = pills.join('');
}

function selectDatePill(isoOrAll, btn) {
  state.selectedDateIso = isoOrAll || 'all';
  state.selectedDate = (isoOrAll === 'all') ? 'Все дни' : formatIsoDateRu(isoOrAll);
  document.querySelectorAll('#datePillsBar .date-pill').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderHomeMovies();
  showToast(isoOrAll === 'all' ? 'Показаны сеансы на все дни' : `Выбрана дата: ${state.selectedDate}`);
}

function selectFormatPill(formatStr, btn) {
  state.activeFormat = formatStr;
  document.querySelectorAll('.format-pill').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  showToast(`Формат показа: ${formatStr}`);
  renderAfishaMovies();
}

// ==================== DRAG-TO-SCROLL (SWIPE) IMPLEMENTATION ====================
// Enables mouse drag / touch swipe on date bar and categories bar
function enableDragScroll(selector) {
  document.querySelectorAll(selector).forEach(slider => {
    let isDown = false;
    let startX;
    let scrollLeft;
    let hasMoved = false;

    slider.addEventListener('mousedown', (e) => {
      isDown = true;
      hasMoved = false;
      slider.classList.add('is-dragging');
      startX = e.pageX - slider.offsetLeft;
      scrollLeft = slider.scrollLeft;
    });

    slider.addEventListener('mouseleave', () => {
      isDown = false;
      slider.classList.remove('is-dragging');
    });

    slider.addEventListener('mouseup', () => {
      isDown = false;
      slider.classList.remove('is-dragging');
    });

    slider.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      const walk = (x - startX) * 1.5;
      if (Math.abs(walk) > 4) {
        hasMoved = true;
      }
      slider.scrollLeft = scrollLeft - walk;
    });

    slider.addEventListener('click', (e) => {
      if (hasMoved) {
        e.stopPropagation();
        e.preventDefault();
      }
    }, true);
  });
}

// Search Logic
function onSearchInput(query) {
  const clearBtn = document.getElementById('searchClearBtn');
  if (clearBtn) clearBtn.style.display = query.length > 0 ? 'flex' : 'none';
  renderSearchResults(query);
}

function clearSearch() {
  const input = document.getElementById('searchInput');
  if (input) {
    input.value = '';
    onSearchInput('');
    input.focus();
  }
}

function applySearchTag(tag) {
  const input = document.getElementById('searchInput');
  if (input) {
    input.value = tag;
    onSearchInput(tag);
  }
}

function renderSearchResults(query) {
  const q = query.trim().toLowerCase();
  const list = document.getElementById('searchResultsList');
  const countLabel = document.getElementById('searchResultCount');
  if (!list) return;

  const allMovies = Object.values(MOVIES_DATA);
  const filtered = allMovies.filter(m => {
    if (!q) return true;
    if (q === 'кино') return true;
    if (q === 'русское') return m.title.includes('Колобок') || m.title.includes('Кузя');
    if (q === 'на выходных') return m.date.includes('15') || m.date.includes('16');
    return (
      m.title.toLowerCase().includes(q) ||
      m.cinema.toLowerCase().includes(q) ||
      m.genre.toLowerCase().includes(q) ||
      m.cast.toLowerCase().includes(q)
    );
  });

  countLabel.textContent = `Найдено ${filtered.length} ${getNoun(filtered.length, 'событие', 'события', 'событий')}`;

  if (filtered.length === 0) {
    list.innerHTML = `
      <div style="padding: 30px 20px; text-align: center; color: var(--text-secondary);">
        По запросу «${escapeHtml(query)}» ничего не найдено.<br>
        Попробуйте изменить запрос или категорию.
      </div>
    `;
    return;
  }

  list.innerHTML = filtered.map(m => `
    <div class="event-card" onclick="openMovieDetail('${m.id}')">
      <div class="event-thumb">
        <img src="${m.thumb}" alt="${escapeHtml(m.title)}">
        <span class="thumb-badge">${m.age}</span>
      </div>
      <div class="event-card-info">
        <div style="display: flex; justify-content: space-between; align-items: center;">
          <span class="event-date">${m.date}</span>
          <span class="rating-pill">★ ${m.rating}</span>
        </div>
        <h3 class="event-name">${escapeHtml(m.title)}</h3>
        <span class="event-cinema">${escapeHtml(m.cinema)} (г. ${m.city}) · ${m.format}</span>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 4px;">
          <span class="event-price">от ${formatRub(m.price)}</span>
          <button class="card-action-mini-btn" onclick="event.stopPropagation(); startBooking('${m.id}')">Билеты</button>
        </div>
      </div>
    </div>
  `).join('');
}

// Russian pluralization helper
function getNoun(number, one, two, five) {
  let n = Math.abs(number);
  n %= 100;
  if (n >= 5 && n <= 20) return five;
  n %= 10;
  if (n === 1) return one;
  if (n >= 2 && n <= 4) return two;
  return five;
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// City Selector (with Vladimir as default!)
function toggleCityDropdown(e) {
  e.stopPropagation();
  const dropdown = document.getElementById('cityDropdown');
  dropdown.classList.toggle('open');
}

function selectCity(city) {
  state.selectedCity = city;
  document.getElementById('currentCityLabel').textContent = city;
  document.querySelectorAll('.city-option').forEach(opt => {
    opt.classList.toggle('active', opt.textContent.trim() === city);
  });
  document.getElementById('cityDropdown').classList.remove('open');
  showToast(`Регион выбран: ${city}`);
}

// Close dropdown on outside click
document.addEventListener('click', (e) => {
  const dropdown = document.getElementById('cityDropdown');
  if (dropdown && !e.target.closest('.city-selector-wrap')) {
    dropdown.classList.remove('open');
  }
});

// ==================== AUTH, LOGIN & REGISTRATION (WITH LATIN VALIDATION & 000 000 CODE) ====================
function openAuthModal(initialTab = 'login') {
  const modal = document.getElementById('authModal');
  if (modal) {
    switchAuthTab(initialTab);
    modal.classList.add('open');
  }
}

function switchAuthTab(tab) {
  const loginTabBtn = document.getElementById('authTabBtnLogin');
  const registerTabBtn = document.getElementById('authTabBtnRegister');
  const loginForm = document.getElementById('authFormLogin');
  const registerForm = document.getElementById('authFormRegister');

  if (tab === 'register') {
    loginTabBtn.classList.remove('active');
    registerTabBtn.classList.add('active');
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
  } else {
    loginTabBtn.classList.add('active');
    registerTabBtn.classList.remove('active');
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
  }
}

function switchRegisterMethod(method) {
  const btnPhone = document.getElementById('regMethodPhoneBtn');
  const btnEmail = document.getElementById('regMethodEmailBtn');

  if (method === 'email') {
    if (btnEmail) btnEmail.classList.add('active');
    if (btnPhone) btnPhone.classList.remove('active');
    document.getElementById('regEmailInput')?.focus();
  } else {
    if (btnPhone) btnPhone.classList.add('active');
    if (btnEmail) btnEmail.classList.remove('active');
    document.getElementById('regPhoneInput')?.focus();
  }
}

function handleLoginSubmit() {
  const val = document.getElementById('loginInput').value.trim();
  const pwd = document.getElementById('passwordInput').value;
  const err = document.getElementById('loginErrorMsg');

  if (!val) {
    if (err) {
      err.textContent = 'Введите логин, телефон или email';
      err.classList.add('visible');
    }
    showToast('Введите логин, телефон или email');
    return;
  }

  if (!pwd || pwd.length < 6) {
    if (err) {
      err.textContent = 'Пароль должен содержать минимум 6 знаков';
      err.classList.add('visible');
    }
    showToast('Пароль должен содержать не менее 6 знаков');
    return;
  }

  const user = findUserByCredentials(val);
  if (!user || user.password !== pwd) {
    if (err) {
      err.textContent = 'Неверный логин или пароль';
      err.classList.add('visible');
    }
    showToast('Неверный логин или пароль');
    return;
  }

  if (err) err.classList.remove('visible');
  closeModal('authModal');
  state.isLoggedIn = true;
  state.user = user;
  try {
    localStorage.setItem('zkino_current_user', JSON.stringify(user));
  } catch (e) {}

  updateUserProfileUI();
  renderTickets();
  renderPaymentSavedCards();
  showToast(`Вход выполнен! Рады видеть вас, ${user.name || user.username}`);
}

// Input validation for Registration (strictly Latin username and name)
function onRegUsernameInput(input) {
  const err = document.getElementById('regUsernameErrorMsg');
  const hasCyrillic = /[а-яА-ЯёЁ]/.test(input.value);
  if (hasCyrillic) {
    if (err) err.classList.add('visible');
    input.classList.add('form-input-error');
    input.value = input.value.replace(/[а-яА-ЯёЁ]/g, '');
  } else {
    if (err) err.classList.remove('visible');
    input.classList.remove('form-input-error');
  }
  input.value = input.value.replace(/[^a-zA-Z0-9_]/g, '').substring(0, 20);
}

function onRegNameInput(input) {
  const err = document.getElementById('regNameErrorMsg');
  const hasCyrillic = /[а-яА-ЯёЁ]/.test(input.value);
  if (hasCyrillic) {
    if (err) err.classList.add('visible');
    input.classList.add('form-input-error');
    input.value = input.value.replace(/[а-яА-ЯёЁ]/g, '');
  } else {
    if (err) err.classList.remove('visible');
    input.classList.remove('form-input-error');
  }
}

function onRegPasswordInput(input) {
  const err = document.getElementById('regPasswordErrorMsg');
  if (input.value.length > 0 && input.value.length < 6) {
    if (err) err.classList.add('visible');
    input.classList.add('form-input-error');
  } else {
    if (err) err.classList.remove('visible');
    input.classList.remove('form-input-error');
  }
}

// Format verification code as 000 000
function formatCodeInput(input) {
  let digits = input.value.replace(/\D/g, '').substring(0, 6);
  if (digits.length > 3) {
    input.value = digits.substring(0, 3) + ' ' + digits.substring(3);
  } else {
    input.value = digits;
  }
}

function checkVerifyCode(val) {
  const clean = String(val).replace(/\s/g, '');
  return clean === '000000';
}

function proceedToRegVerification() {
  const username = document.getElementById('regUsernameInput').value.trim();
  const name = document.getElementById('regNameInput').value.trim() || username;
  const phone = document.getElementById('regPhoneInput').value.trim();
  const email = document.getElementById('regEmailInput').value.trim();
  const password = document.getElementById('regPasswordInput').value;
  const agree = document.getElementById('agreeTerms').checked;

  if (!username) {
    showToast('Введите логин аккаунта');
    document.getElementById('regUsernameInput').focus();
    return;
  }
  if (/[а-яА-ЯёЁ]/.test(username) || !/^[a-zA-Z0-9_]+$/.test(username)) {
    showToast('Логин должен содержать только латиницу (A-Z, a-z, 0-9)');
    document.getElementById('regUsernameErrorMsg').classList.add('visible');
    return;
  }

  // Check if username already exists in database
  const existing = findUserByCredentials(username);
  if (existing) {
    showToast('Логин уже занят! Выберите другой логин');
    document.getElementById('regUsernameInput').focus();
    return;
  }

  if (!phone && !email) {
    showToast('Укажите номер телефона или email');
    return;
  }

  if (!password || password.length < 6) {
    showToast('Пароль должен содержать минимум 6 знаков');
    document.getElementById('regPasswordErrorMsg').classList.add('visible');
    return;
  }

  if (!agree) {
    showToast('Необходимо согласиться с правилами сервиса');
    return;
  }

  state.tempRegData = {
    id: 'user_' + Date.now(),
    username,
    name,
    phone: phone || '+7 (999) 000-00-00',
    email: email || `${username}@zkino.ru`,
    password,
    role: 'user',
    permissions: ['book_tickets'],
    cards: []
  };

  document.getElementById('regFieldsStep').style.display = 'none';
  document.getElementById('regVerificationStep').style.display = 'block';
  const codeInp = document.getElementById('regVerifyCodeInput');
  if (codeInp) {
    codeInp.value = '';
    codeInp.focus();
  }
  const errCode = document.getElementById('regCodeErrorMsg');
  if (errCode) errCode.classList.remove('visible');

  showToast('Код подтверждения отправлен на указанные контакты');
}

function confirmRegisterSubmit() {
  const codeInput = document.getElementById('regVerifyCodeInput');
  const code = codeInput ? codeInput.value : '';
  const errCode = document.getElementById('regCodeErrorMsg');

  if (!checkVerifyCode(code)) {
    if (errCode) errCode.classList.add('visible');
    if (codeInput) codeInput.classList.add('form-input-error');
    showToast('Неверный код подтверждения');
    return;
  }

  if (errCode) errCode.classList.remove('visible');
  const newUser = state.tempRegData;
  if (!newUser) return;

  const users = getUsersDatabase();
  users.push(newUser);
  saveUsersDatabase(users);

  state.isLoggedIn = true;
  state.user = newUser;
  try {
    localStorage.setItem('zkino_current_user', JSON.stringify(newUser));
  } catch (e) {}

  closeModal('authModal');
  backToRegFields();
  updateUserProfileUI();
  renderTickets();
  renderPaymentSavedCards();
  showToast(`Аккаунт успешно создан! Добро пожаловать, ${newUser.name}`);
}

function backToRegFields() {
  document.getElementById('regVerificationStep').style.display = 'none';
  document.getElementById('regFieldsStep').style.display = 'block';
}

// ==================== PROFILE EDIT & SETTINGS (CONDITIONAL 000 000 CODE) ====================
function openEditProfileModal() {
  if (!state.isLoggedIn) {
    openAuthModal('login');
    showToast('Войдите в аккаунт, чтобы изменить профиль');
    return;
  }

  document.getElementById('editUsernameInput').value = state.user.username || '';
  document.getElementById('editNameInput').value = state.user.name || '';
  document.getElementById('editPhoneInput').value = state.user.phone || '';
  document.getElementById('editEmailInput').value = state.user.email || '';
  document.getElementById('editPasswordInput').value = '';

  document.querySelectorAll('#profileEditModal .form-error-msg').forEach(e => e.classList.remove('visible'));
  document.querySelectorAll('#profileEditModal input').forEach(e => e.classList.remove('form-input-error'));

  cancelProfileVerifyStep();

  const modal = document.getElementById('profileEditModal');
  if (modal) modal.classList.add('open');
}

function onEditUsernameInput(input) {
  const err = document.getElementById('editUsernameErrorMsg');
  const hasCyrillic = /[а-яА-ЯёЁ]/.test(input.value);
  if (hasCyrillic) {
    if (err) err.classList.add('visible');
    input.classList.add('form-input-error');
    input.value = input.value.replace(/[а-яА-ЯёЁ]/g, '');
  } else {
    if (err) err.classList.remove('visible');
    input.classList.remove('form-input-error');
  }
  input.value = input.value.replace(/[^a-zA-Z0-9_]/g, '').substring(0, 20);
}

function onEditNameInput(input) {
  const err = document.getElementById('editNameErrorMsg');
  const hasCyrillic = /[а-яА-ЯёЁ]/.test(input.value);
  if (hasCyrillic) {
    if (err) err.classList.add('visible');
    input.classList.add('form-input-error');
    input.value = input.value.replace(/[а-яА-ЯёЁ]/g, '');
  } else {
    if (err) err.classList.remove('visible');
    input.classList.remove('form-input-error');
  }
}

function onEditPasswordInput(input) {
  const err = document.getElementById('editPasswordErrorMsg');
  if (input.value.length > 0 && input.value.length < 6) {
    if (err) err.classList.add('visible');
    input.classList.add('form-input-error');
  } else {
    if (err) err.classList.remove('visible');
    input.classList.remove('form-input-error');
  }
}

function handleProfileSaveClick() {
  const newUsername = document.getElementById('editUsernameInput').value.trim();
  const newName = document.getElementById('editNameInput').value.trim();
  const newPhone = document.getElementById('editPhoneInput').value.trim();
  const newEmail = document.getElementById('editEmailInput').value.trim();
  const newPassword = document.getElementById('editPasswordInput').value;

  if (!newUsername) {
    showToast('Логин не может быть пустым');
    return;
  }
  if (/[а-яА-ЯёЁ]/.test(newUsername) || !/^[a-zA-Z0-9_]+$/.test(newUsername)) {
    showToast('Логин должен быть строго латиницей (A-Z, a-z, 0-9)');
    document.getElementById('editUsernameErrorMsg').classList.add('visible');
    return;
  }

  if (newPassword && newPassword.length < 6) {
    showToast('Новый пароль должен содержать минимум 6 знаков');
    document.getElementById('editPasswordErrorMsg').classList.add('visible');
    return;
  }

  // Check whether phone or email was altered
  const phoneChanged = Boolean(newPhone && newPhone !== state.user.phone);
  const emailChanged = Boolean(newEmail && newEmail !== state.user.email);

  state.tempProfileEditData = {
    username: newUsername,
    name: newName || newUsername,
    phone: newPhone || state.user.phone,
    email: newEmail || state.user.email,
    password: newPassword || state.user.password
  };

  if (phoneChanged || emailChanged) {
    document.getElementById('profileEditFieldsStep').style.display = 'none';
    document.getElementById('profileEditVerifyStep').style.display = 'block';
    const codeInp = document.getElementById('editVerifyCodeInput');
    if (codeInp) {
      codeInp.value = '';
      codeInp.focus();
    }
    const errCode = document.getElementById('editCodeErrorMsg');
    if (errCode) errCode.classList.remove('visible');
    showToast('Код подтверждения отправлен на новые контакты');
  } else {
    // Only username, name, or password changed: apply immediately without SMS code
    applyProfileUpdate(state.tempProfileEditData);
    closeModal('profileEditModal');
    showToast('Профиль успешно обновлён');
  }
}

function confirmProfileContactChanges() {
  const codeInp = document.getElementById('editVerifyCodeInput');
  const code = codeInp ? codeInp.value : '';
  const errCode = document.getElementById('editCodeErrorMsg');

  if (!checkVerifyCode(code)) {
    if (errCode) errCode.classList.add('visible');
    if (codeInp) codeInp.classList.add('form-input-error');
    showToast('Неверный код подтверждения');
    return;
  }

  if (errCode) errCode.classList.remove('visible');
  applyProfileUpdate(state.tempProfileEditData);
  closeModal('profileEditModal');
  cancelProfileVerifyStep();
  showToast('Контактные данные подтверждены и сохранены');
}

function cancelProfileVerifyStep() {
  const verifyStep = document.getElementById('profileEditVerifyStep');
  const fieldsStep = document.getElementById('profileEditFieldsStep');
  if (verifyStep) verifyStep.style.display = 'none';
  if (fieldsStep) fieldsStep.style.display = 'block';
  state.tempProfileEditData = null;
}

function applyProfileUpdate(newData) {
  if (!newData) return;
  const previousUsername = state.user.username;
  state.user.username = newData.username;
  state.user.name = newData.name;
  state.user.phone = newData.phone;
  state.user.email = newData.email;
  if (newData.password) {
    state.user.password = newData.password;
  }

  // Keep user's tickets linked if username or display name changed
  if (previousUsername && state.tickets && state.tickets.length > 0) {
    let ticketsUpdated = false;
    state.tickets.forEach(t => {
      if ((t.ownerUsername || '').toLowerCase() === previousUsername.toLowerCase()) {
        t.ownerUsername = newData.username;
        t.ownerName = newData.name || newData.username;
        ticketsUpdated = true;
      }
    });
    if (ticketsUpdated) saveTicketsDatabase(state.tickets);
  }

  syncCurrentUserToStorage(state.user, previousUsername);
  updateUserProfileUI();
  renderTickets();
}

// ==================== MY CARDS MANAGEMENT (CARD VALIDATION & LATIN HOLDER) ====================
function openMyCardsModal() {
  if (!state.isLoggedIn) {
    openAuthModal('login');
    showToast('Войдите в аккаунт для управления картами');
    return;
  }
  renderMyCardsList();
  const modal = document.getElementById('myCardsModal');
  if (modal) modal.classList.add('open');
}

function renderMyCardsList() {
  const listEl = document.getElementById('myCardsListModal');
  const badgeEl = document.getElementById('profileCardsBadge');
  if (!state.user.cards) state.user.cards = [];
  
  if (badgeEl) badgeEl.textContent = state.user.cards.length;
  if (!listEl) return;

  if (state.user.cards.length === 0) {
    listEl.innerHTML = `
      <div style="padding: 20px 10px; text-align: center; color: var(--text-secondary); font-size: 13px;">
        У вас пока нет привязанных банковских карт.<br>
        Добавьте карту с помощью формы ниже.
      </div>
    `;
    return;
  }

  listEl.innerHTML = state.user.cards.map(c => `
    <div class="saved-card-item ${c.isDefault ? 'is-default' : ''}">
      <div class="saved-card-info">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span class="card-mini-brand ${c.brand || 'mir'}">${(c.brand || 'MIR').toUpperCase()}</span>
          <span class="saved-card-number">•••• ${c.number.replace(/\s/g, '').slice(-4)}</span>
          ${c.isDefault ? '<span class="badge-default-card">Основная</span>' : ''}
        </div>
        <div class="saved-card-meta">${escapeHtml(c.holder)} · Срок ${c.expiry}</div>
      </div>
      <div class="saved-card-actions">
        ${!c.isDefault ? `<button class="btn-card-action" onclick="makeCardDefault('${c.id}')" title="Сделать основной">★ Основная</button>` : ''}
        <button class="btn-card-action delete" onclick="deleteSavedCard('${c.id}')" title="Удалить карту">✕</button>
      </div>
    </div>
  `).join('');
}

function makeCardDefault(cardId) {
  if (!state.user.cards) return;
  state.user.cards.forEach(c => {
    c.isDefault = (c.id === cardId);
  });
  syncCurrentUserToStorage(state.user);
  renderMyCardsList();
  renderPaymentSavedCards();
  showToast('Основная карта для оплаты обновлена');
}

function deleteSavedCard(cardId) {
  if (!state.user.cards) return;
  state.user.cards = state.user.cards.filter(c => c.id !== cardId);
  if (state.user.cards.length > 0 && !state.user.cards.some(c => c.isDefault)) {
    state.user.cards[0].isDefault = true;
  }
  syncCurrentUserToStorage(state.user);
  renderMyCardsList();
  renderPaymentSavedCards();
  showToast('Банковская карта удалена');
}

function onNewCardNumberInput(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 16);
  let formatted = val.match(/.{1,4}/g)?.join(' ') || val;
  input.value = formatted;
}

function onNewCardExpiryInput(input) {
  let val = input.value.replace(/\D/g, '').substring(0, 4);
  if (val.length >= 2) {
    val = val.substring(0, 2) + '/' + val.substring(2);
  }
  input.value = val;
}

function onNewCardHolderInput(input) {
  const err = document.getElementById('newCardHolderError');
  const hasCyrillic = /[а-яА-ЯёЁ]/.test(input.value);
  if (hasCyrillic) {
    if (err) err.classList.add('visible');
    input.classList.add('form-input-error');
    input.value = input.value.replace(/[а-яА-ЯёЁ]/g, '');
  } else {
    if (err) err.classList.remove('visible');
    input.classList.remove('form-input-error');
  }
  let val = input.value.replace(/[^a-zA-Z\s]/g, '').toUpperCase().substring(0, 24);
  input.value = val;
}

function handleAddNewCardSubmit() {
  const numInput = document.getElementById('newCardNumber');
  const expInput = document.getElementById('newCardExpiry');
  const cvcInput = document.getElementById('newCardCvc');
  const holderInput = document.getElementById('newCardHolder');
  const isDefInput = document.getElementById('newCardMakeDefault');
  const errNum = document.getElementById('newCardNumberError');
  const errHolder = document.getElementById('newCardHolderError');

  const rawNum = numInput.value.replace(/\s/g, '');
  if (rawNum.length < 16) {
    if (errNum) {
      errNum.textContent = 'Введите полный 16-значный номер карты';
      errNum.classList.add('visible');
    }
    showToast('Введите корректный номер карты (16 цифр)');
    return;
  } else if (errNum) {
    errNum.classList.remove('visible');
  }

  const exp = expInput.value.trim();
  if (exp.length < 5) {
    showToast('Введите срок действия (ММ/ГГ)');
    return;
  }

  const cvc = cvcInput.value.replace(/\D/g, '');
  if (!/^\d{3}$/.test(cvc)) {
    showToast('Введите 3 цифры CVC/CVV');
    return;
  }

  const holder = holderInput.value.trim().toUpperCase();
  if (!holder || /[а-яА-ЯёЁ]/.test(holder) || !/^[A-Z\s]+$/.test(holder)) {
    if (errHolder) errHolder.classList.add('visible');
    showToast('Имя владельца карты должно быть строго на латинице');
    return;
  } else if (errHolder) {
    errHolder.classList.remove('visible');
  }

  // Detect brand
  let brand = 'mir';
  if (rawNum.startsWith('4')) brand = 'visa';
  else if (rawNum.startsWith('5')) brand = 'mastercard';

  const shouldBeDefault = isDefInput ? isDefInput.checked : true;
  if (shouldBeDefault && state.user.cards) {
    state.user.cards.forEach(c => c.isDefault = false);
  }

  const newCard = {
    id: 'card_' + Date.now(),
    number: numInput.value,
    holder: holder,
    expiry: exp,
    brand: brand,
    isDefault: shouldBeDefault || (state.user.cards.length === 0)
  };

  if (!state.user.cards) state.user.cards = [];
  state.user.cards.push(newCard);
  syncCurrentUserToStorage(state.user);

  numInput.value = '';
  expInput.value = '';
  cvcInput.value = '';
  holderInput.value = '';

  renderMyCardsList();
  renderPaymentSavedCards();
  showToast('Новая карта успешно привязана к аккаунту');
}

function renderPaymentSavedCards() {
  const section = document.getElementById('paymentSavedCardsSection');
  const container = document.getElementById('paymentSavedCardsList');
  const manualWrap = document.getElementById('manualCardInputsWrap');
  if (!section || !container) return;

  const hasSavedCards = Boolean(state.isLoggedIn && state.user && Array.isArray(state.user.cards) && state.user.cards.length > 0);

  if (!hasSavedCards) {
    section.style.display = 'none';
    state.selectedPaymentCardId = 'new_card';
    if (manualWrap) manualWrap.style.display = 'block';
    return;
  }

  section.style.display = 'block';

  // Ensure selectedPaymentCardId points to a valid saved card or 'new_card'
  const defaultCard = state.user.cards.find(c => c.isDefault) || state.user.cards[0];
  const isValidSaved = state.user.cards.some(c => c.id === state.selectedPaymentCardId);
  if (state.selectedPaymentCardId !== 'new_card' && !isValidSaved && defaultCard) {
    state.selectedPaymentCardId = defaultCard.id;
  }

  const isNewCardSel = (state.selectedPaymentCardId === 'new_card');

  let html = `<div style="display: flex; flex-direction: column; gap: 8px;">`;
  state.user.cards.forEach(c => {
    const isSel = (c.id === state.selectedPaymentCardId);
    const last4 = String(c.number || '').replace(/\s/g, '').slice(-4);
    html += `
      <div class="pay-card-choice ${isSel ? 'active' : ''}" onclick="selectPaymentCard('${c.id}')">
        <input type="radio" name="payCardRadio" ${isSel ? 'checked' : ''}>
        <span class="card-mini-brand ${c.brand || 'mir'}">${(c.brand || 'MIR').toUpperCase()}</span>
        <div style="flex: 1;">
          <div style="font-size: 13px; font-weight: 700;">•••• ${last4} ${c.isDefault ? '<span class="badge-default-card">Основная</span>' : ''}</div>
          <div style="font-size: 11px; color: var(--text-secondary);">${escapeHtml(c.holder)} · ${escapeHtml(c.expiry)}</div>
        </div>
      </div>
    `;
  });

  html += `
    <button type="button" class="pay-add-card-btn ${isNewCardSel ? 'active' : ''}" onclick="selectPaymentCard('${isNewCardSel ? defaultCard.id : 'new_card'}')">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
        ${isNewCardSel
          ? '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>'
          : '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>'}
      </svg>
      <span>${isNewCardSel ? 'Скрыть поля новой карты' : 'Добавить карту'}</span>
    </button>
  </div>`;

  container.innerHTML = html;

  // Hide manual input fields when a saved card is selected; show them only when adding a new card
  if (manualWrap) {
    manualWrap.style.display = isNewCardSel ? 'block' : 'none';
  }

  // Update visual card preview for selected saved card
  if (!isNewCardSel) {
    const card = state.user.cards.find(c => c.id === state.selectedPaymentCardId);
    if (card) {
      const last4 = String(card.number || '').replace(/\s/g, '').slice(-4);
      const mockNum = document.getElementById('cardMockNumber');
      const mockExp = document.getElementById('cardMockExpiry');
      const mockHolder = document.getElementById('cardMockHolder');
      const mockBrand = document.getElementById('cardMockBrand');
      if (mockNum) mockNum.textContent = last4 ? `•••• •••• •••• ${last4}` : card.number;
      if (mockExp) mockExp.textContent = card.expiry;
      if (mockHolder) mockHolder.textContent = card.holder;
      if (mockBrand) mockBrand.textContent = (card.brand || 'МИР').toUpperCase();
    }
  }
}

function selectPaymentCard(cardId) {
  state.selectedPaymentCardId = cardId;
  if (cardId === 'new_card') {
    const numEl = document.getElementById('cardInputNumber');
    const expEl = document.getElementById('cardInputExpiry');
    const holderEl = document.getElementById('cardInputHolder');
    const cvcEl = document.getElementById('cardInputCvc');
    const errHolder = document.getElementById('cardHolderErrorMsg');
    if (numEl) numEl.value = '';
    if (expEl) expEl.value = '';
    if (holderEl) {
      holderEl.value = '';
      holderEl.classList.remove('form-input-error');
    }
    if (cvcEl) cvcEl.value = '';
    if (errHolder) errHolder.classList.remove('visible');

    const mockNum = document.getElementById('cardMockNumber');
    const mockExp = document.getElementById('cardMockExpiry');
    const mockHolder = document.getElementById('cardMockHolder');
    if (mockNum) mockNum.textContent = '•••• •••• •••• ••••';
    if (mockExp) mockExp.textContent = '••/••';
    if (mockHolder) mockHolder.textContent = 'CARD HOLDER';
    renderPaymentSavedCards();
    if (numEl) numEl.focus();
    return;
  }
  renderPaymentSavedCards();
}

function handleVkLogin() {
  closeModal('authModal');
  state.isLoggedIn = true;
  state.user = {
    id: 'user_vk_1',
    username: 'vk_user',
    name: 'VK User',
    email: 'vk_user@vk.com',
    phone: '+7 (999) 222-33-44',
    role: 'user',
    permissions: ['book_tickets'],
    cards: []
  };
  try {
    localStorage.setItem('zkino_current_user', JSON.stringify(state.user));
  } catch (e) {}
  updateUserProfileUI();
  renderTickets();
  renderPaymentSavedCards();
  showToast('Авторизация через ВКонтакте успешна');
}

function handleLogout() {
  state.isLoggedIn = false;
  document.getElementById('profileHeaderName').textContent = 'Рады вас видеть';
  document.getElementById('profileHeaderDesc').textContent = 'Загляните в афишу, вас ждут новые фильмы';
  document.getElementById('authActionLink').textContent = 'Войти в аккаунт';
  document.getElementById('authActionLink').onclick = () => openAuthModal('login');

  const cardsBadge = document.getElementById('profileCardsBadge');
  const cardsStat = document.getElementById('profileCardsCountStat');
  const ticketsStat = document.getElementById('profileTicketsCount');
  if (cardsBadge) cardsBadge.textContent = '0';
  if (cardsStat) cardsStat.textContent = '0';
  if (ticketsStat) ticketsStat.textContent = '0';

  updateAdminAccessUI();
  renderTickets();
  showToast('Вы вышли из аккаунта');
}

function updateUserProfileUI() {
  document.getElementById('profileHeaderName').textContent = `Привет, ${state.user.name || state.user.username}!`;
  document.getElementById('profileHeaderDesc').textContent = `${state.user.phone} · ${state.user.email}`;
  document.getElementById('authActionLink').textContent = 'Выйти из аккаунта';
  document.getElementById('authActionLink').onclick = handleLogout;

  const cardsCount = state.user.cards ? state.user.cards.length : 0;
  const activeTicketsCount = getCurrentUserTickets().filter(t => t.status === 'active').length;

  const cardsBadge = document.getElementById('profileCardsBadge');
  const cardsStat = document.getElementById('profileCardsCountStat');
  const ticketsStat = document.getElementById('profileTicketsCount');
  if (cardsBadge) cardsBadge.textContent = cardsCount;
  if (cardsStat) cardsStat.textContent = cardsCount;
  if (ticketsStat) ticketsStat.textContent = activeTicketsCount;

  updateAdminAccessUI();
}

function togglePasswordVisibility(id) {
  const el = document.getElementById(id);
  if (el) {
    el.type = el.type === 'password' ? 'text' : 'password';
  }
}

function applyPhoneMask(input) {
  let x = input.value.replace(/\D/g, '').match(/(\d{0,1})(\d{0,3})(\d{0,3})(\d{0,2})(\d{0,2})/);
  if (!x[2]) {
    input.value = x[1] ? '+7 (' : '';
  } else {
    input.value = '+7 (' + x[2] + (x[3] ? ') ' + x[3] : '') + (x[4] ? '-' + x[4] : '') + (x[5] ? '-' + x[5] : '');
  }
}

// Toast notification
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toastMsg');
  const text = document.getElementById('toastText');
  if (!toast || !text) return;

  text.textContent = msg;
  toast.classList.add('show');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}

// ==================== DYNAMIC CATALOG RENDERING (HOME, AFISHA, HERO) ====================
function getFallbackMovie() {
  const keys = Object.keys(MOVIES_DATA);
  return keys.length > 0 ? MOVIES_DATA[keys[0]] : null;
}

function buildMovieCardHtml(movie, btnLabel) {
  const is18Plus = movie.age === '18+';
  const badgeStyle = is18Plus ? ' style="background: #dc2626;"' : '';
  const cinemaSubtitle = `${escapeHtml(movie.cinema)} · ${escapeHtml(movie.hall)}${movie.format ? ' (' + escapeHtml(movie.format) + ')' : ''}`;

  return `
    <div class="event-card" onclick="openMovieDetail('${movie.id}')">
      <div class="event-thumb">
        <img src="${movie.thumb}" alt="${escapeHtml(movie.title)}">
        <span class="thumb-badge"${badgeStyle}>${escapeHtml(movie.age)}</span>
      </div>
      <div class="event-card-info">
        <div class="event-meta-top">
          <span class="event-date">${escapeHtml(movie.date)}</span>
          <span class="rating-pill">★ ${escapeHtml(movie.rating)}</span>
        </div>
        <h3 class="event-name">${escapeHtml(movie.title)}</h3>
        <span class="event-cinema">${cinemaSubtitle}</span>
        <div class="event-footer-row">
          <span class="event-price">от ${formatRub(movie.price)}</span>
          <button class="card-action-mini-btn" onclick="event.stopPropagation(); startBooking('${movie.id}')">${btnLabel}</button>
        </div>
      </div>
    </div>
  `;
}

function renderFeaturedHero() {
  const hero = document.getElementById('homeFeaturedCard');
  if (!hero) return;

  const featuredId = getFeaturedMovieId();
  const movie = featuredId ? MOVIES_DATA[featuredId] : null;
  const cat = state.activeFilter || 'all';

  if (!movie || cat === 'comedy' || cat === 'horror' || cat === 'night') {
    hero.style.display = 'none';
    return;
  }

  hero.style.display = 'block';
  const is18Plus = movie.age === '18+';
  const shortDesc = movie.description.length > 125 ? movie.description.substring(0, 122) + '...' : movie.description;

  hero.innerHTML = `
    <div class="featured-banner-wrap" onclick="openMovieDetail('${movie.id}')">
      <img src="${movie.poster || movie.thumb}" alt="${escapeHtml(movie.title)}" class="featured-banner-img">
      <div class="banner-gradient-overlay"></div>
      <div class="banner-badges">
        <span class="rating-badge">★ ${escapeHtml(movie.rating)} Кинопоиск</span>
        <span class="age-badge"${is18Plus ? ' style="background: #dc2626; border-color: #ef4444;"' : ''}>${escapeHtml(movie.age)}</span>
        <span class="format-badge">${escapeHtml(movie.format)}</span>
      </div>
      <button class="banner-play-btn" onclick="event.stopPropagation(); openMovieDetail('${movie.id}')" title="Смотреть трейлер">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        <span>Трейлер</span>
      </button>
    </div>
    <div class="featured-body">
      <div class="featured-type-row">
        <span class="featured-type-label">${escapeHtml(movie.genre)} · ${escapeHtml(movie.date)}</span>
        <span class="featured-cinema-label">${escapeHtml(movie.cinema)} · ${escapeHtml(movie.hall.split('(')[0].trim())}</span>
      </div>
      <h2 class="featured-title" onclick="openMovieDetail('${movie.id}')">${escapeHtml(movie.title)}</h2>
      <p class="featured-desc">${escapeHtml(shortDesc)}</p>
      <div class="featured-actions">
        <button class="btn-primary" onclick="startBooking('${movie.id}')">
          Купить билет · от ${formatRub(movie.price)}
        </button>
        <button class="btn-secondary" onclick="openMovieDetail('${movie.id}')">
          О фильме
        </button>
      </div>
    </div>
  `;
}

function getDateSortKey(movieOrDate) {
  if (movieOrDate && typeof movieOrDate === 'object' && movieOrDate.isoDate) {
    return movieOrDate.isoDate;
  }
  const str = String(movieOrDate || '');
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
  const part = str.split('·')[0].trim().toLowerCase();
  const dayMatch = part.match(/(\d{1,2})/);
  const day = dayMatch ? parseInt(dayMatch[1], 10) : 99;
  const months = ['янв', 'фев', 'мар', 'апр', 'май', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  let monthIdx = 11;
  for (let i = 0; i < months.length; i++) {
    if (part.includes(months[i])) {
      monthIdx = i;
      break;
    }
  }
  return `9999-${String(monthIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function getHallSortOrder(hallStr) {
  const norm = normalizeHallName(hallStr);
  if (norm === 'VIP Зал') return 99;
  const m = norm.match(/(\d+)/);
  return m ? parseInt(m[1], 10) : 50;
}

function getFirstSessionMinutes(movie) {
  const sessions = movie.sessions || [];
  if (sessions.length > 0) {
    const mins = sessions.map(parseTimeToCinemaMinutes).filter(v => v !== null);
    if (mins.length > 0) return Math.min(...mins);
  }
  const timePart = (movie.date || '').split('·')[1] || '';
  const fallback = parseTimeToCinemaMinutes(timePart.trim());
  return fallback !== null ? fallback : 9999;
}

function sortMoviesBySchedule(moviesArr, mode = 'datetime') {
  return moviesArr.slice().sort((a, b) => {
    if (mode === 'title') {
      return (a.title || '').localeCompare(b.title || '', 'ru');
    }
    if (mode === 'hall') {
      const cCmp = (a.cinema || '').localeCompare(b.cinema || '', 'ru');
      if (cCmp !== 0) return cCmp;
      const hCmp = getHallSortOrder(a.hall) - getHallSortOrder(b.hall);
      if (hCmp !== 0) return hCmp;
      const dCmp = getDateSortKey(a).localeCompare(getDateSortKey(b));
      if (dCmp !== 0) return dCmp;
      return getFirstSessionMinutes(a) - getFirstSessionMinutes(b);
    }
    // Default: chronological by isoDate -> first session time -> cinema -> hall
    const dCmp = getDateSortKey(a).localeCompare(getDateSortKey(b));
    if (dCmp !== 0) return dCmp;
    const tCmp = getFirstSessionMinutes(a) - getFirstSessionMinutes(b);
    if (tCmp !== 0) return tCmp;
    const cCmp = (a.cinema || '').localeCompare(b.cinema || '', 'ru');
    if (cCmp !== 0) return cCmp;
    return getHallSortOrder(a.hall) - getHallSortOrder(b.hall);
  });
}

function renderHomeMovies() {
  const list = document.getElementById('homeMoviesList');
  const seeAll = document.getElementById('homeSeeAllLink');
  const allMovies = sortMoviesBySchedule(Object.values(MOVIES_DATA), 'datetime');
  const cat = state.activeFilter || 'all';
  const dateFilterIso = state.selectedDateIso || 'all';

  if (seeAll) {
    seeAll.textContent = `Вся афиша (${allMovies.length} ${getNoun(allMovies.length, 'фильм', 'фильма', 'фильмов')}) →`;
  }

  if (!list) return;

  const filtered = allMovies.filter(movie => {
    if (dateFilterIso !== 'all' && getMovieIsoDate(movie) !== dateFilterIso) return false;
    if (cat === 'all') return true;
    if (cat === 'horror') return movie.category === 'horror';
    if (cat === 'night') return Boolean(movie.isNightOnly);
    if (cat === 'action') return movie.category === 'action';
    if (cat === 'comedy') return movie.category === 'comedy';
    if (cat === 'premiere') return movie.category === 'premiere' || parseFloat(movie.rating) >= 8.0;
    return true;
  });

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="tickets-empty-box" style="padding: 28px 16px;">
        <h3>На выбранную дату или категорию фильмов нет</h3>
        <p>Выберите «Все дни» или другую категорию.</p>
      </div>
    `;
    return;
  }

  list.innerHTML = filtered.map(m => buildMovieCardHtml(m, 'Билеты')).join('');
}

function renderAfishaMovies() {
  const list = document.getElementById('afishaList');
  const countEl = document.getElementById('afishaEventsCount');
  if (!list) return;

  const formatStr = state.activeFormat || 'Все';
  const allMovies = sortMoviesBySchedule(Object.values(MOVIES_DATA), 'datetime');

  const filtered = allMovies.filter(movie => {
    if (formatStr === 'Все') return true;
    if (formatStr === '18+') return movie.age === '18+';
    if (formatStr === 'Ночной') return Boolean(movie.isNightOnly);
    if (formatStr.includes('IMAX')) return (movie.format || '').includes('IMAX');
    if (formatStr.includes('3D')) return (movie.format || '').includes('3D');
    if (formatStr.includes('2D')) return (movie.format || '').includes('2D');
    if (formatStr.includes('VIP')) return (movie.vipPrice || 0) >= 1800;
    return true;
  });

  if (countEl) {
    countEl.textContent = `Ближайшие сеансы · ${filtered.length} ${getNoun(filtered.length, 'фильм', 'фильма', 'фильмов')}`;
  }

  if (filtered.length === 0) {
    list.innerHTML = `
      <div class="tickets-empty-box" style="padding: 28px 16px;">
        <h3>Нет сеансов по выбранному фильтру</h3>
        <p>Попробуйте выбрать другой формат показа.</p>
      </div>
    `;
    return;
  }

  list.innerHTML = filtered.map(m => buildMovieCardHtml(m, 'Купить')).join('');
}

function renderAllMovieCatalogViews() {
  renderFeaturedHero();
  renderHomeMovies();
  renderAfishaMovies();
  renderSearchResults(document.getElementById('searchInput')?.value || '');
  if (isCurrentUserAdmin()) {
    renderAdminPanel();
  }
}

// ==================== ADMIN PANEL CONTROLLER (RBAC & CMS) ====================
function updateAdminAccessUI() {
  const isAdmin = isCurrentUserAdmin();
  const profileBtn = document.getElementById('profileAdminBtn');
  const headerBtn = document.getElementById('headerAdminBtn');
  const desktopLink = document.getElementById('desktopAdminLink');

  if (profileBtn) profileBtn.style.display = isAdmin ? 'flex' : 'none';
  if (headerBtn) headerBtn.style.display = isAdmin ? 'inline-flex' : 'none';
  if (desktopLink) desktopLink.style.display = isAdmin ? 'inline-block' : 'none';

  if (!isAdmin && state.currentView === 'admin') {
    navigateTo('home', false);
  }
}

function switchAdminTab(tab) {
  if (!isCurrentUserAdmin()) return;
  if (state.adminActiveTab === 'tickets' && tab !== 'tickets') {
    purgeCompletedRefunds();
  }
  state.adminActiveTab = tab;

  const tabs = ['schedule', 'movies', 'tickets', 'users'];
  tabs.forEach(t => {
    const cap = t.charAt(0).toUpperCase() + t.slice(1);
    const btn = document.getElementById('adminTab' + cap);
    const panel = document.getElementById('adminPanel' + cap);
    if (btn) btn.classList.toggle('active', t === tab);
    if (panel) panel.style.display = (t === tab) ? 'block' : 'none';
  });

  renderAdminPanel();
}

function setAdminAgeFilter(age, btn) {
  state.adminAgeFilter = age;
  document.querySelectorAll('#adminPanelMovies .admin-chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderAdminMoviesList();
}

function renderAdminPanel() {
  if (!isCurrentUserAdmin()) return;

  const movies = Object.values(MOVIES_DATA);
  const totalSessions = movies.reduce((sum, m) => sum + ((m.sessions && m.sessions.length) || 0), 0);
  const activeTicketsList = (state.tickets || []).filter(t => t.status === 'active');
  const soldSeatsCount = activeTicketsList.reduce((sum, t) => sum + getTicketSeats(t).length, 0);
  const activeRevenue = activeTicketsList.reduce((sum, t) => sum + (t.price || 0), 0);

  const kpiMovies = document.getElementById('adminKpiMovies');
  const kpiSessions = document.getElementById('adminKpiSessions');
  const kpiSeats = document.getElementById('adminKpiSeats');
  const kpiRevenue = document.getElementById('adminKpiRevenue');

  if (kpiMovies) kpiMovies.textContent = movies.length;
  if (kpiSessions) kpiSessions.textContent = totalSessions;
  if (kpiSeats) kpiSeats.textContent = soldSeatsCount;
  if (kpiRevenue) kpiRevenue.textContent = formatRub(activeRevenue);

  if (state.adminActiveTab === 'schedule') {
    renderAdminScheduleBoard();
  } else if (state.adminActiveTab === 'movies') {
    renderAdminMoviesList();
  } else if (state.adminActiveTab === 'tickets') {
    renderAdminTicketsList();
  } else if (state.adminActiveTab === 'users') {
    renderAdminUsersList();
  }
}

// ==================== ADMIN DAILY SCHEDULE BOARD (COLUMNS BY HALL) ====================
function selectAdminScheduleDay(isoDate) {
  if (!isoDate) return;
  state.adminScheduleDateIso = isoDate;
  renderAdminScheduleBoard();
}

function onAdminScheduleDatePick(isoDate) {
  if (!isoDate) return;
  if (!isStrictlyFutureIsoDate(isoDate)) {
    showToast(`Выберите будущий день (не раньше ${formatIsoDateRu(getMinAllowedMovieIsoDate())})`);
    const picker = document.getElementById('adminScheduleDatePicker');
    if (picker) picker.value = state.adminScheduleDateIso;
    return;
  }
  state.adminScheduleDateIso = isoDate;
  renderAdminScheduleBoard();
}

function renderAdminScheduleDayPills() {
  const pillsBar = document.getElementById('adminScheduleDayPills');
  const datePicker = document.getElementById('adminScheduleDatePicker');
  const minIso = getMinAllowedMovieIsoDate();

  if (!state.adminScheduleDateIso || !isStrictlyFutureIsoDate(state.adminScheduleDateIso)) {
    state.adminScheduleDateIso = minIso;
  }

  if (datePicker) {
    datePicker.min = minIso;
    datePicker.value = state.adminScheduleDateIso;
  }
  if (!pillsBar) return;

  // Collect next 10 future days + any further dates that already have scheduled movies
  const daySet = new Set();
  for (let i = 1; i <= 10; i++) {
    daySet.add(getFutureIsoDate(i));
  }
  Object.values(MOVIES_DATA).forEach(m => {
    const iso = getMovieIsoDate(m);
    if (isStrictlyFutureIsoDate(iso)) daySet.add(iso);
  });
  if (isStrictlyFutureIsoDate(state.adminScheduleDateIso)) {
    daySet.add(state.adminScheduleDateIso);
  }

  const days = [...daySet].sort();
  const moviesByDay = new Set(Object.values(MOVIES_DATA).map(getMovieIsoDate));

  pillsBar.innerHTML = days.map(iso => {
    const { wd, num } = formatIsoDateShortRu(iso);
    const hasMovies = moviesByDay.has(iso);
    const isActive = iso === state.adminScheduleDateIso;
    return `
      <button type="button" class="admin-day-pill ${isActive ? 'active' : ''}" onclick="selectAdminScheduleDay('${iso}')">
        <span class="adp-wd">${wd}</span>
        <span class="adp-date">${num}</span>
        <span class="adp-dot ${hasMovies ? '' : 'empty'}" title="${hasMovies ? 'Есть сеансы' : 'Свободный день'}"></span>
      </button>
    `;
  }).join('');
}

function renderAdminScheduleBoard() {
  renderAdminScheduleDayPills();

  const columnsEl = document.getElementById('adminScheduleColumns');
  const summaryEl = document.getElementById('adminScheduleDaySummary');
  if (!columnsEl) return;

  const selectedIso = state.adminScheduleDateIso || getMinAllowedMovieIsoDate();
  const cinemaFilter = document.getElementById('adminScheduleCinemaFilter')?.value || 'all';

  const cinemas = cinemaFilter === 'all' ? ['Руськино', 'Киномакс'] : [cinemaFilter];
  const standardHalls = ['Зал 1', 'Зал 2', 'Зал 3', 'VIP Зал'];

  const dayMovies = Object.values(MOVIES_DATA).filter(m =>
    getMovieIsoDate(m) === selectedIso &&
    (cinemaFilter === 'all' || m.cinema === cinemaFilter)
  );

  const totalDaySessions = dayMovies.reduce((sum, m) => sum + ((m.sessions && m.sessions.length) || 0), 0);
  if (summaryEl) {
    summaryEl.textContent = `${formatIsoDateFullRu(selectedIso)} · ${dayMovies.length} ${getNoun(dayMovies.length, 'фильм', 'фильма', 'фильмов')} · ${totalDaySessions} ${getNoun(totalDaySessions, 'сеанс', 'сеанса', 'сеансов')}`;
  }

  // Build column descriptors for each cinema + hall
  const columns = [];
  cinemas.forEach(cinema => {
    standardHalls.forEach(hall => {
      const hallMovies = dayMovies.filter(m => m.cinema === cinema && normalizeHallName(m.hall) === hall);
      const slots = [];
      hallMovies.forEach(m => {
        const durMin = parseDurationMinutes(m.duration);
        (m.sessions || []).forEach(sess => {
          const startMin = parseTimeToCinemaMinutes(sess);
          if (startMin === null) return;
          slots.push({
            movie: m,
            startMin,
            startLabel: formatCinemaMinutes(startMin),
            endLabel: formatCinemaMinutes(startMin + durMin),
            cleanEndLabel: formatCinemaMinutes(startMin + durMin + HALL_TURNOVER_MINUTES)
          });
        });
      });
      slots.sort((a, b) => a.startMin - b.startMin);
      columns.push({ cinema, hall, slots });
    });
  });

  // Sort busy halls first so the admin immediately sees scheduled movies on mobile and desktop
  columns.sort((a, b) => {
    const aBusy = a.slots.length > 0 ? 0 : 1;
    const bBusy = b.slots.length > 0 ? 0 : 1;
    if (aBusy !== bBusy) return aBusy - bBusy;
    const cCmp = a.cinema.localeCompare(b.cinema, 'ru');
    if (cCmp !== 0) return cCmp;
    return getHallSortOrder(a.hall) - getHallSortOrder(b.hall);
  });

  columnsEl.innerHTML = columns.map(col => {
    const slotsHtml = col.slots.length === 0
      ? `<div class="schedule-empty-col">Зал свободен весь день</div>`
      : col.slots.map(s => {
          const is18 = s.movie.age === '18+';
          return `
            <div class="schedule-slot-card ${is18 ? 'is-18' : ''}" onclick="openAdminMovieModal('${s.movie.id}')" style="cursor: pointer;" title="Нажмите, чтобы редактировать фильм">
              <div class="schedule-slot-card-top">
                <span class="schedule-slot-time-badge">${s.startLabel} – ${s.endLabel}</span>
                <span class="thumb-badge" style="position: static;${is18 ? ' background: #dc2626;' : ''}">${escapeHtml(s.movie.age)}</span>
              </div>
              <div class="schedule-slot-movie-title">${escapeHtml(s.movie.title)}</div>
              <div class="schedule-slot-movie-meta">
                <span>${escapeHtml(s.movie.format)} · уборка до ${s.cleanEndLabel}</span>
                <b>от ${formatRub(s.movie.price)}</b>
              </div>
            </div>
          `;
        }).join('');

    return `
      <div class="schedule-hall-col">
        <div class="schedule-hall-col-head">
          <span class="schedule-hall-col-title">${escapeHtml(col.cinema)} · ${escapeHtml(col.hall)}</span>
          <span class="schedule-hall-col-meta">${col.slots.length} ${getNoun(col.slots.length, 'сеанс', 'сеанса', 'сеансов')}</span>
        </div>
        <div class="schedule-hall-col-body">
          ${slotsHtml}
          <button type="button" class="schedule-col-add-btn" onclick="openAdminMovieModalForSlot('${escapeHtml(col.cinema)}', '${escapeHtml(col.hall)}', '${selectedIso}')">
            + Добавить фильм в этот зал
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function openAdminMovieModalForSlot(cinema, hall, isoDate) {
  openAdminMovieModal(null);
  const cinemaEl = document.getElementById('adminMovieCinema');
  const hallEl = document.getElementById('adminMovieHall');
  const dateEl = document.getElementById('adminMovieDate');
  if (cinemaEl) cinemaEl.value = cinema;
  if (hallEl) hallEl.value = normalizeHallName(hall);
  if (dateEl && isStrictlyFutureIsoDate(isoDate)) dateEl.value = isoDate;
  onAdminScheduleParamChange();
}

function renderAdminMoviesList() {
  const container = document.getElementById('adminMoviesList');
  if (!container) return;

  const q = (document.getElementById('adminMovieSearch')?.value || '').trim().toLowerCase();
  const ageFilter = state.adminAgeFilter || 'all';
  const sortMode = document.getElementById('adminMovieSort')?.value || 'hall';
  const featuredId = getFeaturedMovieId();

  const filtered = Object.values(MOVIES_DATA).filter(m => {
    const matchAge = (ageFilter === 'all') || (m.age === ageFilter);
    const matchQuery = !q ||
      (m.title || '').toLowerCase().includes(q) ||
      (m.genre || '').toLowerCase().includes(q) ||
      (m.cinema || '').toLowerCase().includes(q) ||
      (m.hall || '').toLowerCase().includes(q);
    return matchAge && matchQuery;
  });

  const movies = sortMoviesBySchedule(filtered, sortMode);

  if (movies.length === 0) {
    container.innerHTML = `
      <div class="tickets-empty-box" style="padding: 26px 16px;">
        <h3>Фильмы не найдены</h3>
        <p>Измените фильтр или нажмите «Добавить фильм», чтобы создать новую карточку.</p>
      </div>
    `;
    return;
  }

  const buildCard = (m) => {
    const isFeatured = m.id === featuredId;
    const is18Plus = m.age === '18+';
    const isNight = Boolean(m.isNightOnly);
    const datePart = (m.date || '').split('·')[0].trim();
    const sessionsHtml = (m.sessions || []).map(s =>
      `<span class="admin-session-tag ${isNight ? 'night' : ''}">${escapeHtml(s)}</span>`
    ).join('');

    return `
      <div class="admin-movie-card ${isFeatured ? 'is-featured' : ''}">
        <div class="admin-movie-top">
          <div class="admin-movie-thumb">
            <img src="${m.thumb}" alt="${escapeHtml(m.title)}">
          </div>
          <div class="admin-movie-info">
            <div class="admin-movie-title-row">
              <span class="admin-movie-title">${escapeHtml(m.title)}</span>
              <span class="thumb-badge" style="position: static;${is18Plus ? ' background: #dc2626;' : ''}">${escapeHtml(m.age)}</span>
              ${isFeatured ? '<span class="admin-featured-tag">На баннере</span>' : ''}
            </div>
            <div class="admin-movie-meta">
              ${escapeHtml(m.cinema)} · ${escapeHtml(normalizeHallName(m.hall))} · ${escapeHtml(datePart)} · ${escapeHtml(m.format)}
            </div>
            <div class="admin-movie-meta">
              Стандарт: <b>${formatRub(m.price)}</b> · VIP: <b>${formatRub(m.vipPrice)}</b> · ${escapeHtml(m.duration || '')}
            </div>
            <div class="admin-sessions-mini">${sessionsHtml}</div>
          </div>
        </div>
        <div class="admin-movie-actions">
          <button type="button" class="admin-act-btn" onclick="openAdminMovieModal('${m.id}')">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
            <span>Изменить</span>
          </button>
          ${!isFeatured ? `
            <button type="button" class="admin-act-btn accent" onclick="setFeaturedMovieFromAdmin('${m.id}')">
              <span>На главную</span>
            </button>
          ` : ''}
          <button type="button" class="admin-act-btn danger" onclick="openAdminDeleteModal('${m.id}')">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
            <span>Удалить</span>
          </button>
        </div>
      </div>
    `;
  };

  if (sortMode === 'hall') {
    const groups = [];
    const groupMap = new Map();
    movies.forEach(m => {
      const key = `${m.cinema} · ${normalizeHallName(m.hall)}`;
      if (!groupMap.has(key)) {
        const g = { key, items: [] };
        groupMap.set(key, g);
        groups.push(g);
      }
      groupMap.get(key).items.push(m);
    });

    container.innerHTML = groups.map(g => {
      const sessCount = g.items.reduce((s, it) => s + ((it.sessions && it.sessions.length) || 0), 0);
      return `
        <div class="admin-hall-group-header">
          <span>${escapeHtml(g.key)}</span>
          <span class="admin-hall-group-count">${g.items.length} ${getNoun(g.items.length, 'фильм', 'фильма', 'фильмов')} · ${sessCount} ${getNoun(sessCount, 'сеанс', 'сеанса', 'сеансов')}</span>
        </div>
        ${g.items.map(buildCard).join('')}
      `;
    }).join('');
  } else {
    container.innerHTML = movies.map(buildCard).join('');
  }
}

function populateAdminTicketMovieFilter() {
  const selectEl = document.getElementById('adminTicketMovieFilter');
  if (selectEl) {
    const prevVal = selectEl.value || 'all';
    const titles = [...new Set((state.tickets || []).map(t => getTicketMovieInfo(t).title))].sort((a, b) => a.localeCompare(b, 'ru'));
    selectEl.innerHTML = `<option value="all">Все фильмы</option>` +
      titles.map(title => `<option value="${escapeHtml(title)}">${escapeHtml(title)}</option>`).join('');
    selectEl.value = (prevVal !== 'all' && titles.includes(prevVal)) ? prevVal : 'all';
  }
}

function clearAdminTicketUserFilter() {
  const userEl = document.getElementById('adminTicketUserFilter');
  if (userEl) {
    userEl.value = '';
    userEl.focus();
  }
  renderAdminTicketsList();
}

function setAdminTicketStatusFilter(status, btn) {
  if (state.adminTicketStatusFilter === 'cancelled' && status !== 'cancelled') {
    purgeCompletedRefunds();
  }
  state.adminTicketStatusFilter = status;
  document.querySelectorAll('#adminPanelTickets .admin-chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderAdminTicketsList();
}

function resetAdminTicketFilters() {
  if (state.adminTicketStatusFilter === 'cancelled') {
    purgeCompletedRefunds();
  }
  const searchEl = document.getElementById('adminTicketSearch');
  const movieEl = document.getElementById('adminTicketMovieFilter');
  const cinemaEl = document.getElementById('adminTicketCinemaFilter');
  const userEl = document.getElementById('adminTicketUserFilter');
  if (searchEl) searchEl.value = '';
  if (movieEl) movieEl.value = 'all';
  if (cinemaEl) cinemaEl.value = 'all';
  if (userEl) userEl.value = '';
  state.adminTicketStatusFilter = 'all';
  document.querySelectorAll('#adminPanelTickets .admin-chip').forEach(c => {
    c.classList.toggle('active', c.getAttribute('data-ticket-status') === 'all');
  });
  renderAdminTicketsList();
}

function renderAdminTicketsList() {
  const container = document.getElementById('adminTicketsList');
  const summaryEl = document.getElementById('adminTicketsSummaryText');
  const resetBtn = document.getElementById('adminTicketsResetBtn');
  if (!container) return;

  populateAdminTicketMovieFilter();

  const q = (document.getElementById('adminTicketSearch')?.value || '').trim().toLowerCase();
  const statusFilter = state.adminTicketStatusFilter || 'all';
  const movieFilter = document.getElementById('adminTicketMovieFilter')?.value || 'all';
  const cinemaFilter = document.getElementById('adminTicketCinemaFilter')?.value || 'all';
  const userRawQuery = (document.getElementById('adminTicketUserFilter')?.value || '').trim();
  const userQuery = userRawQuery.toLowerCase().replace(/^@+/, '');

  const userClearBtn = document.getElementById('adminTicketUserClearBtn');
  if (userClearBtn) userClearBtn.style.display = userRawQuery ? 'inline-flex' : 'none';

  const hasActiveFilters = Boolean(q || statusFilter !== 'all' || movieFilter !== 'all' || cinemaFilter !== 'all' || userQuery);
  if (resetBtn) resetBtn.style.display = hasActiveFilters ? 'inline-block' : 'none';

  const allTickets = (state.tickets || []).slice().reverse();
  if (allTickets.length === 0) {
    if (summaryEl) summaryEl.textContent = 'Всего билетов: 0';
    container.innerHTML = `
      <div class="tickets-empty-box" style="padding: 26px 16px;">
        <h3>Заказов пока нет</h3>
        <p>Здесь будут отображаться все оформленные и отменённые билеты зрителей.</p>
      </div>
    `;
    return;
  }

  // Index registered users once for fast O(1) lookup by username
  const usersByUsername = new Map();
  getUsersDatabase().forEach(u => {
    if (u && u.username) usersByUsername.set(String(u.username).toLowerCase(), u);
  });

  const filtered = allTickets.filter(t => {
    const info = getTicketMovieInfo(t);
    const ownerKey = String(t.ownerUsername || '__guest__').toLowerCase();
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    if (movieFilter !== 'all' && info.title !== movieFilter) return false;
    if (cinemaFilter !== 'all' && info.cinema !== cinemaFilter) return false;

    if (userQuery) {
      const regUser = usersByUsername.get(ownerKey);
      const accountHaystack = ownerKey === '__guest__'
        ? 'гость guest без входа'
        : [
            ownerKey,
            `@${ownerKey}`,
            t.ownerName || '',
            regUser ? (regUser.name || '') : '',
            regUser ? (regUser.email || '') : '',
            regUser ? (regUser.phone || '') : ''
          ].join(' ').toLowerCase();
      if (!accountHaystack.includes(userQuery)) return false;
    }

    if (q) {
      const buyer = (t.ownerUsername && t.ownerUsername !== '__guest__') ? `@${t.ownerUsername} ${t.ownerName || ''}` : 'гость';
      const seatTokens = getTicketSeats(t).map(s => `ряд ${s.row} место ${s.col} р${s.row} м${s.col}`).join(' ');
      const haystack = [
        t.id,
        buyer,
        info.title,
        info.cinema,
        info.hall,
        info.dateLabel,
        formatTicketSeatsText(t, false),
        seatTokens
      ].join(' ').toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const filteredSum = filtered.reduce((sum, t) => sum + (t.price || 0), 0);
  if (summaryEl) {
    summaryEl.textContent = `Показано: ${filtered.length} ${getNoun(filtered.length, 'билет', 'билета', 'билетов')} из ${allTickets.length} · ${formatRub(filteredSum)}`;
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="tickets-empty-box" style="padding: 26px 16px;">
        <h3>Билеты не найдены</h3>
        <p>По выбранным фильтрам ничего не найдено. Попробуйте изменить запрос или сбросить фильтры.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(t => {
    const info = getTicketMovieInfo(t);
    const isActive = t.status === 'active';
    const seatCount = getTicketSeats(t).length;
    const seatsText = formatTicketSeatsText(t, false);
    const buyerLabel = t.ownerUsername && t.ownerUsername !== '__guest__'
      ? `@${t.ownerUsername}`
      : 'Гость';

    if (isActive) {
      return `
        <div class="admin-data-card">
          <div style="min-width: 0;">
            <div style="font-size: 13px; font-weight: 700; color: var(--text-primary);">${escapeHtml(info.title)}</div>
            <div style="font-size: 11px; color: var(--text-secondary); margin-top: 2px;">
              ${escapeHtml(info.dateLabel)} · ${escapeHtml(info.cinema)} (${escapeHtml(info.hall)}) · ${escapeHtml(seatsText)}
            </div>
            <div style="font-size: 11px; color: var(--text-secondary); margin-top: 2px;">
              Код ${escapeHtml(t.id)} · ${seatCount} ${getNoun(seatCount, 'место', 'места', 'мест')} · Покупатель: <b>${escapeHtml(buyerLabel)}</b> · ${formatRub(t.price)}
            </div>
          </div>
          <span class="admin-status-badge active">Активен</span>
        </div>
      `;
    }

    const isDone = getTicketRefundStatus(t) === 'completed';
    return `
      <div class="admin-data-card refund-card">
        <div class="admin-data-card-top">
          <div style="min-width: 0;">
            <div style="font-size: 13px; font-weight: 700; color: var(--text-primary);">${escapeHtml(info.title)}</div>
            <div style="font-size: 11px; color: var(--text-secondary); margin-top: 2px;">
              ${escapeHtml(info.dateLabel)} · ${escapeHtml(info.cinema)} (${escapeHtml(info.hall)}) · ${escapeHtml(seatsText)}
            </div>
            <div style="font-size: 11px; color: var(--text-secondary); margin-top: 2px;">
              Код ${escapeHtml(t.id)} · ${seatCount} ${getNoun(seatCount, 'место', 'места', 'мест')} · Покупатель: <b>${escapeHtml(buyerLabel)}</b> · ${formatRub(t.price)}
            </div>
          </div>
          <span class="admin-status-badge ${isDone ? 'refund-done' : 'cancelled'}">
            ${isDone ? 'Возврат выполнен' : 'Возврат'}
          </span>
        </div>

        <div class="refund-status-box ${isDone ? 'completed' : ''}">
          <div class="refund-status-row">
            <span class="refund-pill ${isDone ? 'completed' : 'processing'}">
              ${isDone ? '✓ Возврат выполнен' : '↺ Возврат выполняется'}
            </span>
            <span style="font-size: 11px; color: var(--text-secondary);">
              ${isDone ? `Проверено: ${escapeHtml(t.refundCheckedAt || 'Сегодня')}` : `Запрос: ${escapeHtml(t.refundRequestedAt || 'Сегодня')}`}
            </span>
          </div>
          <div class="refund-status-desc">
            ${isDone
              ? `Проверка завершена: ошибок не обнаружено. Возврат ${formatRub(t.refundAmount)} успешно выполнен.`
              : `Заявка в обработке банка, ошибок не обнаружено. Скоро деньги поступят покупателю (${formatRub(t.refundAmount)}).`
            }
          </div>
        </div>

        <div class="refund-card-actions">
          <button type="button" class="admin-act-btn" onclick="openRefundStatusModal('${escapeHtml(t.id)}', true)">
            <span>Подробнее</span>
          </button>
          ${isDone
            ? `<button type="button" class="admin-act-btn" disabled style="opacity: 0.72; cursor: default;">
                 <span>✓ Возврат выполнен</span>
               </button>`
            : `<button type="button" class="admin-act-btn accent" onclick="adminRefreshRefundStatus('${escapeHtml(t.id)}', this)">
                 <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                 <span>Обновить информацию</span>
               </button>`
          }
        </div>
      </div>
    `;
  }).join('');
}

function renderAdminUsersList() {
  const container = document.getElementById('adminUsersList');
  if (!container) return;

  const users = getUsersDatabase();
  const currentUsername = (state.user && state.user.username || '').toLowerCase();

  container.innerHTML = users.map(u => {
    const isAdmin = u.role === 'admin';
    const isSelf = (u.username || '').toLowerCase() === currentUsername;
    const userTicketCount = (state.tickets || []).filter(
      t => t.status === 'active' && (t.ownerUsername || '').toLowerCase() === (u.username || '').toLowerCase()
    ).length;

    return `
      <div class="admin-movie-card" style="gap: 10px;">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 10px;">
          <div style="min-width: 0;">
            <div style="font-size: 13px; font-weight: 700; color: var(--text-primary);">
              ${escapeHtml(u.name || u.username)} <span style="font-weight: 500; color: var(--text-secondary);">@${escapeHtml(u.username)}</span>
            </div>
            <div style="font-size: 11px; color: var(--text-secondary); margin-top: 2px;">
              ${escapeHtml(u.email)} · ${escapeHtml(u.phone)}
            </div>
            <div style="font-size: 11px; color: var(--text-secondary); margin-top: 2px;">
              Активных билетов: ${userTicketCount} · Привязанных карт: ${(u.cards && u.cards.length) || 0}
            </div>
          </div>
          <span class="admin-status-badge ${isAdmin ? 'admin' : 'user'}">
            ${isAdmin ? 'Администратор' : 'Зритель'}
          </span>
        </div>
        <div class="admin-movie-actions" style="padding-top: 8px;">
          ${isSelf
            ? '<span style="font-size: 11px; color: var(--text-secondary); font-weight: 600;">Текущий аккаунт (вы)</span>'
            : `<button type="button" class="admin-act-btn ${isAdmin ? 'danger' : 'accent'}" onclick="toggleUserAdminRole('${escapeHtml(u.username)}')">
                 <span>${isAdmin ? 'Снять права админа' : 'Назначить админом'}</span>
               </button>
               <button type="button" class="admin-act-btn danger" style="flex: 0 0 auto;" onclick="deleteAdminUser('${escapeHtml(u.username)}')" title="Удалить аккаунт">
                 <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>
                 <span>Удалить</span>
               </button>`
          }
        </div>
      </div>
    `;
  }).join('');
}

function deleteAdminUser(targetUsername) {
  if (!isCurrentUserAdmin()) {
    showToast('Доступ разрешён только администратору');
    return;
  }

  const currentUsername = (state.user && state.user.username || '').toLowerCase();
  const targetLower = String(targetUsername || '').toLowerCase();
  if (targetLower === currentUsername) {
    showToast('Нельзя удалить текущий аккаунт');
    return;
  }

  const users = getUsersDatabase();
  const filtered = users.filter(u => (u.username || '').toLowerCase() !== targetLower);
  if (filtered.length === users.length) return;

  saveUsersDatabase(filtered);
  renderAdminUsersList();
  showToast(`Аккаунт @${targetUsername} удалён`);
}

function toggleUserAdminRole(targetUsername) {
  if (!isCurrentUserAdmin()) {
    showToast('Доступ разрешён только администратору');
    return;
  }

  const currentUsername = (state.user && state.user.username || '').toLowerCase();
  if ((targetUsername || '').toLowerCase() === currentUsername) {
    showToast('Нельзя снять права администратора со своего аккаунта');
    return;
  }

  const users = getUsersDatabase();
  const user = users.find(u => (u.username || '').toLowerCase() === (targetUsername || '').toLowerCase());
  if (!user) return;

  if (user.role === 'admin') {
    user.role = 'user';
    user.permissions = ['book_tickets'];
    showToast(`Права администратора сняты с аккаунта @${user.username}`);
  } else {
    user.role = 'admin';
    user.permissions = ['admin_panel', 'manage_movies', 'manage_sessions', 'manage_users'];
    showToast(`Аккаунту @${user.username} выданы права администратора`);
  }

  saveUsersDatabase(users);
  renderAdminUsersList();
}

// ==================== HALL SCHEDULE & CONFLICT PREVENTION ENGINE ====================
const HALL_TURNOVER_MINUTES = 20; // Cleaning + trailers buffer between screenings

function normalizeHallName(rawHall) {
  const cleaned = String(rawHall || 'Зал 1').split('(')[0].trim();
  if (/vip/i.test(cleaned)) return 'VIP Зал';
  const numMatch = cleaned.match(/зал\s*(\d+)/i);
  if (numMatch) return `Зал ${numMatch[1]}`;
  return cleaned || 'Зал 1';
}

function parseDurationMinutes(durStr) {
  const s = String(durStr || '').toLowerCase();
  let total = 0;
  const hMatch = s.match(/(\d+)\s*ч/);
  const mMatch = s.match(/(\d+)\s*мин/);
  if (hMatch) total += parseInt(hMatch[1], 10) * 60;
  if (mMatch) total += parseInt(mMatch[1], 10);
  if (total === 0) {
    const plainNum = parseInt(s.replace(/\D/g, ''), 10);
    if (!isNaN(plainNum) && plainNum >= 30 && plainNum <= 400) total = plainNum;
  }
  return total > 0 ? total : 120;
}

// Cinema business day runs from 06:00 (360) to 05:59 next morning (1799)
function parseTimeToCinemaMinutes(timeStr) {
  const match = String(timeStr || '').trim().match(/^(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const h = parseInt(match[1], 10);
  const m = parseInt(match[2], 10);
  if (h < 0 || h > 23 || m < 0 || m > 59) return null;
  const base = h * 60 + m;
  return h < 6 ? base + 1440 : base;
}

function formatCinemaMinutes(totalMin) {
  const wrapped = ((totalMin % 1440) + 1440) % 1440;
  const h = Math.floor(wrapped / 60);
  const m = wrapped % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

function getHallBusyIntervals(cinema, hall, dateIsoOrRu, excludeMovieId = '') {
  const targetCinema = String(cinema || '').trim().toLowerCase();
  const targetHall = normalizeHallName(hall).toLowerCase();
  const isIsoTarget = Boolean(parseIsoToLocalDate(dateIsoOrRu));
  const targetDateLower = String(dateIsoOrRu || '').trim().toLowerCase();

  const intervals = [];
  Object.values(MOVIES_DATA).forEach(m => {
    if (excludeMovieId && m.id === excludeMovieId) return;
    const mCinema = String(m.cinema || '').trim().toLowerCase();
    const mHall = normalizeHallName(m.hall).toLowerCase();
    if (mCinema !== targetCinema || mHall !== targetHall) return;

    const mIso = getMovieIsoDate(m);
    const mDateRu = String((m.date || '').split('·')[0] || '').trim().toLowerCase();
    const dateMatches = isIsoTarget
      ? (mIso === dateIsoOrRu)
      : (mDateRu === targetDateLower);
    if (!dateMatches) return;

    const durMin = parseDurationMinutes(m.duration);
    const slotMin = durMin + HALL_TURNOVER_MINUTES;

    (m.sessions || []).forEach(sess => {
      const start = parseTimeToCinemaMinutes(sess);
      if (start === null) return;
      intervals.push({
        movieId: m.id,
        movieTitle: m.title,
        start,
        endMovie: start + durMin,
        end: start + slotMin,
        startLabel: formatCinemaMinutes(start),
        endLabel: formatCinemaMinutes(start + slotMin)
      });
    });
  });

  intervals.sort((a, b) => a.start - b.start);
  return intervals;
}

function intervalsOverlap(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && bStart < aEnd;
}

function validateProposedSessions(cinema, hall, datePart, durationStr, sessionsArr, excludeMovieId = '') {
  const durMin = parseDurationMinutes(durationStr);
  const slotMin = durMin + HALL_TURNOVER_MINUTES;
  const busyIntervals = getHallBusyIntervals(cinema, hall, datePart, excludeMovieId);
  const conflicts = [];
  const parsedIntervals = [];

  sessionsArr.forEach(raw => {
    const start = parseTimeToCinemaMinutes(raw);
    if (start === null) {
      conflicts.push(`Неверный формат времени «${raw}» — используйте ЧЧ:ММ (например, 18:30)`);
      return;
    }
    const end = start + slotMin;
    const label = `${formatCinemaMinutes(start)}–${formatCinemaMinutes(end)}`;

    // Check against other movies in the same cinema + hall + date
    busyIntervals.forEach(b => {
      if (intervalsOverlap(start, end, b.start, b.end)) {
        conflicts.push(`Сеанс ${formatCinemaMinutes(start)} (${label}) пересекается с «${b.movieTitle}» (${b.startLabel}–${b.endLabel})`);
      }
    });

    // Check against other sessions of this same movie
    parsedIntervals.forEach(p => {
      if (intervalsOverlap(start, end, p.start, p.end)) {
        conflicts.push(`Сеанс ${formatCinemaMinutes(start)} накладывается на свой же сеанс ${p.startLabel} (нужно минимум ${slotMin} мин между началами)`);
      }
    });

    parsedIntervals.push({
      start,
      end,
      startLabel: formatCinemaMinutes(start),
      endLabel: formatCinemaMinutes(end)
    });
  });

  return {
    valid: conflicts.length === 0 && parsedIntervals.length > 0,
    conflicts,
    durMin,
    slotMin,
    busyIntervals,
    parsedIntervals
  };
}

function computeFreeSuggestedSlots(busyIntervals, proposedIntervals, slotMin) {
  const allOccupied = [...busyIntervals, ...proposedIntervals];
  const suggestions = [];
  // Scan 10:00 (600) to 02:30 next day (1590) in 30-minute steps
  for (let t = 600; t <= 1590; t += 30) {
    const tEnd = t + slotMin;
    const clashesExisting = allOccupied.some(b => intervalsOverlap(t, tEnd, b.start, b.end));
    if (clashesExisting) continue;

    // Avoid crowding suggestions right next to each other; keep at least 90 min spacing between suggestions
    const tooCloseToPrev = suggestions.some(s => Math.abs(t - s) < Math.max(90, Math.min(slotMin, 150)));
    if (tooCloseToPrev) continue;

    suggestions.push(t);
    if (suggestions.length >= 6) break;
  }
  return suggestions.map(formatCinemaMinutes);
}

function renderAdminSelectedSessionsChips() {
  const bar = document.getElementById('adminSelectedSessionsChips');
  const clearBtn = document.getElementById('adminClearSessionsBtn');
  const hiddenInput = document.getElementById('adminMovieSessions');

  const list = state.adminSelectedSessions || [];
  if (hiddenInput) hiddenInput.value = list.join(', ');
  if (clearBtn) clearBtn.style.display = list.length > 0 ? 'inline-block' : 'none';
  if (!bar) return;

  if (list.length === 0) {
    bar.innerHTML = `<span class="selected-sessions-empty">Выберите свободное время в сетке ниже</span>`;
    return;
  }

  bar.innerHTML = list.map(timeStr => `
    <button type="button" class="selected-session-chip" onclick="toggleScheduleSlot('${escapeHtml(timeStr)}')" title="Нажмите, чтобы убрать сеанс">
      <span>${escapeHtml(timeStr)}</span>
      <span aria-hidden="true">✕</span>
    </button>
  `).join('');
}

function onAdminScheduleParamChange() {
  const editId = document.getElementById('adminEditMovieId')?.value.trim() || '';
  const cinema = document.getElementById('adminMovieCinema')?.value || 'Руськино';
  const hall = document.getElementById('adminMovieHall')?.value || 'Зал 1';
  const dateInput = document.getElementById('adminMovieDate');
  const dateErr = document.getElementById('adminDateErrorMsg');
  const dateIso = dateInput ? dateInput.value.trim() : getMinAllowedMovieIsoDate();
  const durationStr = document.getElementById('adminMovieDuration')?.value.trim() || '2 ч 00 мин';

  const isFutureDate = isStrictlyFutureIsoDate(dateIso);
  if (dateInput) dateInput.classList.toggle('form-input-error', !isFutureDate);
  if (dateErr) {
    dateErr.textContent = `Дата показа должна быть будущим днём (не раньше ${formatIsoDateRu(getMinAllowedMovieIsoDate())})`;
    dateErr.classList.toggle('visible', !isFutureDate);
  }

  const durMin = parseDurationMinutes(durationStr);
  const slotMin = durMin + HALL_TURNOVER_MINUTES;
  const busyIntervals = getHallBusyIntervals(cinema, hall, dateIso, editId);

  // Automatically drop any previously clicked slot that no longer fits after hall/date/duration change
  const kept = [];
  const keptIntervals = [];
  let removedCount = 0;

  (state.adminSelectedSessions || []).forEach(s => {
    const start = parseTimeToCinemaMinutes(s);
    if (start === null) {
      removedCount++;
      return;
    }
    const end = start + slotMin;
    const clashesOther = busyIntervals.some(b => intervalsOverlap(start, end, b.start, b.end));
    const clashesSelf = keptIntervals.some(p => intervalsOverlap(start, end, p.start, p.end));
    if (clashesOther || clashesSelf) {
      removedCount++;
      return;
    }
    kept.push(formatCinemaMinutes(start));
    keptIntervals.push({ start, end });
  });

  if (removedCount > 0) {
    state.adminSelectedSessions = kept;
    showToast('Часть выбранных слотов снята из-за занятости зала — выберите свободное время');
  }

  updateAdminScheduleHelper();
}

function toggleScheduleSlot(timeStr) {
  const targetMin = parseTimeToCinemaMinutes(timeStr);
  if (targetMin === null) return;

  const current = (state.adminSelectedSessions || []).slice();
  const existingIdx = current.findIndex(s => parseTimeToCinemaMinutes(s) === targetMin);

  if (existingIdx !== -1) {
    current.splice(existingIdx, 1);
  } else {
    const editId = document.getElementById('adminEditMovieId')?.value.trim() || '';
    const cinema = document.getElementById('adminMovieCinema')?.value || 'Руськино';
    const hall = document.getElementById('adminMovieHall')?.value || 'Зал 1';
    const dateIso = document.getElementById('adminMovieDate')?.value.trim() || getMinAllowedMovieIsoDate();
    const durationStr = document.getElementById('adminMovieDuration')?.value.trim() || '2 ч 00 мин';

    const testCheck = validateProposedSessions(cinema, hall, dateIso, durationStr, [...current, timeStr], editId);
    if (!testCheck.valid) {
      showToast('Это время занято или пересекается с другим сеансом');
      return;
    }
    current.push(formatCinemaMinutes(targetMin));
  }

  current.sort((a, b) => {
    const pa = parseTimeToCinemaMinutes(a);
    const pb = parseTimeToCinemaMinutes(b);
    return (pa ?? 9999) - (pb ?? 9999);
  });

  state.adminSelectedSessions = current;
  updateAdminScheduleHelper();
}

function clearAdminSessions() {
  state.adminSelectedSessions = [];
  updateAdminScheduleHelper();
}

function updateAdminScheduleHelper() {
  renderAdminSelectedSessionsChips();

  const box = document.getElementById('adminScheduleHelperBox');
  const saveBtn = document.getElementById('adminMovieSaveBtn');
  if (!box) return;

  const editId = document.getElementById('adminEditMovieId')?.value.trim() || '';
  const cinema = document.getElementById('adminMovieCinema')?.value || 'Руськино';
  const hall = document.getElementById('adminMovieHall')?.value || 'Зал 1';
  const dateIso = document.getElementById('adminMovieDate')?.value.trim() || '';
  const dateValid = isStrictlyFutureIsoDate(dateIso);
  const dateLabel = dateValid ? formatIsoDateRu(dateIso) : 'Неверная дата';
  const durationStr = document.getElementById('adminMovieDuration')?.value.trim() || '2 ч 00 мин';
  const sessionsArr = (state.adminSelectedSessions || []).slice();

  const check = validateProposedSessions(cinema, hall, dateIso, durationStr, sessionsArr, editId);

  // Disable Save button unless date is strictly future (> today) AND at least one valid free slot is picked
  if (saveBtn) {
    saveBtn.disabled = !(dateValid && check.valid);
  }

  const busyHtml = check.busyIntervals.length === 0
    ? `<div class="schedule-free-empty">На дату «${escapeHtml(dateLabel)}» зал полностью свободен</div>`
    : `<div class="schedule-busy-list">
         ${check.busyIntervals.map(b => `
           <div class="schedule-busy-item">
             <span class="schedule-busy-time">${b.startLabel} – ${b.endLabel}</span>
             <span class="schedule-busy-movie">${escapeHtml(b.movieTitle)}</span>
           </div>
         `).join('')}
       </div>`;

  // Build interactive 30-min slot grid from 10:00 (600) to 02:30 next day (1590)
  const selectedStarts = new Set(check.parsedIntervals.map(p => p.start));
  const slotButtons = [];
  for (let t = 600; t <= 1590; t += 30) {
    const label = formatCinemaMinutes(t);
    const tEnd = t + check.slotMin;
    const isSelected = selectedStarts.has(t);

    const busyMatch = check.busyIntervals.find(b => intervalsOverlap(t, tEnd, b.start, b.end));
    const selfMatch = !isSelected && check.parsedIntervals.find(p => intervalsOverlap(t, tEnd, p.start, p.end));

    if (!dateValid) {
      slotButtons.push(
        `<button type="button" class="schedule-time-slot busy" disabled title="Сначала выберите будущую дату">${label}</button>`
      );
    } else if (isSelected && !busyMatch) {
      slotButtons.push(
        `<button type="button" class="schedule-time-slot selected" onclick="toggleScheduleSlot('${label}')" title="Выбрано (${label}–${formatCinemaMinutes(tEnd)}). Нажмите, чтобы убрать">${label}</button>`
      );
    } else if (busyMatch) {
      slotButtons.push(
        `<button type="button" class="schedule-time-slot busy" disabled title="Занято: ${escapeHtml(busyMatch.movieTitle)} (${busyMatch.startLabel}–${busyMatch.endLabel})">${label}</button>`
      );
    } else if (selfMatch) {
      slotButtons.push(
        `<button type="button" class="schedule-time-slot busy" disabled title="Пересекается с выбранным сеансом ${selfMatch.startLabel}–${selfMatch.endLabel}">${label}</button>`
      );
    } else {
      slotButtons.push(
        `<button type="button" class="schedule-time-slot" onclick="toggleScheduleSlot('${label}')" title="Свободно: поставить на ${label} (${label}–${formatCinemaMinutes(tEnd)})">${label}</button>`
      );
    }
  }

  let statusHtml = '';
  if (!dateValid) {
    statusHtml = `<div class="schedule-status-banner conflict">Дата показа может быть только будущим днём (не раньше ${escapeHtml(formatIsoDateRu(getMinAllowedMovieIsoDate()))})</div>`;
  } else if (sessionsArr.length === 0) {
    statusHtml = `<div class="schedule-status-banner info">Нажмите на один или несколько свободных слотов в сетке выше</div>`;
  } else if (check.conflicts.length > 0) {
    statusHtml = `
      <div class="schedule-status-banner conflict">
        Обнаружены пересечения (${check.conflicts.length}):
        <ul class="schedule-conflict-list">
          ${check.conflicts.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
        </ul>
      </div>
    `;
  } else {
    statusHtml = `<div class="schedule-status-banner ok">Выбрано сеансов: ${sessionsArr.length} · Конфликтов нет</div>`;
  }

  box.innerHTML = `
    <div class="schedule-box-header">
      <span class="schedule-box-title">${escapeHtml(cinema)} · ${escapeHtml(normalizeHallName(hall))} · ${escapeHtml(dateLabel)}</span>
      <span class="schedule-box-duration">Слот: ${check.durMin} + ${HALL_TURNOVER_MINUTES} мин</span>
    </div>
    <div>
      <div class="schedule-sub-label">Занятые интервалы других фильмов в этом зале:</div>
      ${busyHtml}
    </div>
    <div>
      <div class="schedule-picker-legend">
        <span class="schedule-sub-label" style="margin-bottom: 0;">Нажмите на свободное время для выбора:</span>
        <span class="schedule-legend-dots">
          <span><i class="schedule-dot free"></i>Свободно</span>
          <span><i class="schedule-dot picked"></i>Выбрано</span>
          <span><i class="schedule-dot busy"></i>Занято</span>
        </span>
      </div>
      <div class="schedule-picker-grid">${slotButtons.join('')}</div>
    </div>
    ${statusHtml}
  `;
}

// Open Add / Edit Movie Modal
function openAdminMovieModal(movieId = null) {
  if (!isCurrentUserAdmin()) {
    showToast('Доступ разрешён только администратору');
    return;
  }

  const errEl = document.getElementById('adminMovieFormError');
  if (errEl) errEl.classList.remove('visible');

  const dateErr = document.getElementById('adminDateErrorMsg');
  if (dateErr) dateErr.classList.remove('visible');

  const dateInput = document.getElementById('adminMovieDate');
  const minIso = getMinAllowedMovieIsoDate();
  if (dateInput) {
    dateInput.min = minIso;
    dateInput.classList.remove('form-input-error');
  }

  const fileInput = document.getElementById('adminPosterFileInput');
  if (fileInput) fileInput.value = '';
  state.adminTempPosterDataUrl = '';

  const isEdit = Boolean(movieId && MOVIES_DATA[movieId]);
  document.getElementById('adminMovieModalTitle').textContent = isEdit ? 'Редактировать фильм' : 'Добавить фильм';
  document.getElementById('adminMovieSaveBtn').textContent = isEdit ? 'Сохранить изменения' : 'Добавить в прокат';
  document.getElementById('adminEditMovieId').value = isEdit ? movieId : '';

  if (isEdit) {
    const m = MOVIES_DATA[movieId];
    document.getElementById('adminMovieTitle').value = m.title || '';
    document.getElementById('adminMovieCategory').value = m.category || 'action';
    document.getElementById('adminMovieAge').value = m.age || '16+';
    document.getElementById('adminMovieGenre').value = m.genre || '';
    document.getElementById('adminMovieRating').value = m.rating || '8.0';
    document.getElementById('adminMovieDuration').value = m.duration || '2 ч 00 мин';
    document.getElementById('adminMovieCinema').value = m.cinema || 'Руськино';
    document.getElementById('adminMovieHall').value = normalizeHallName(m.hall || 'Зал 1');
    document.getElementById('adminMovieFormat').value = m.format || '2D';
    const movieIso = getMovieIsoDate(m);
    if (dateInput) dateInput.value = isStrictlyFutureIsoDate(movieIso) ? movieIso : minIso;
    state.adminSelectedSessions = (m.sessions || []).slice();
    document.getElementById('adminMoviePrice').value = m.price || 1200;
    document.getElementById('adminMovieVipPrice').value = m.vipPrice || 1600;
    document.getElementById('adminMovieNightOnly').checked = Boolean(m.isNightOnly);
    document.getElementById('adminMoviePosterUrl').value = m.thumb && !m.thumb.startsWith('data:') ? m.thumb : '';
    if (m.thumb && m.thumb.startsWith('data:')) {
      state.adminTempPosterDataUrl = m.thumb;
    }
    updateAdminPosterPreview(m.thumb || '');
    document.getElementById('adminMovieTrailerUrl').value = m.trailerWatchUrl && !m.trailerWatchUrl.includes('/search/') ? m.trailerWatchUrl : '';
    document.getElementById('adminMovieDirector').value = m.director || '';
    document.getElementById('adminMovieCast').value = m.cast || '';
    document.getElementById('adminMovieDesc').value = m.description || '';
  } else {
    document.getElementById('adminMovieTitle').value = '';
    document.getElementById('adminMovieCategory').value = 'action';
    document.getElementById('adminMovieAge').value = '16+';
    document.getElementById('adminMovieGenre').value = '';
    document.getElementById('adminMovieRating').value = '8.0';
    document.getElementById('adminMovieDuration').value = '2 ч 00 мин';
    document.getElementById('adminMovieCinema').value = 'Руськино';
    document.getElementById('adminMovieHall').value = 'Зал 1';
    document.getElementById('adminMovieFormat').value = '2D Dolby Atmos';
    const defaultNewIso = isStrictlyFutureIsoDate(state.adminScheduleDateIso) ? state.adminScheduleDateIso : minIso;
    if (dateInput) dateInput.value = defaultNewIso;
    state.adminSelectedSessions = [];
    document.getElementById('adminMoviePrice').value = 1200;
    document.getElementById('adminMovieVipPrice').value = 1600;
    document.getElementById('adminMovieNightOnly').checked = false;
    document.getElementById('adminMoviePosterUrl').value = '';
    updateAdminPosterPreview('');
    document.getElementById('adminMovieTrailerUrl').value = '';
    document.getElementById('adminMovieDirector').value = '';
    document.getElementById('adminMovieCast').value = '';
    document.getElementById('adminMovieDesc').value = '';
  }

  updateAdminScheduleHelper();

  const modal = document.getElementById('adminMovieModal');
  if (modal) modal.classList.add('open');
}

function onAdminCategoryChange(category) {
  const nightCheck = document.getElementById('adminMovieNightOnly');
  if (nightCheck) {
    nightCheck.checked = (category === 'horror');
  }
}

function onAdminAgeChange(age) {
  // 18+ controls passport verification only; showtimes remain independent
}

function updateAdminPosterPreview(src) {
  const box = document.getElementById('adminPosterPreviewBox');
  if (!box) return;
  const cleanSrc = (src || '').trim();
  if (!cleanSrc) {
    box.innerHTML = '<span>Нет фото</span>';
    return;
  }
  box.innerHTML = `<img src="${escapeHtml(cleanSrc)}" alt="Превью постера" onerror="this.parentElement.innerHTML='<span>Ошибка URL</span>'">`;
}

// Compress uploaded poster to fit cleanly in localStorage
function onAdminPosterFileSelect(input) {
  const file = input.files && input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(ev) {
    const img = new Image();
    img.onload = function() {
      const maxWidth = 420;
      const scale = img.width > maxWidth ? (maxWidth / img.width) : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const compressed = canvas.toDataURL('image/jpeg', 0.82);
      state.adminTempPosterDataUrl = compressed;
      const urlInput = document.getElementById('adminMoviePosterUrl');
      if (urlInput) urlInput.value = '';
      updateAdminPosterPreview(compressed);
      showToast('Постер загружен и подготовлен');
    };
    img.onerror = function() {
      showToast('Не удалось прочитать изображение');
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function parseRutubeId(raw) {
  if (!raw) return '';
  const trimmed = raw.trim();
  const match = trimmed.match(/([a-f0-9]{32})/i);
  return match ? match[1].toLowerCase() : '';
}

function saveAdminMovie() {
  if (!isCurrentUserAdmin()) {
    showToast('Доступ разрешён только администратору');
    return;
  }

  const errEl = document.getElementById('adminMovieFormError');
  const showFormErr = (msg) => {
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('visible');
    }
    showToast(msg);
  };

  const editId = document.getElementById('adminEditMovieId').value.trim();
  const title = document.getElementById('adminMovieTitle').value.trim();
  if (!title) {
    showFormErr('Укажите название фильма');
    document.getElementById('adminMovieTitle').focus();
    return;
  }

  const category = document.getElementById('adminMovieCategory').value;
  const age = document.getElementById('adminMovieAge').value;
  const genre = document.getElementById('adminMovieGenre').value.trim() || 'Кино';
  const ratingRaw = document.getElementById('adminMovieRating').value.trim().replace(',', '.');
  const ratingNum = parseFloat(ratingRaw);
  const rating = (!isNaN(ratingNum) && ratingNum >= 0 && ratingNum <= 10) ? ratingNum.toFixed(1) : '8.0';
  const duration = document.getElementById('adminMovieDuration').value.trim() || '2 ч 00 мин';
  const cinema = document.getElementById('adminMovieCinema').value;
  const hall = document.getElementById('adminMovieHall').value.trim() || 'Зал 1';
  const format = document.getElementById('adminMovieFormat').value;
  const dateIso = document.getElementById('adminMovieDate').value.trim();

  // Strictly require a future date (> today)
  if (!isStrictlyFutureIsoDate(dateIso)) {
    const dateErr = document.getElementById('adminDateErrorMsg');
    if (dateErr) dateErr.classList.add('visible');
    showFormErr(`Дата показа может быть только будущим днём (начиная с ${formatIsoDateRu(getMinAllowedMovieIsoDate())})`);
    return;
  }
  const datePart = formatIsoDateRu(dateIso);

  const sessions = (state.adminSelectedSessions || []).slice();
  if (sessions.length === 0) {
    showFormErr('Выберите хотя бы одно свободное время сеанса в сетке');
    return;
  }

  // Strictly block hall/time overlaps with existing movies or self-overlapping sessions
  const scheduleCheck = validateProposedSessions(cinema, hall, dateIso, duration, sessions, editId);
  updateAdminScheduleHelper();
  if (!scheduleCheck.valid) {
    showFormErr(scheduleCheck.conflicts[0] || 'В этом зале на выбранное время уже стоит другой сеанс');
    return;
  }

  // Sort normalized sessions chronologically within the cinema day
  const normalizedSessions = scheduleCheck.parsedIntervals
    .slice()
    .sort((a, b) => a.start - b.start)
    .map(p => p.startLabel);

  const price = Math.max(1, parseInt(document.getElementById('adminMoviePrice').value, 10) || 1000);
  const vipPrice = Math.max(price, parseInt(document.getElementById('adminMovieVipPrice').value, 10) || (price + 400));
  const isNightOnly = Boolean(document.getElementById('adminMovieNightOnly').checked);
  const passportWarning = (age === '18+');

  const posterUrlInput = document.getElementById('adminMoviePosterUrl').value.trim();
  const existingMovie = editId ? MOVIES_DATA[editId] : null;
  const finalThumb = posterUrlInput || state.adminTempPosterDataUrl || (existingMovie && existingMovie.thumb) || 'assets/poster-spiderman.png';
  const finalPoster = posterUrlInput || state.adminTempPosterDataUrl || (existingMovie && existingMovie.poster) || finalThumb;

  const trailerRaw = document.getElementById('adminMovieTrailerUrl').value.trim();
  const rutubeId = parseRutubeId(trailerRaw);
  let trailerEmbedUrl = '';
  let trailerWatchUrl = `https://rutube.ru/search/?query=${encodeURIComponent(title + ' трейлер')}`;

  if (rutubeId) {
    trailerEmbedUrl = `https://rutube.ru/play/embed/${rutubeId}/`;
    trailerWatchUrl = `https://rutube.ru/video/${rutubeId}/`;
  } else if (existingMovie && !trailerRaw && existingMovie.trailerEmbedUrl) {
    trailerEmbedUrl = existingMovie.trailerEmbedUrl;
    trailerWatchUrl = existingMovie.trailerWatchUrl;
  }

  const director = document.getElementById('adminMovieDirector').value.trim() || 'Не указан';
  const cast = document.getElementById('adminMovieCast').value.trim() || 'Уточняется';
  const description = document.getElementById('adminMovieDesc').value.trim() ||
    (passportWarning
      ? `Показ фильма «${title}» категории 18+. Вход в кинозал строго при предъявлении оригинала паспорта РФ.`
      : `Показ фильма «${title}» в кинотеатре ${cinema} (${format}).`);

  const movieId = editId || ('movie_' + Date.now());
  const existingStills = (existingMovie && existingMovie.stills && existingMovie.stills.length > 0 && !posterUrlInput && !state.adminTempPosterDataUrl)
    ? existingMovie.stills
    : [finalPoster];

  MOVIES_DATA[movieId] = {
    id: movieId,
    title,
    isoDate: dateIso,
    date: `${datePart} · ${normalizedSessions[0]}`,
    sessions: normalizedSessions,
    isNightOnly,
    passportWarning,
    cinema,
    city: state.selectedCity || 'Владимир',
    hall: normalizeHallName(hall),
    format,
    price,
    vipPrice,
    rating,
    age,
    duration,
    genre,
    director,
    cast,
    description,
    poster: finalPoster,
    thumb: finalThumb,
    category,
    trailerEmbedUrl,
    trailerWatchUrl,
    stills: existingStills
  };

  if (!saveMoviesCatalog(MOVIES_DATA)) {
    if (!editId) delete MOVIES_DATA[movieId];
    return;
  }

  if (errEl) errEl.classList.remove('visible');
  state.adminScheduleDateIso = dateIso;
  closeModal('adminMovieModal');
  renderAllMovieCatalogViews();
  showToast(editId ? `Фильм «${title}» обновлён` : `Фильм «${title}» добавлен в прокат`);
}

function setFeaturedMovieFromAdmin(movieId) {
  if (!isCurrentUserAdmin() || !MOVIES_DATA[movieId]) return;
  setFeaturedMovieId(movieId);
  renderAllMovieCatalogViews();
  showToast(`«${MOVIES_DATA[movieId].title}» установлен главным фильмом на витрине`);
}

function openAdminDeleteModal(movieId) {
  if (!isCurrentUserAdmin() || !MOVIES_DATA[movieId]) return;
  state.adminPendingDeleteMovieId = movieId;
  const titleEl = document.getElementById('adminDeleteMovieTitle');
  if (titleEl) titleEl.textContent = `«${MOVIES_DATA[movieId].title}»`;
  const modal = document.getElementById('adminDeleteMovieModal');
  if (modal) modal.classList.add('open');
}

function confirmDeleteAdminMovie() {
  if (!isCurrentUserAdmin()) return;
  const movieId = state.adminPendingDeleteMovieId;
  if (!movieId || !MOVIES_DATA[movieId]) {
    closeModal('adminDeleteMovieModal');
    return;
  }

  const deletedTitle = MOVIES_DATA[movieId].title;
  delete MOVIES_DATA[movieId];

  if (getFeaturedMovieId() === movieId) {
    const remaining = Object.keys(MOVIES_DATA);
    setFeaturedMovieId(remaining[0] || '');
  }
  if (state.currentMovieId === movieId) {
    const fallback = getFallbackMovie();
    if (fallback) state.currentMovieId = fallback.id;
  }

  saveMoviesCatalog(MOVIES_DATA);
  state.adminPendingDeleteMovieId = null;
  closeModal('adminDeleteMovieModal');
  renderAllMovieCatalogViews();
  showToast(`Фильм «${deletedTitle}» удалён из проката`);
}

function resetMoviesCatalog() {
  if (!isCurrentUserAdmin()) return;
  MOVIES_DATA = cloneDefaultMovies();
  setFeaturedMovieId('spiderman');
  saveMoviesCatalog(MOVIES_DATA);
  renderAllMovieCatalogViews();
  showToast('Репертуар восстановлен к исходному списку');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  // Sync initial user and DB
  getUsersDatabase();
  const initialUser = getInitialCurrentUser();
  state.user = initialUser;
  updateUserProfileUI();

  // Render dynamic movies catalog (Hero, Home, Afisha, Search, Admin)
  if (!MOVIES_DATA[state.currentMovieId]) {
    const fb = getFallbackMovie();
    if (fb) state.currentMovieId = fb.id;
  }
  renderHomeDatePills();
  renderAllMovieCatalogViews();

  renderHallGrid();
  updateBookingSummary();
  renderTickets();
  enableDragScroll('.draggable-scroll');
  renderPaymentSavedCards();
});
