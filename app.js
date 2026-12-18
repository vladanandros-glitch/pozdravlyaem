// ===== Встроенные SVG-обложки (работают офлайн) =====
const svgUrl = (svg) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);

const IMG = {
  wedding: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FFF5F0"/><stop offset="100%" stop-color="#FDE2D8"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><circle cx="650" cy="120" r="130" fill="#F9D5C8" opacity="0.55"/><circle cx="130" cy="500" r="150" fill="#F6C6B6" opacity="0.45"/><circle cx="355" cy="280" r="75" fill="none" stroke="#C89B7B" stroke-width="14"/><circle cx="445" cy="280" r="75" fill="none" stroke="#C89B7B" stroke-width="14"/><path d="M400 190 L410 220 L440 225 L415 245 L422 275 L400 260 L378 275 L385 245 L360 225 L390 220 Z" fill="#D4A373"/><text x="400" y="520" font-family="Georgia" font-size="42" fill="#7A5A45" text-anchor="middle">Свадьба</text></svg>`),
  birthday: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FEF3C7"/><stop offset="100%" stop-color="#FBCFE8"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/><circle cx="160" cy="150" r="42" fill="#F472B6"/><circle cx="650" cy="170" r="48" fill="#60A5FA"/><rect x="295" y="345" width="210" height="95" rx="16" fill="#FFF7ED" stroke="#F59E0B" stroke-width="6"/><rect x="275" y="420" width="250" height="40" rx="14" fill="#F472B6"/><rect x="360" y="290" width="12" height="55" rx="5" fill="#60A5FA"/><rect x="394" y="280" width="12" height="65" rx="5" fill="#FB7185"/><rect x="428" y="290" width="12" height="55" rx="5" fill="#34D399"/><text x="400" y="530" font-family="Arial" font-size="38" font-weight="700" fill="#9D174D" text-anchor="middle">С Днём рождения!</text></svg>`),
  anniversary: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#1E293B"/><circle cx="400" cy="270" r="150" fill="none" stroke="#D4AF37" stroke-width="6"/><path d="M400 160 L420 225 L490 225 L435 265 L455 330 L400 295 L345 330 L365 265 L310 225 L380 225 Z" fill="#D4AF37"/><text x="400" y="520" font-family="Georgia" font-size="42" fill="#FDE68A" text-anchor="middle">Юбилей</text></svg>`),
  newyear: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#1E3A8A"/><path d="M0 500 Q400 440 800 480 L800 600 L0 600 Z" fill="#DBEAFE"/><polygon points="400,140 465,275 335,275" fill="#16A34A"/><polygon points="400,210 495,365 305,365" fill="#15803D"/><polygon points="400,285 525,465 275,465" fill="#166534"/><rect x="384" y="465" width="32" height="40" rx="6" fill="#92400E"/><polygon points="400,115 410,145 440,145 415,162 422,190 400,172 378,190 385,162 360,145 390,145" fill="#FACC15"/><text x="400" y="550" font-family="Arial" font-size="38" font-weight="700" fill="#FFFFFF" text-anchor="middle">С Новым годом!</text></svg>`),
  graduation: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#DBEAFE"/><polygon points="400,170 540,230 400,290 260,230" fill="#1E3A8A"/><polygon points="330,260 330,330 400,370 470,330 470,260 400,300" fill="#2563EB"/><path d="M540 230 L540 320" stroke="#F59E0B" stroke-width="8"/><circle cx="540" cy="330" r="14" fill="#F59E0B"/><text x="400" y="500" font-family="Georgia" font-size="42" fill="#1E3A8A" text-anchor="middle">Выпускной</text></svg>`),
  baby: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#FDF2F8"/><circle cx="180" cy="160" r="65" fill="#FFFFFF"/><circle cx="620" cy="440" r="75" fill="#FFFFFF"/><path d="M400 210 C370 170 310 180 310 240 C310 310 400 360 400 360 C400 360 490 310 490 240 C490 180 430 170 400 210 Z" fill="#F9A8D4"/><text x="400" y="500" font-family="Arial" font-size="36" font-weight="700" fill="#9D174D" text-anchor="middle">Рождение малыша</text></svg>`),
  valentine: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#FFE4E6"/><path d="M400 420 C400 420 250 330 250 225 C250 170 300 145 340 155 C370 162 390 185 400 205 C410 185 430 162 460 155 C500 145 550 170 550 225 C550 330 400 420 400 420 Z" fill="#E11D48"/><text x="400" y="520" font-family="Georgia" font-size="42" fill="#881337" text-anchor="middle">14 февраля</text></svg>`),
  retro: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#F5F0E6"/><rect x="90" y="90" width="620" height="420" rx="20" fill="none" stroke="#B45309" stroke-width="6"/><circle cx="400" cy="280" r="120" fill="#3F3A34"/><circle cx="400" cy="280" r="40" fill="#B45309"/><circle cx="400" cy="280" r="14" fill="#F5F0E6"/><text x="400" y="480" font-family="Georgia" font-size="40" fill="#3F3A34" text-anchor="middle">Ретро</text></svg>`),
  friends: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#FEF9C3"/><circle cx="280" cy="280" r="70" fill="#A855F7"/><circle cx="400" cy="250" r="80" fill="#F59E0B"/><circle cx="520" cy="280" r="70" fill="#EC4899"/><text x="400" y="500" font-family="Arial" font-size="38" font-weight="700" fill="#6B21A8" text-anchor="middle">Вечеринка</text></svg>`),
  housewarming: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#DCFCE7"/><polygon points="400,170 560,310 240,310" fill="#16A34A"/><rect x="290" y="310" width="220" height="150" rx="8" fill="#22C55E"/><rect x="375" y="370" width="50" height="90" rx="6" fill="#14532D"/><text x="400" y="530" font-family="Arial" font-size="38" font-weight="700" fill="#14532D" text-anchor="middle">Новоселье</text></svg>`),
  school: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#DBEAFE"/><rect x="250" y="200" width="300" height="200" rx="12" fill="#FFFFFF" stroke="#2563EB" stroke-width="8"/><line x1="400" y1="200" x2="400" y2="400" stroke="#2563EB" stroke-width="8"/><line x1="250" y1="300" x2="550" y2="300" stroke="#2563EB" stroke-width="8"/><text x="400" y="500" font-family="Georgia" font-size="38" fill="#1E3A8A" text-anchor="middle">Школьный праздник</text></svg>`),
  corporate: svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#E2E8F0"/><rect x="240" y="200" width="320" height="190" rx="16" fill="#0F172A"/><rect x="270" y="230" width="260" height="30" rx="6" fill="#6C5CE7"/><rect x="270" y="280" width="180" height="18" rx="6" fill="#CBD5E1"/><rect x="270" y="310" width="220" height="18" rx="6" fill="#CBD5E1"/><text x="400" y="500" font-family="Arial" font-size="38" font-weight="700" fill="#0F172A" text-anchor="middle">Корпоратив</text></svg>`)
};

