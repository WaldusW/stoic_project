/* ============================================================
   main.js  —  App shell logic
   Responsibilities:
     • Era filter (sub-nav pills)
     • Search box (injected into header, live filtering)
     • Expandable card details (Read more / Read less)
     • Smooth anchor scrolling
     • Active nav link highlighting
     • Mobile hamburger menu
     • Re-apply filters on language change
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------
     1. ERA FILTER  (sub-nav pills)
     ---------------------------------------------------------- */
  const eraLinks = document.querySelectorAll('.sub-link');
  let currentEra = 'all';

  eraLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      eraLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      currentEra = link.dataset.era || 'all';
      if (window.Render) Render.applyEra(currentEra);
    });
  });

  /* ----------------------------------------------------------
     2. SEARCH BOX  (injected into header)
     ---------------------------------------------------------- */
  const actions = document.querySelector('.header-actions');
  let searchInput = null;

  if (actions) {
    // Build the search box
    const box = document.createElement('div');
    box.className = 'search-box';
    box.innerHTML = `
      <input
        type="text"
        id="site-search"
        placeholder="${I18n ? I18n.t('search_placeholder') : 'Search…'}"
        aria-label="Search content"
      >
      <button class="search-clear" aria-label="Clear search" title="Clear">✕</button>
    `;
    actions.prepend(box);

    searchInput = box.querySelector('#site-search');
    const clearBtn = box.querySelector('.search-clear');

    // Live filtering as user types
    searchInput.addEventListener('input', () => {
      if (window.Render) Render.applySearch(searchInput.value);
      box.classList.toggle('has-value', searchInput.value.length > 0);
    });

    // Clear button
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      searchInput.focus();
      if (window.Render) Render.applySearch('');
      box.classList.remove('has-value');
    });

    // Escape closes search
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        searchInput.value = '';
        box.classList.remove('open', 'has-value');
        if (window.Render) Render.applySearch('');
        searchInput.blur();
      }
    });
  }

  // Magnifier button toggles the search box
  const searchBtn = document.querySelector('.search-btn');
  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      const box = document.querySelector('.search-box');
      if (!box) return;
      box.classList.toggle('open');
      if (box.classList.contains('open')) searchInput?.focus();
    });
  }

  // Close search when clicking outside
  document.addEventListener('click', (e) => {
    const box = document.querySelector('.search-box');
    if (!box || !box.classList.contains('open')) return;
    if (!box.contains(e.target) && !e.target.closest('.search-btn')) {
      box.classList.remove('open');
    }
  });

  /* ----------------------------------------------------------
     3. EXPANDABLE CARD DETAILS  (Read more / Read less)
     ---------------------------------------------------------- */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.toggle-detail');
    if (!btn) return;

    const detail = btn.previousElementSibling;
    if (!detail) return;

    const isOpen = detail.classList.toggle('open');
    btn.textContent = isOpen
      ? (I18n ? I18n.t('read_less') : 'Read less')
      : (I18n ? I18n.t('read_more') : 'Read more');
  });

  /* ----------------------------------------------------------
     4. SMOOTH ANCHOR SCROLLING
     ---------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (ev) => {
      const id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (target) {
        ev.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', id);
      }
    });
  });

  /* ----------------------------------------------------------
     5. ACTIVE NAV LINK HIGHLIGHTING
     ---------------------------------------------------------- */
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav .nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  /* ----------------------------------------------------------
     6. MOBILE HAMBURGER MENU
     ---------------------------------------------------------- */
  const mainNav = document.querySelector('.main-nav');
  if (mainNav && !document.querySelector('.hamburger')) {
    const hamburger = document.createElement('button');
    hamburger.className = 'hamburger';
    hamburger.setAttribute('aria-label', 'Toggle menu');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.innerHTML = '<span></span><span></span><span></span>';

    // Insert before the nav-inner
    mainNav.insertBefore(hamburger, mainNav.firstChild);

    hamburger.addEventListener('click', () => {
      const navInner = mainNav.querySelector('.nav-inner');
      const isOpen = navInner.classList.toggle('mobile-open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
      hamburger.classList.toggle('active', isOpen);
    });

    // Close menu when a link is clicked (mobile)
    mainNav.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        const navInner = mainNav.querySelector('.nav-inner');
        navInner.classList.remove('mobile-open');
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ----------------------------------------------------------
     7. RE-APPLY FILTERS ON LANGUAGE CHANGE
        (so search text & era selection survive a language flip)
     ---------------------------------------------------------- */
  document.addEventListener('langchange', () => {
    // Re-apply era
    if (window.Render) Render.applyEra(currentEra);

    // Re-apply search
    if (searchInput && searchInput.value && window.Render) {
      Render.applySearch(searchInput.value);
    }

    // Re-apply active nav (translations may have shifted text)
    document.querySelectorAll('.main-nav .nav-link').forEach(link => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === currentPage);
    });

    // Update search placeholder
    if (searchInput) {
      searchInput.placeholder = I18n ? I18n.t('search_placeholder') : 'Search…';
    }

    // Update Read more/less button labels on open cards
    document.querySelectorAll('.toggle-detail').forEach(btn => {
      const detail = btn.previousElementSibling;
      if (detail && detail.classList.contains('open')) {
        btn.textContent = I18n ? I18n.t('read_less') : 'Read less';
      } else {
        btn.textContent = I18n ? I18n.t('read_more') : 'Read more';
      }
    });
  });

  /* ----------------------------------------------------------
     8. KEYBOARD ACCESSIBILITY  (global)
     ---------------------------------------------------------- */
  document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K  →  open search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      const box = document.querySelector('.search-box');
      if (box) {
        box.classList.add('open');
        searchInput?.focus();
      }
    }
  });

  /* ----------------------------------------------------------
     9. LAZY-LOAD IMAGES  (performance)
     ---------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    const imgObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          observer.unobserve(img);
        }
      });
    }, { rootMargin: '200px' });

    document.querySelectorAll('img[data-src]').forEach(img => imgObserver.observe(img));
  }

  /* ----------------------------------------------------------
     10. SCROLL-TO-TOP BUTTON  (appears after 400px scroll)
     ---------------------------------------------------------- */
  const scrollTopBtn = document.createElement('button');
  scrollTopBtn.className = 'scroll-top';
  scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
  scrollTopBtn.innerHTML = '↑';
  scrollTopBtn.style.cssText = `
    position:fixed;bottom:24px;right:24px;width:44px;height:44px;
    border-radius:50%;border:none;background:var(--color-primary);
    color:#fff;font-size:1.2rem;cursor:pointer;opacity:0;
    pointer-events:none;transition:opacity .3s,transform .3s;
    box-shadow:var(--shadow-md);z-index:99;
  `;
  document.body.appendChild(scrollTopBtn);

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', () => {
    const visible = window.scrollY > 400;
    scrollTopBtn.style.opacity = visible ? '1' : '0';
    scrollTopBtn.style.pointerEvents = visible ? 'auto' : 'none';
    scrollTopBtn.style.transform = visible ? 'translateY(0)' : 'translateY(10px)';
  });

});
