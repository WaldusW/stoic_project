/* ============================================================
   RENDERER  —  builds content cards from content.js
   ============================================================ */
const Render = {
  lang: 'en',

  init() {
    this.lang = (window.I18n && I18n.currentLang) || 'en';
    const mount = document.getElementById('content');
    if (mount) this.render(mount.dataset.type);

    // re-render when language changes
    document.addEventListener('langchange', (e) => {
      this.lang = e.detail;
      const m = document.getElementById('content');
      if (m) this.render(m.dataset.type);
    });
  },

  pick(obj, key) {           // obj.title / obj.en etc.
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[this.lang] || obj.en || '';
  },

  render(type) {
    const mount = document.getElementById('content');
    if (!mount) return;
    mount.innerHTML = '';
    if (type === 'thinkers') this.thinkers(mount);
    else if (type === 'concepts') this.concepts(mount);
    else if (type === 'quotes') this.quotes(mount);
    else if (type === 'texts') this.texts(mount);
    else if (type === 'exercises') this.exercises(mount);
    else if (type === 'timeline') this.timeline(mount);
    else if (type === 'tests') this.tests(mount);
  },

  /* ---- shared card shell ---- */
  card(cls, era, bodyHTML) {
    return `<article class="content-card ${cls}" data-era="${era}">${bodyHTML}</article>`;
  },

  thinkers(mount) {
    mount.className = 'content-grid';
    mount.innerHTML = THINKERS.map(t => {
      const img = t.photo
        ? `<img class="thinker-photo" src="assets/images/${t.photo}" alt="${this.pick(t,'title')}" loading="lazy" onerror="this.remove()">`
        : '';
      const links = (t.links || []).map(l =>
        `<a href="${l.u}" target="_blank" rel="noopener noreferrer">↗ ${l.n}</a>`
      ).join('');
      return this.card('thinker-card', t.era, `
        <div class="content-card-image" style="background:${t.image}">
          ${img}
          <span class="era-badge">${this.eraLabel(t.era)}</span>
        </div>
        <div class="content-card-body">
          <h3>${this.pick(t,'title')}</h3>
          <p class="meta">${this.pick(t,'dates')}</p>
          <p>${this.pick(t,'summary')}</p>
          <div class="card-detail"><p>${this.pick(t,'detail')}</p></div>
          <button class="toggle-detail">${I18n.t('read_more')}</button>
          <div class="thinker-links">
            <span class="links-label">${I18n.t('read_more_online')}</span>
            ${links}
          </div>
        </div>`);
    }).join('');
  },

  concepts(mount) {
    mount.className = 'content-grid';
    mount.innerHTML = CONCEPTS.map(c => this.card('concept-card', c.era, `
      <div class="content-card-body">
        <span class="era-badge inline">${this.eraLabel(c.era)}</span>
        <h3>${this.pick(c,'title')}</h3>
        <p>${this.pick(c,'summary')}</p>
        <div class="card-detail"><p>${this.pick(c,'detail')}</p></div>
        <button class="toggle-detail">${I18n.t('read_more')}</button>
      </div>`)).join('');
  },

  quotes(mount) {
    mount.className = 'quote-grid';
    mount.innerHTML = QUOTES.map(q => `
      <blockquote class="quote-card" data-era="${q.era}">
        <span class="q-era-badge">${this.eraLabel(q.era)}</span>
        <p class="q-text">"${q[this.lang]}"</p>
        <footer><strong>${q.author}</strong> — <span class="q-src">${q.source}</span></footer>
      </blockquote>`).join('');
  },

  texts(mount) {
    mount.className = 'content-grid';
    mount.innerHTML = TEXTS.map(t => this.card('text-card', t.era, `
      <div class="content-card-body">
        <span class="era-badge inline">${this.eraLabel(t.era)}</span>
        <h3>${this.pick(t,'title')}</h3>
        <p class="meta">${t.author}</p>
        <p>${this.pick(t,'summary')}</p>
        <div class="card-detail"><p>${this.pick(t,'detail')}</p></div>
        <button class="toggle-detail">${I18n.t('read_more')}</button>
        ${t.source ? `<a class="resource-link" href="${t.source}" target="_blank" rel="noopener noreferrer">${I18n.t('open_source')} ↗</a>` : ''}
      </div>`)).join('');
  },

  exercises(mount) {
    mount.className = 'content-grid';
    mount.innerHTML = EXERCISES.map(e => this.card('exercise-card', e.era, `
      <div class="content-card-body">
        <h3>${this.pick(e,'title')}</h3>
        <p>${this.pick(e,'summary')}</p>
        <div class="card-detail"><p><strong>${I18n.t('label_purpose')}:</strong> ${this.pick(e,'detail')}</p></div>
        <button class="toggle-detail">${I18n.t('read_more')}</button>
      </div>`)).join('');
  },

  timeline(mount) {
    const L = this.lang;
    let html = '';

    // Render each era as a section
    TIMELINE.eras.forEach(era => {
      html += `
        <section class="timeline-era" data-era="${era.id === 'early' ? 'ancient' : era.id === 'middle' ? 'ancient' : 'roman'}">
          <div class="era-header">
            <span class="era-dates">${this.pick(era,'dates')}</span>
            <h2 class="era-title">${this.pick(era,'title')}</h2>
            <div class="era-meta">
              <span class="era-location">📍 ${this.pick(era,'location')}</span>
            </div>
            <p class="era-focus"><strong>${I18n.t('label_focus')}:</strong> ${this.pick(era,'focus')}</p>
            <p class="era-context">${this.pick(era,'context')}</p>
          </div>
          <div class="era-figures">
            ${era.figures.map(f => `
              <article class="figure-card">
                <div class="figure-head">
                  <h3>${this.pick(f,'name')}</h3>
                  <span class="figure-dates">${this.pick(f,'dates')}</span>
                </div>
                <p class="figure-bio">${this.pick(f,'bio')}</p>
              </article>
            `).join('')}
          </div>
        </section>
      `;
    });

    // Legacy section
    html += `
      <section class="timeline-era legacy-era" data-era="modern">
        <div class="era-header">
          <h2 class="era-title">${this.pick(TIMELINE.legacy,'title')}</h2>
          <p class="era-context">${this.pick(TIMELINE.legacy,'text')}</p>
        </div>
      </section>
    `;

    mount.className = 'timeline-page';
    mount.innerHTML = html;
  },
  
  tests(mount) {
    mount.className = 'test-container';
    const qs = TEST_BANK.map((q,i) => `
      <div class="test-question" data-q="${i}">
        <h3>${i+1}. ${this.pick(q,'q')}</h3>
        <div class="test-options">
          ${q.o.map((opt,j) => `
            <label class="test-option" data-q="${i}" data-o="${j}">
              <input type="radio" name="q${i}" value="${j}"><span>${opt[this.lang]}</span>
            </label>`).join('')}
        </div>
      </div>`).join('');
    mount.innerHTML = `
      <div class="test-progress" aria-label="Test overview">
        <strong>${TEST_BANK.length}</strong> ${I18n.t('test_questions')}
      </div>
      <div id="test-questions">${qs}</div>
      <button class="test-submit" id="test-submit">${I18n.t('submit_answers')}</button>
      <div class="test-result" id="test-result">
        <h2>${I18n.t('score_label')}</h2>
        <div class="score" id="test-score"></div>
        <p id="test-message"></p>
      </div>`;
    this.bindTests();
  },

  bindTests() {
    const answers = {};
    document.querySelectorAll('.test-option').forEach(opt => {
      opt.addEventListener('click', () => {
        const qi = opt.dataset.q, oi = +opt.dataset.o;
        document.querySelectorAll(`.test-option[data-q="${qi}"]`).forEach(o => o.classList.remove('selected'));
        opt.classList.add('selected');
        opt.querySelector('input').checked = true;
        answers[qi] = oi;
      });
    });
    const btn = document.getElementById('test-submit');
    if (btn) btn.addEventListener('click', () => {
      let score = 0;
      TEST_BANK.forEach((q,i) => {
        const sel = answers[i];
        document.querySelectorAll(`.test-option[data-q="${i}"]`).forEach((o,j) => {
          o.classList.remove('correct','wrong');
          if (j === q.c) o.classList.add('correct');
          else if (j === sel) o.classList.add('wrong');
        });
        if (sel === q.c) score++;
      });
      const total = TEST_BANK.length, pct = score/total*100;
      document.getElementById('test-score').textContent = `${score}/${total}`;
      const msg = pct>=80 ? I18n.t('msg_excellent') : pct>=60 ? I18n.t('msg_good') : I18n.t('msg_keep');
      document.getElementById('test-message').textContent = msg;
      const r = document.getElementById('test-result');
      r.classList.add('visible'); r.scrollIntoView({behavior:'smooth'});
    });
  },

  /* ---- era filter + search (called by main.js) ---- */
  eraLabel(e){ return {ancient:I18n.t('era_ancient'),roman:I18n.t('era_roman'),modern:I18n.t('era_modern')}[e]||e; },

  applyEra(era) {
    document.querySelectorAll('#content .content-card, #content .quote-card, #content .timeline-era')
      .forEach(c => {
        const show = era==='all' || !c.dataset.era || c.dataset.era===era;
        c.style.display = show ? '' : 'none';
      });
  },
  applySearch(q) {
    q = (q||'').toLowerCase();
    document.querySelectorAll('#content .content-card, #content .quote-card, #content .timeline-era')
      .forEach(c => { c.style.display = c.textContent.toLowerCase().includes(q) ? '' : 'none'; });
  }
};

document.addEventListener('DOMContentLoaded', () => Render.init());