// ===== 12 шаблонов =====
const TEMPLATES = [
  { id: 'wedding', emoji: '💍', name: 'Свадьба', cats: ['wedding'], catLabel: 'Свадьба', desc: 'Нежные тона, элегантность и романтика', img: IMG.wedding },
  { id: 'birthday', emoji: '🎂', name: 'День рождения', cats: ['birthday'], catLabel: 'День рождения', desc: 'Яркие цвета, шары и веселье', img: IMG.birthday },
  { id: 'anniversary', emoji: '🏆', name: 'Юбилей', cats: ['anniversary'], catLabel: 'Юбилей', desc: 'Строгость, золото и торжественность', img: IMG.anniversary },
  { id: 'newyear', emoji: '🎄', name: 'Новый год', cats: ['holiday'], catLabel: 'Праздник', desc: 'Волшебство, огни и зимняя сказка', img: IMG.newyear },
  { id: 'graduation', emoji: '🎓', name: 'Выпускной', cats: ['special'], catLabel: 'Особая дата', desc: 'Дипломы, цветы и новые горизонты', img: IMG.graduation },
  { id: 'baby', emoji: '👶', name: 'Рождение малыша', cats: ['special'], catLabel: 'Особая дата', desc: 'Нежность, облака и первые улыбки', img: IMG.baby },
  { id: 'valentine', emoji: '❤️', name: '14 февраля', cats: ['holiday'], catLabel: 'Праздник', desc: 'Сердца, признания и любовь', img: IMG.valentine },
  { id: 'retro', emoji: '📼', name: 'Ретро', cats: ['birthday'], catLabel: 'День рождения', desc: 'Стильная классика и тёплая плёнка', img: IMG.retro },
  { id: 'friends', emoji: '🥳', name: 'Друзья и вечеринка', cats: ['holiday', 'birthday'], catLabel: 'Праздник', desc: 'Яркие эмоции, музыка и танцы', img: IMG.friends },
  { id: 'housewarming', emoji: '🏡', name: 'Новоселье', cats: ['special'], catLabel: 'Особая дата', desc: 'Уют, тепло и новый дом', img: IMG.housewarming },
  { id: 'school', emoji: '📚', name: 'Школьный праздник', cats: ['special'], catLabel: 'Особая дата', desc: 'Первое сентября, последний звонок', img: IMG.school },
  { id: 'corporate', emoji: '💼', name: 'Корпоратив', cats: ['holiday'], catLabel: 'Праздник', desc: 'Деловой стиль и командный дух', img: IMG.corporate }
];

