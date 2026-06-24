// =============================================
// 应用主逻辑
// =============================================

let currentLearnTab = 'pronunciation';
let currentPhraseCategory = '';

// 初始化
document.addEventListener('DOMContentLoaded', () => {
  initStats();
  initCategories();
  initFeatured();
  initFilms();
  initLearn();
  initPhrasebook();
  initNavigation();
  initMobileMenu();
});

function initStats() {
  document.getElementById('totalFilms').textContent = FILMS_DATA.length;
}

function initNavigation() {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      showSection(link.dataset.section);
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.querySelector('.nav');
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
}

function showSection(id) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const section = document.getElementById(id);
  if (section) section.classList.add('active');
  const link = document.querySelector(`[data-section="${id}"]`);
  if (link) link.classList.add('active');
  window.scrollTo(0, 0);
  document.querySelector('.nav').classList.remove('open');
}

// =============================================
// 首页
// =============================================
function initCategories() {
  const grid = document.getElementById('categoryGrid');
  grid.innerHTML = CATEGORIES.map(cat => {
    const count = FILMS_DATA.filter(f => f.type === cat.name || f.type.startsWith(cat.name)).length;
    return `
      <div class="category-card" style="--cat-color:${cat.color}" onclick="filterByCategory('${cat.name}')">
        <span class="cat-icon">${cat.icon}</span>
        <span class="cat-name">${cat.name}</span>
        <span class="cat-desc">${cat.desc}</span>
        <span class="cat-count">${count} 部</span>
      </div>
    `;
  }).join('');
}

function initFeatured() {
  const featured = FILMS_DATA.filter(f => f.featured);
  document.getElementById('featuredGrid').innerHTML = featured.map(filmCard).join('');
}

function filterByCategory(cat) {
  document.getElementById('categoryFilter').value = cat;
  showSection('films');
  renderFilms();
}

// =============================================
// 影视库
// =============================================
function initFilms() {
  renderFilms();
  document.getElementById('searchInput').addEventListener('input', renderFilms);
  document.getElementById('categoryFilter').addEventListener('change', renderFilms);
  document.getElementById('eraFilter').addEventListener('change', renderFilms);
  document.getElementById('sortFilter').addEventListener('change', renderFilms);
}

function renderFilms() {
  const search = document.getElementById('searchInput').value.toLowerCase();
  const cat = document.getElementById('categoryFilter').value;
  const era = document.getElementById('eraFilter').value;
  const sort = document.getElementById('sortFilter').value;

  let films = FILMS_DATA.filter(f => {
    if (search) {
      const searchIn = [f.title, f.director, ...(f.cast || []), f.desc, ...(f.tags || [])].join(' ').toLowerCase();
      if (!searchIn.includes(search)) return false;
    }
    if (cat && !f.type.includes(cat)) return false;
    if (era) {
      const decade = parseInt(era);
      if (f.year < decade || f.year >= decade + 10) return false;
    }
    return true;
  });

  films.sort((a, b) => {
    if (sort === 'year-desc') return b.year - a.year;
    if (sort === 'year-asc') return a.year - b.year;
    return a.title.localeCompare(b.title, 'zh');
  });

  document.getElementById('resultInfo').textContent = `共找到 ${films.length} 部作品`;
  document.getElementById('filmGrid').innerHTML = films.length
    ? films.map(filmCard).join('')
    : '<p class="empty">没有找到相关作品</p>';
}

function filmCard(film) {
  const stars = film.rating ? '★'.repeat(Math.round(film.rating / 2)) + '☆'.repeat(5 - Math.round(film.rating / 2)) : '';
  const tags = (film.tags || []).map(t => `<span class="tag">${t}</span>`).join('');
  return `
    <div class="film-card" onclick="openModal(${film.id})">
      <div class="film-poster">
        <div class="film-poster-inner" style="background:${posterGradient(film)}">
          <span class="film-poster-type">${film.type}</span>
          <span class="film-poster-year">${film.year}</span>
          <span class="film-poster-title">${film.title}</span>
        </div>
      </div>
      <div class="film-info">
        <h3 class="film-title">${film.title}</h3>
        <div class="film-meta">
          <span>${film.year} · ${film.type}</span>
          ${film.rating ? `<span class="rating">${film.rating}</span>` : ''}
        </div>
        <p class="film-desc">${film.desc.substring(0, 60)}...</p>
        <div class="film-tags">${tags}</div>
      </div>
    </div>
  `;
}

