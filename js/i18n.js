/* ============================================================
   i18n.js  —  Internationalization Module
   Responsibilities:
     • Load translation JSON files
     • Apply translations to DOM ([data-i18n], <title>, <html lang>)
     • Persist language preference in localStorage
     • Emit 'langchange' event for other modules (render.js, main.js)
     • Bind language switcher buttons
   ============================================================ */

const I18n = {
  currentLang: localStorage.getItem('stoicism_lang') || 'en',
  translations: {},
  defaultLang: 'en',

  /* ----------------------------------------------------------
     INIT
     ---------------------------------------------------------- */
  async init() {
    await this.loadTranslations();
    this.apply();
    this.bind();
    document.dispatchEvent(new CustomEvent('langchange', {
      detail: this.currentLang
    }));
  },

  /* ----------------------------------------------------------
     LOAD TRANSLATIONS
     ---------------------------------------------------------- */
  async loadTranslations() {
    try {
      const [enRes, ukRes] = await Promise.all([
        fetch('lang/en.json'),
        fetch('lang/uk.json')
      ]);

      if (!enRes.ok || !ukRes.ok) {
        throw new Error('Failed to load translation files');
      }

      this.translations.en = await enRes.json();
      this.translations.uk = await ukRes.json();
    } catch (err) {
      console.error('[I18n] Error loading translations:', err);
      // Fallback: provide empty objects so the app doesn't crash
      this.translations.en = this.translations.en || {};
      this.translations.uk = this.translations.uk || {};
    }
  },

  /* ----------------------------------------------------------
     TRANSLATE KEY
     Supports nested keys (e.g., "nav.timeline") and fallback to English.
     ---------------------------------------------------------- */
  t(key) {
    if (!key) return '';

    const getNested = (obj, path) => {
      return path.split('.').reduce((o, k) => (o && o[k] !== undefined ? o[k] : undefined), obj);
    };

    // Try current language
    let text = getNested(this.translations[this.currentLang], key);

    // Fallback to English if missing
    if (text === undefined && this.currentLang !== this.defaultLang) {
      text = getNested(this.translations[this.defaultLang], key);
    }

    // Fallback to the key itself if still missing
    return text !== undefined ? text : key;
  },

  /* ----------------------------------------------------------
     APPLY TRANSLATIONS TO DOM
     ---------------------------------------------------------- */
  apply() {
    // 1. Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const text = this.t(key);
      if (text) {
        // Handle placeholders for inputs
        if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
          el.placeholder = text;
        } else {
          el.textContent = text;
        }
      }
    });

    // 2. Update document title from the page-specific title key
    const titleEl = document.querySelector('title[data-i18n]');
    if (titleEl) {
      document.title = this.t(titleEl.dataset.i18n);
    } else {
      document.title = this.t('site_title');
    }

    // 3. Update html lang attribute
    document.documentElement.lang = this.currentLang;
  },

  /* ----------------------------------------------------------
     SET LANGUAGE
     ---------------------------------------------------------- */
  setLanguage(lang) {
    if (lang === this.currentLang) return;
    if (!this.translations[lang]) {
      console.warn(`[I18n] Language '${lang}' not loaded.`);
      return;
    }

    this.currentLang = lang;
    localStorage.setItem('stoicism_lang', lang);

    // Apply to DOM
    this.apply();

    // Update button states
    this.updateButtons();

    // Notify other modules (render.js, main.js) to re-render content
    document.dispatchEvent(new CustomEvent('langchange', { detail: lang }));
  },

  /* ----------------------------------------------------------
     BIND EVENT LISTENERS
     ---------------------------------------------------------- */
  bind() {
    // Attach click handlers to all language switcher buttons
    document.querySelectorAll('[data-lang]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const lang = btn.getAttribute('data-lang');
        this.setLanguage(lang);
      });
    });

    // Initial button state
    this.updateButtons();
  },

  /* ----------------------------------------------------------
     UPDATE BUTTON STATES
     ---------------------------------------------------------- */
  updateButtons() {
    document.querySelectorAll('.lang-btn, .lang-btn-footer').forEach(btn => {
      const btnLang = btn.getAttribute('data-lang');
      if (btnLang === this.currentLang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }
};

/* ----------------------------------------------------------
   AUTO-INITIALIZE
   ---------------------------------------------------------- */
// Wait for DOM to be ready, then initialize
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => I18n.init());
} else {
  I18n.init();
}
