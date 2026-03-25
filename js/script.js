// ========== MOBILE MENU ==========
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    menuBtn.textContent = isOpen ? '✕' : '☰';
    menuBtn.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  });

  // Fecha ao clicar em link
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuBtn.textContent = '☰';
    });
  });
}

// ========== PROFILE TABS (banda.html) ==========
const tabs = document.querySelectorAll('.profile-tabs__tab');
const sections = document.querySelectorAll('.profile-section');

if (tabs.length > 0) {
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      // Atualiza tab ativa
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      // Mostra seção correspondente
      sections.forEach(s => {
        s.classList.remove('active');
        if (s.id === `tab-${target}`) {
          s.classList.add('active');
        }
      });
    });
  });
}

// ========== BOTÃO SEGUIR ==========
const followBtn = document.getElementById('followBtn');

if (followBtn) {
  let following = false;

  followBtn.addEventListener('click', () => {
    following = !following;

    if (following) {
      followBtn.textContent = '✓ Seguindo';
      followBtn.style.borderColor = 'var(--accent)';
      followBtn.style.color = 'var(--accent)';
    } else {
      followBtn.textContent = '+ Seguir';
      followBtn.style.borderColor = 'rgba(255, 255, 255, 0.2)';
      followBtn.style.color = 'var(--text-primary)';
    }
  });
}

// ========== PLAY BUTTONS ==========
document.querySelectorAll('.song-row__play').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const row = btn.closest('.song-row');
    const title = row.querySelector('.song-row__title').textContent;
    const artist = row.querySelector('.song-row__artist').textContent;

    // Reset todos
    document.querySelectorAll('.song-row__play').forEach(b => {
      b.textContent = '▶';
      b.style.background = 'var(--accent)';
    });

    // Toggle play/pause
    if (btn.textContent === '▶') {
      btn.textContent = '⏸';
      btn.style.background = '#1db954';
    } else {
      btn.textContent = '▶';
    }
  });
});

// ========== HEADER SCROLL EFFECT ==========
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;

  if (currentScroll > 100) {
    header.style.background = 'rgba(13, 13, 13, 0.98)';
  } else {
    header.style.background = 'rgba(13, 13, 13, 0.92)';
  }

  lastScroll = currentScroll;
});

// ========== BUSCA (filtro simples) ==========
const searchInput = document.querySelector('.header__search input');

if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();

    // Filtra cards de bandas
    document.querySelectorAll('.band-card').forEach(card => {
      const name = card.querySelector('.band-card__name').textContent.toLowerCase();
      card.style.display = name.includes(query) ? '' : 'none';
    });

    // Filtra músicas
    document.querySelectorAll('.song-row').forEach(row => {
      const title = row.querySelector('.song-row__title').textContent.toLowerCase();
      const artist = row.querySelector('.song-row__artist').textContent.toLowerCase();
      row.style.display = (title.includes(query) || artist.includes(query)) ? '' : 'none';
    });
  });
}