const getTemplate = (id) => TEMPLATES.find(t => t.id === id) || TEMPLATES[0];

// ===== Хранилище =====
function initDB() {
  if (!localStorage.getItem('pzd_pages')) {
    localStorage.setItem('pzd_pages', JSON.stringify([
      {
        id: 1,
        title: 'С Днём Рождения, Анна!',
        recipient: 'Анна',
        theme: 'birthday',
        text: 'Дорогая Анна! Поздравляем тебя с этим замечательным днём. Пусть каждый новый день приносит радость, а все мечты сбываются!',
        cover: IMG.birthday,
        status: 'published',
        date: '18 декабря 2026'
      }
    ]));
  }
  if (!localStorage.getItem('pzd_wishes')) {
    localStorage.setItem('pzd_wishes', JSON.stringify([
      { id: 1, pageId: 1, name: 'Мария', message: 'Счастья, здоровья и всех благ! ✨', status: 'approved' },
      { id: 2, pageId: 1, name: 'Иван', message: 'Пусть все мечты сбудутся!', status: 'approved' },
      { id: 3, pageId: 1, name: 'Елена', message: 'Любви и счастья!', status: 'pending' }
    ]));
  }
}
const getPages = () => JSON.parse(localStorage.getItem('pzd_pages') || '[]');
const savePages = (p) => localStorage.setItem('pzd_pages', JSON.stringify(p));
const getWishes = () => JSON.parse(localStorage.getItem('pzd_wishes') || '[]');
const saveWishes = (w) => localStorage.setItem('pzd_wishes', JSON.stringify(w));
const isAuth = () => localStorage.getItem('organizer_token') === 'mock_token_123';
const requireAuth = () => { if (!isAuth()) location.href = 'login.html'; };
const logout = () => { localStorage.removeItem('organizer_token'); location.href = 'index.html'; };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const param = (k) => new URLSearchParams(location.search).get(k);

// ===== Тост-уведомления =====
function showToast(message, type = '') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 2600);
}
window.showToast = showToast;

// ===== Запуск =====
document.addEventListener('DOMContentLoaded', () => {
  initDB();
  const page = document.body.dataset.page;
  if (page === 'home') initHome();
  if (page === 'login') initLogin();
  if (page === 'dashboard') initDashboard();
  if (page === 'editor') initEditor();
  if (page === 'public') initPublic();
});