function posterGradient(film) {
  const palettes = [
    'linear-gradient(135deg,#1a1a2e,#16213e)',
    'linear-gradient(135deg,#2d1b69,#11998e)',
    'linear-gradient(135deg,#8b0000,#4a0404)',
    'linear-gradient(135deg,#0f3460,#533483)',
    'linear-gradient(135deg,#2c3e50,#3498db)',
    'linear-gradient(135deg,#1a3a1a,#27ae60)',
    'linear-gradient(135deg,#3d1515,#c0392b)',
    'linear-gradient(135deg,#1a1a1a,#8e44ad)',
  ];
  return palettes[film.id % palettes.length];
}

// =============================================
// 影片详情弹窗
// =============================================
function openModal(id) {
  const film = FILMS_DATA.find(f => f.id === id);
  if (!film) return;
  const cast = film.cast && film.cast.length ? `<p><strong>主演：</strong>${film.cast.join('、')}</p>` : '';
  const tags = (film.tags || []).map(t => `<span class="tag">${t}</span>`).join('');
  const rating = film.rating ? `<span class="modal-rating">豆瓣 ${film.rating}</span>` : '';
  document.getElementById('modalBody').innerHTML = `
    <div class="modal-poster" style="background:${posterGradient(film)}">
      <span class="modal-type">${film.type}</span>
      <h2 class="modal-title">${film.title}</h2>
      <span class="modal-year">${film.year}</span>
    </div>
    <div class="modal-details">
      <div class="modal-header-row">
        <div>
          <span class="modal-type-badge">${film.type}</span>
          ${rating}
        </div>
      </div>
      <p><strong>年份：</strong>${film.year}</p>
      ${film.director ? `<p><strong>导演：</strong>${film.director}</p>` : ''}
      ${cast}
      <p class="modal-desc">${film.desc}</p>
      <div class="film-tags">${tags}</div>
      ${film.featured ? '<div class="featured-badge">⭐ 推荐学习素材</div>' : ''}
    </div>
  `;
  document.getElementById('filmModal').classList.remove('hidden');
}

function closeModal() {
  document.getElementById('filmModal').classList.add('hidden');
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// =============================================
// 基础学习
// =============================================
function initLearn() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentLearnTab = btn.dataset.tab;
      renderLearnContent();
    });
  });
  renderLearnContent();
}

function renderLearnContent() {
  const data = LEARN_DATA[currentLearnTab];
  if (!data) return;
  document.getElementById('learnContent').innerHTML = `
    <div class="learn-section">
      <div class="learn-intro">${data.intro}</div>
      ${data.items.map(item => `
        <div class="learn-item">
          <h3 class="learn-item-title">${item.title}</h3>
          <div class="learn-item-content">${item.content}</div>
        </div>
      `).join('')}
    </div>
  `;
}

// =============================================
// 词句手册
// =============================================
function initPhrasebook() {
  const cats = [...new Set(PHRASES_DATA.map(p => p.cat))];
  const catEl = document.getElementById('phraseCategories');
  catEl.innerHTML = `
    <button class="cat-btn active" onclick="filterPhrases('')">全部</button>
    ${cats.map(c => `<button class="cat-btn" onclick="filterPhrases('${c}')">${c}</button>`).join('')}
  `;
  renderPhrases();
  document.getElementById('phraseSearch').addEventListener('input', renderPhrases);
}

function filterPhrases(cat) {
  currentPhraseCategory = cat;
  document.querySelectorAll('.cat-btn').forEach(b => {
    b.classList.toggle('active', b.textContent === (cat || '全部'));
  });
  renderPhrases();
}

function renderPhrases() {
  const search = document.getElementById('phraseSearch').value.toLowerCase();
  let phrases = PHRASES_DATA.filter(p => {
    if (currentPhraseCategory && p.cat !== currentPhraseCategory) return false;
    if (search) {
      const haystack = [p.sh, p.py, p.cn, p.note].join(' ').toLowerCase();
      if (!haystack.includes(search)) return false;
    }
    return true;
  });

  document.getElementById('phraseList').innerHTML = phrases.length ? `
    <table class="phrase-table">
      <thead><tr><th>上海话</th><th>拼音/发音</th><th>普通话含义</th><th>分类</th><th>备注</th></tr></thead>
      <tbody>
        ${phrases.map(p => `
          <tr>
            <td class="ph-sh">${p.sh}</td>
            <td class="ph-py">${p.py}</td>
            <td class="ph-cn">${p.cn}</td>
            <td><span class="tag">${p.cat}</span></td>
            <td class="ph-note">${p.note}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  ` : '<p class="empty">没有找到相关词句</p>';
}