// ===== Главная =====
function initHome() {
  const nav = document.getElementById('navAuth');
  if (nav) {
    nav.innerHTML = isAuth()
      ? '<a href="dashboard.html" class="btn btn-primary">Кабинет</a>'
      : '<a href="login.html" class="btn btn-primary">Войти</a>';
  }

  // Шаблоны и фильтры
  const grid = document.getElementById('templatesGrid');
  const filterBar = document.getElementById('filterBar');
  function renderTemplates(filter = 'all') {
    if (!grid) return;
    const list = TEMPLATES.filter(t => filter === 'all' || t.cats.includes(filter));
    grid.innerHTML = list.map(t => `
      <a href="login.html" class="template-card">
        <div class="template-card-img">
          <img src="${t.img}" alt="${esc(t.name)}">
          <span class="template-card-tag">${esc(t.catLabel)}</span>
          <span class="template-card-emoji">${t.emoji}</span>
        </div>
        <div class="template-card-body">
          <h3>${esc(t.name)}</h3>
          <p>${esc(t.desc)}</p>
          <span class="template-card-link">Использовать шаблон →</span>
        </div>
      </a>
    `).join('');
  }
  renderTemplates('all');
  filterBar?.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTemplates(btn.dataset.filter);
  });

  // Мини-превью
  const miniControls = document.getElementById('miniControls');
  const miniStage = document.getElementById('miniStage');
  const miniTitle = document.getElementById('miniTitle');
  const miniText = document.getElementById('miniText');
  const themeContent = {
    wedding: { title: 'Свадьба Ивана и Марии', text: 'Дорогие друзья! Приглашаем вас разделить с нами самый счастливый день...' },
    birthday: { title: 'С Днём Рождения, Анна!', text: 'Дорогая Анна! Пусть каждый новый день приносит радость, а мечты сбываются!' },
    anniversary: { title: 'С Юбилеем, Сергей Петрович!', text: 'Желаем крепкого здоровья, благополучия и долгих лет жизни!' },
    newyear: { title: 'С Новым годом!', text: 'Пусть новый год принесёт удачу, счастье и исполнение желаний!' },
    graduation: { title: 'С Выпускным!', text: 'Поздравляем с окончанием учёбы! Впереди — новые горизонты и большие победы!' },
    valentine: { title: 'С 14 февраля!', text: 'Пусть любовь согревает каждый день, а рядом всегда будут близкие!' }
  };
  if (miniControls && miniStage) {
    miniControls.addEventListener('click', (e) => {
      const btn = e.target.closest('.mini-theme-btn');
      if (!btn) return;
      miniControls.querySelectorAll('.mini-theme-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const theme = btn.dataset.theme;
      miniStage.className = `mini-preview-stage theme-${theme}`;
      if (themeContent[theme]) {
        if (miniTitle) miniTitle.textContent = themeContent[theme].title;
        if (miniText) miniText.textContent = themeContent[theme].text;
      }
    });
  }

  // Бургер
  const burger = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  if (burger && navLinks) {
    burger.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
  }

  // Кнопка наверх
  const toTop = document.getElementById('toTop');
  if (toTop) {
    window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 400));
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // Плавное появление секций
  const sections = document.querySelectorAll('section');
  sections.forEach(s => { if (!s.classList.contains('hero')) s.classList.add('reveal'); });
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
  } else {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  }
}

// ===== Вход =====
function initLogin() {
  const form = document.getElementById('loginForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const pass = document.getElementById('password').value;
    const err = document.getElementById('authError');
    err.style.display = 'none';
    if (email === 'test@test.ru' && pass === '123456') {
      localStorage.setItem('organizer_token', 'mock_token_123');
      location.href = 'dashboard.html';
    } else {
      err.textContent = 'Неверный email или пароль. Используйте test@test.ru / 123456';
      err.style.display = 'block';
    }
  });
}

// ===== Кабинет =====
function initDashboard() {
  requireAuth();
  const pagesGrid = document.getElementById('pagesGrid');
  const pageSelector = document.getElementById('pageSelector');
  const wishesQueue = document.getElementById('wishesQueue');
  const modCounter = document.getElementById('modCounter');

  function renderPages() {
    const pages = getPages();
    if (!pages.length) {
      pagesGrid.innerHTML = '<div class="empty-state">У вас пока нет страниц. <a href="editor.html" style="color:var(--color-primary);font-weight:700;">Создать первую →</a></div>';
      pageSelector.innerHTML = '';
      renderModeration();
      return;
    }
    pagesGrid.innerHTML = pages.map(p => {
      const tpl = getTemplate(p.theme);
      const cover = p.cover || tpl.img;
      return `
        <div class="card">
          <img src="${cover}" class="page-card-cover" alt="">
          <div class="page-card-title">${esc(p.title)}</div>
          <span class="badge badge-${p.status}">${p.status === 'published' ? 'Опубликовано' : 'Черновик'}</span>
          <div class="page-card-actions">
            <a href="editor.html?id=${p.id}" class="btn btn-secondary btn-sm">Редактировать</a>
            ${p.status === 'published'
              ? `<button class="btn btn-ghost btn-sm" onclick="copyLink(${p.id})">📋 Ссылка</button>`
              : `<button class="btn btn-success btn-sm" onclick="publishPage(${p.id})">Опубликовать</button>`}
            <button class="btn btn-danger btn-sm" onclick="deletePage(${p.id})">Удалить</button>
          </div>
        </div>
      `;
    }).join('');
    pageSelector.innerHTML = pages.map(p => `<option value="${p.id}">${esc(p.title)}</option>`).join('');
    renderModeration();
  }

  window.publishPage = (id) => {
    const pages = getPages();
    const p = pages.find(x => x.id === id);
    if (p) { p.status = 'published'; savePages(pages); showToast('Страница опубликована', 'success'); renderPages(); }
  };

  window.deletePage = (id) => {
    if (!confirm('Удалить страницу и её пожелания?')) return;
    savePages(getPages().filter(p => p.id !== id));
    saveWishes(getWishes().filter(w => w.pageId !== id));
    showToast('Страница удалена');
    renderPages();
  };

  window.copyLink = async (id) => {
    const url = new URL(`public.html?id=${id}`, location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      showToast('Ссылка скопирована', 'success');
    } catch {
      prompt('Скопируйте ссылку:', url);
    }
  };

  function renderModeration() {
    const pageId = pageSelector.value ? Number(pageSelector.value) : null;
    const pending = getWishes().filter(w => w.pageId === pageId && w.status === 'pending');
    const totalPending = getWishes().filter(w => w.status === 'pending').length;
    modCounter.textContent = totalPending;
    modCounter.style.display = totalPending ? 'inline-block' : 'none';

    if (!pageId || !pending.length) {
      wishesQueue.innerHTML = '<div class="empty-state">🎉 Нет пожеланий на модерации</div>';
      return;
    }
    wishesQueue.innerHTML = pending.map(w => `
      <div class="wish-item">
        <div class="wish-item-head">
          <strong>${esc(w.name)}</strong>
          <span class="badge badge-pending">На проверке</span>
        </div>
        <div>${esc(w.message)}</div>
        <div class="wish-item-actions">
          <button class="btn btn-success btn-sm" onclick="moderateWish(${w.id}, 'approved')">✓ Одобрить</button>
          <button class="btn btn-danger btn-sm" onclick="moderateWish(${w.id}, 'rejected')">✕ Отклонить</button>
        </div>
      </div>
    `).join('');
  }

  window.moderateWish = (id, status) => {
    const wishes = getWishes();
    const w = wishes.find(x => x.id === id);
    if (w) { w.status = status; saveWishes(wishes); }
    showToast(status === 'approved' ? 'Пожелание одобрено' : 'Пожелание отклонено', status === 'approved' ? 'success' : '');
    renderModeration();
  };

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      document.getElementById('pagesTab').style.display = tab === 'pages' ? 'block' : 'none';
      document.getElementById('moderationTab').style.display = tab === 'moderation' ? 'block' : 'none';
      if (tab === 'moderation') renderModeration();
    });
  });

  pageSelector.addEventListener('change', renderModeration);
  document.getElementById('logoutBtn').addEventListener('click', logout);
  renderPages();
  renderModeration();
}

// ===== Редактор =====
function initEditor() {
  requireAuth();
  const idParam = param('id');
  const existing = idParam ? getPages().find(p => p.id === Number(idParam)) : null;
  const state = existing ? { ...existing } : {
    theme: 'wedding', recipient: '', title: '', text: '', cover: '', status: 'draft'
  };

  const preview = document.getElementById('previewFrame');
  const picker = document.getElementById('templatePicker');
  const coverInput = document.getElementById('coverInput');
  const coverPreview = document.getElementById('coverPreview');
  const uploadPlaceholder = document.getElementById('uploadPlaceholder');

  function renderPicker() {
    picker.innerHTML = TEMPLATES.map(t => `
      <button type="button" class="template-option ${t.id === state.theme ? 'active' : ''}" data-theme="${t.id}">
        <div class="template-option-thumb" style="background-image:url('${t.img}')"></div>
        <div class="template-option-label">${t.emoji} ${esc(t.name)}</div>
      </button>
    `).join('');
    picker.querySelectorAll('.template-option').forEach(btn => {
      btn.addEventListener('click', () => {
        state.theme = btn.dataset.theme;
        renderPicker();
        renderPreview();
      });
    });
  }

  function syncUI() {
    document.getElementById('recipientName').value = state.recipient || '';
    document.getElementById('title').value = state.title || '';
    document.getElementById('greetingText').value = state.text || '';
    if (state.cover) {
      coverPreview.src = state.cover;
      coverPreview.style.display = 'block';
      uploadPlaceholder.style.display = 'none';
    } else {
      coverPreview.style.display = 'none';
      uploadPlaceholder.style.display = 'block';
    }
  }

  function renderPreview() {
    const tpl = getTemplate(state.theme);
    const coverSrc = state.cover || tpl.img;
    preview.className = `preview-frame public-page theme-${state.theme}`;
    preview.innerHTML = `
      <div class="public-container">
        <img src="${coverSrc}" class="cover-image" alt="">
        <div style="padding:0 24px 36px;">
          <h1 style="margin-bottom:10px;font-size:30px;">${esc(state.title) || 'Заголовок поздравления'}</h1>
          ${state.recipient ? `<p style="opacity:.75;margin-bottom:18px;font-size:16px;">Для: ${esc(state.recipient)}</p>` : ''}
          <p style="white-space:pre-wrap;line-height:1.75;font-size:16px;">${esc(state.text) || 'Текст поздравления появится здесь...'}</p>
          <hr style="margin:26px 0;opacity:.2;">
          <h2 style="margin-bottom:14px;font-size:20px;">Пожелания гостей</h2>
          <div style="display:grid;gap:10px;">
            <div class="wish-card"><strong>Мария</strong><p style="margin-top:6px;">Счастья и всех благ!</p></div>
            <div class="wish-card"><strong>Иван</strong><p style="margin-top:6px;">Пусть все мечты сбудутся!</p></div>
          </div>
        </div>
      </div>
    `;
  }

  ['recipientName', 'title', 'greetingText'].forEach(id => {
    document.getElementById(id).addEventListener('input', e => {
      if (id === 'recipientName') state.recipient = e.target.value;
      if (id === 'title') state.title = e.target.value;
      if (id === 'greetingText') state.text = e.target.value;
      renderPreview();
    });
  });

  document.getElementById('uploadZone').addEventListener('click', () => coverInput.click());
  coverInput.addEventListener('change', async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return showToast('Только изображения (JPG, PNG)', 'error');
    if (file.size > 5 * 1024 * 1024) return showToast('Максимум 5 МБ', 'error');
    state.cover = await fileToCompressedDataURL(file);
    syncUI();
    renderPreview();
    showToast('Обложка загружена', 'success');
  });

  function save(status) {
    if (!state.title || !state.text) return showToast('Заполните заголовок и текст', 'error');
    const pages = getPages();
    state.status = status;
    if (existing) {
      const idx = pages.findIndex(p => p.id === existing.id);
      pages[idx] = { ...state, id: existing.id, date: existing.date || new Date().toLocaleDateString('ru-RU') };
    } else {
      const newId = pages.length ? Math.max(...pages.map(p => p.id)) + 1 : 1;
      pages.push({ ...state, id: newId, date: new Date().toLocaleDateString('ru-RU') });
    }
    savePages(pages);
    showToast(status === 'published' ? 'Опубликовано!' : 'Черновик сохранён', 'success');
    setTimeout(() => { location.href = 'dashboard.html'; }, 600);
  }

  document.getElementById('saveDraft').addEventListener('click', () => save('draft'));
  document.getElementById('publishBtn').addEventListener('click', () => save('published'));

  renderPicker();
  syncUI();
  renderPreview();
}

function fileToCompressedDataURL(file, maxWidth = 800) {
  return new Promise((resolve) => {
    const img = new Image();
    const reader = new FileReader();
    reader.onload = () => {
      img.onload = () => {
        const scale = Math.min(1, maxWidth / img.width);
        const canvas = document.createElement('canvas');
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.75));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// ===== Публичная страница =====
function initPublic() {
  const id = Number(param('id') || 1);
  const page = getPages().find(p => p.id === id);
  const root = document.getElementById('publicPage');
  if (!page) {
    root.innerHTML = '<div class="container" style="padding:80px 20px;text-align:center;"><h1 style="margin-bottom:12px;">Страница не найдена</h1><p style="color:var(--color-text-secondary);">Проверьте ссылку или вернитесь на главную.</p><a href="index.html" class="btn btn-primary" style="margin-top:20px;">На главную</a></div>';
    return;
  }
  const tpl = getTemplate(page.theme);
  const coverSrc = page.cover || tpl.img;
  const approved = getWishes().filter(w => w.pageId === id && w.status === 'approved');

  root.className = `public-page theme-${page.theme}`;
  root.innerHTML = `
    <div class="public-container">
      <img src="${coverSrc}" class="cover-image" alt="">
      <h1 style="margin-bottom:8px;font-size:36px;">${esc(page.title)}</h1>
      <p style="opacity:.75;margin-bottom:24px;">
        ${page.recipient ? `Для: ${esc(page.recipient)} • ` : ''}${esc(page.date || '')}
      </p>
      <div style="font-size:18px;line-height:1.8;white-space:pre-wrap;margin-bottom:8px;">${esc(page.text)}</div>
      <hr style="border:none;border-top:1px solid currentColor;opacity:.2;margin:34px 0;">
      <h2 style="margin-bottom:18px;font-size:23px;">Пожелания гостей</h2>
      <div id="wishesList" style="display:grid;gap:14px;margin-bottom:26px;">
        ${approved.length
          ? approved.map(w => `<div class="wish-card"><strong>${esc(w.name)}</strong><p style="margin-top:6px;">${esc(w.message)}</p></div>`).join('')
          : '<p style="opacity:.65;">Пока нет одобренных пожеланий. Будьте первым!</p>'}
      </div>

      <div class="wish-form" id="wishForm">
        <h3 style="margin-bottom:14px;font-size:19px;">Оставить пожелание</h3>
        <div class="form-group"><input class="input" id="guestName" placeholder="Ваше имя"></div>
        <div class="form-group"><textarea class="textarea" id="guestMessage" placeholder="Напишите ваше пожелание..."></textarea></div>
        <button class="btn btn-primary" id="sendWish">Отправить</button>
      </div>
      <div id="wishSuccess" style="display:none;margin-top:18px;padding:16px;background:rgba(16,185,129,.14);border-radius:16px;text-align:center;color:#065F46;font-weight:600;">
        ✅ Спасибо! Пожелание появится после проверки организатором.
      </div>
    </div>
  `;

  document.getElementById('sendWish').addEventListener('click', () => {
    const name = document.getElementById('guestName').value.trim();
    const msg = document.getElementById('guestMessage').value.trim();
    if (!name || !msg) return showToast('Заполните имя и текст пожелания', 'error');
    const wishes = getWishes();
    const newId = wishes.length ? Math.max(...wishes.map(w => w.id)) + 1 : 1;
    wishes.push({ id: newId, pageId: id, name, message: msg, status: 'pending' });
    saveWishes(wishes);
    document.getElementById('wishForm').style.display = 'none';
    document.getElementById('wishSuccess').style.display = 'block';
    showToast('Пожелание отправлено', 'success');
  });
}