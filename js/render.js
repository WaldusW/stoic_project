/* ============================================================
   render.js  —  Builds all page content from content.js
   ============================================================ */
const Render = {
  lang: 'en',

  /* ----------------------------------------------------------
     INIT
     ---------------------------------------------------------- */
  init() {
    this.lang = (window.I18n && I18n.currentLang) || 'en';
    const mount = document.getElementById('content');
    if (mount) this.render(mount.dataset.type);

    document.addEventListener('langchange', (e) => {
      this.lang = e.detail;
      const m = document.getElementById('content');
      if (m) this.render(m.dataset.type);
    });
  },

  /* ----------------------------------------------------------
     TRANSLATION HELPER
     ---------------------------------------------------------- */
  pick(obj, key) {
    if (!obj) return '';
    const value = obj[key];
    if (!value) return '';
    if (typeof value === 'string') return value;
    return value[this.lang] || value.en || '';
  },

  eraLabel(e) {
    return {
      ancient: I18n.t('era_ancient'),
      roman: I18n.t('era_roman'),
      modern: I18n.t('era_modern')
    }[e] || e;
  },

  /* ----------------------------------------------------------
     ROUTER
     ---------------------------------------------------------- */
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
    else if (type === 'training') this.training(mount);
    else if (type === 'tests') this.tests(mount);
},

  /* ----------------------------------------------------------
     CARD SHELL
     ---------------------------------------------------------- */
  card(cls, era, bodyHTML) {
    return `<article class="content-card ${cls}" data-era="${era}">${bodyHTML}</article>`;
  },

  /* ============================================================
     THINKERS
     ============================================================ */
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

  /* ============================================================
     CONCEPTS
     ============================================================ */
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

  /* ============================================================
     QUOTES
     ============================================================ */
  quotes(mount) {
    mount.className = 'quote-grid';
    const L = this.lang;
    mount.innerHTML = QUOTES.map(q => `
      <blockquote class="quote-card" data-era="${q.era}">
        <span class="q-era-badge">${this.eraLabel(q.era)}</span>
        <p class="q-text">"${q[L]}"</p>
        <footer><strong>${q.author}</strong> — <span class="q-src">${q.source}</span></footer>
      </blockquote>`).join('');
  },

  /* ============================================================
     TEXTS
     ============================================================ */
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
      </div>`)).join('');
  },

  /* ============================================================
     EXERCISES
     ============================================================ */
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

  /* ============================================================
     TIMELINE (rich era sections)
     ============================================================ */
  timeline(mount) {
    const L = this.lang;
    let html = '';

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

  /* ============================================================
     TESTS — quiz selector + loader
     ============================================================ */
  tests(mount) {
    mount.className = 'test-container';
    mount.innerHTML = `
      <div class="quiz-selector" id="quiz-selector">
        <h2 class="quiz-selector-title">${I18n.t('choose_quiz')}</h2>
        <p class="quiz-selector-subtitle">${I18n.t('choose_quiz_subtitle')}</p>
        <div class="quiz-cards">
          <button class="quiz-card" data-quiz="modern">
            <div class="quiz-card-icon">🌍</div>
            <h3>${I18n.t('modern_quiz_title')}</h3>
            <p>${I18n.t('modern_quiz_desc')}</p>
            <span class="quiz-card-count">40 ${I18n.t('questions')}</span>
          </button>
          <button class="quiz-card" data-quiz="mastery">
            <div class="quiz-card-icon">🏛️</div>
            <h3>${I18n.t('mastery_quiz_title')}</h3>
            <p>${I18n.t('mastery_quiz_desc')}</p>
            <span class="quiz-card-count">40 ${I18n.t('questions')}</span>
          </button>
        </div>
      </div>
      <div id="quiz-area" style="display:none;"></div>
    `;
    this.bindQuizSelector();
  },

  bindQuizSelector() {
    document.querySelectorAll('.quiz-card').forEach(card => {
      card.addEventListener('click', () => {
        const quizType = card.dataset.quiz;
        this.loadQuiz(quizType);
      });
    });
  },

  loadQuiz(quizType) {
    const bank = quizType === 'modern' ? MODERN_QUIZ : MASTERY_QUIZ;
    const selector = document.getElementById('quiz-selector');
    const area = document.getElementById('quiz-area');
    if (!selector || !area) return;

    selector.style.display = 'none';
    area.style.display = 'block';

    const L = this.lang;
    const totalQ = bank.length;
    const infoLine = `<p class="test-info">${I18n.t('test_info').replace('{n}', totalQ)}</p>`;
    const backBtn = `<button class="quiz-back-btn" id="quiz-back">← ${I18n.t('back_to_selection')}</button>`;

    const qs = bank.map((q, i) => `
      <div class="test-question" data-q="${i}">
        <h3>${i + 1}. ${this.pick(q, 'q')}</h3>
        <div class="test-options">
          ${q.o.map((opt, j) => `
            <label class="test-option" data-q="${i}" data-o="${j}">
              <input type="radio" name="q${i}" value="${j}"><span>${opt[L]}</span>
            </label>`).join('')}
        </div>
      </div>`).join('');

    area.innerHTML = `
      ${backBtn}
      ${infoLine}
      <div id="test-questions">${qs}</div>
      <button class="test-submit" id="test-submit">${I18n.t('submit_answers')}</button>
      <div class="test-result" id="test-result"></div>
    `;

    this.bindTests(bank);

    document.getElementById('quiz-back').addEventListener('click', () => {
      area.style.display = 'none';
      selector.style.display = '';
    });
  },

  /* ============================================================
     TEST GRADING + RESULTS TABLE + CHART + ADVICE
     ============================================================ */
  bindTests(bank) {
    const answers = {};
    const L = this.lang;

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
    if (!btn) return;

    btn.addEventListener('click', () => {
      let score = 0;
      const total = bank.length;
      const results = [];

      bank.forEach((q, i) => {
        const sel = answers[i];
        const isCorrect = sel === q.c;
        if (isCorrect) score++;

        results.push({
          index: i,
          question: this.pick(q, 'q'),
          selected: sel !== undefined ? q.o[sel][L] : I18n.t('no_answer'),
          correct: q.o[q.c][L],
          isCorrect,
          era: q.era || 'modern'
        });

        document.querySelectorAll(`.test-option[data-q="${i}"]`).forEach((o, j) => {
          o.classList.remove('correct', 'wrong');
          o.style.pointerEvents = 'none';
          if (j === q.c) o.classList.add('correct');
          else if (j === sel && !isCorrect) o.classList.add('wrong');
        });
      });

      const pct = Math.round((score / total) * 100);
      const wrongPct = 100 - pct;
      const passed = pct >= 70;

      const msgKey = pct >= 80 ? 'msg_excellent' : pct >= 70 ? 'msg_good' : 'msg_keep';
      const msg = I18n.t(msgKey);

      const adviceHTML = passed
        ? `<p class="advice-text advice-pass">${I18n.t('advice_pass')}</p>`
        : `<div class="advice-box">
            <p class="advice-text advice-fail">${I18n.t('advice_fail')}</p>
            <h4 class="advice-title">${I18n.t('recommended_reading')}</h4>
            <ul class="advice-links">
              <li><a href="thinkers.html" target="_blank">↗ ${I18n.t('nav_thinkers')}</a></li>
              <li><a href="concepts.html" target="_blank">↗ ${I18n.t('nav_concepts')}</a></li>
              <li><a href="timeline.html" target="_blank">↗ ${I18n.t('nav_timeline')}</a></li>
              <li><a href="texts.html" target="_blank">↗ ${I18n.t('nav_texts')}</a></li>
              <li><a href="quotes.html" target="_blank">↗ ${I18n.t('nav_quotes')}</a></li>
            </ul>
          </div>`;

      const tableRows = results.map(r => `
        <tr class="${r.isCorrect ? 'row-correct' : 'row-wrong'}">
          <td class="col-num">${r.index + 1}</td>
          <td class="col-status">${r.isCorrect ? '✓' : '✗'}</td>
          <td class="col-question">${r.question}</td>
          <td class="col-your">${r.selected}</td>
          <td class="col-correct">${r.correct}</td>
        </tr>
      `).join('');

      const resultHTML = `
        <div class="result-panel">
          <div class="result-header">
            <h2>${I18n.t('score_label')}</h2>
            <div class="score-display">
              <span class="score-big">${score}/${total}</span>
              <span class="score-pct">${pct}%</span>
            </div>
          </div>

          <div class="result-chart">
            <div class="chart-bar-container">
              <div class="chart-bar chart-correct" style="width: ${pct}%">
                <span class="chart-label">${I18n.t('chart_correct')}: ${pct}%</span>
              </div>
              <div class="chart-bar chart-wrong" style="width: ${wrongPct}%">
                <span class="chart-label">${I18n.t('chart_wrong')}: ${wrongPct}%</span>
              </div>
            </div>
            <div class="chart-legend">
              <span class="legend-item"><span class="legend-dot correct"></span>${I18n.t('chart_correct')}</span>
              <span class="legend-item"><span class="legend-dot wrong"></span>${I18n.t('chart_wrong')}</span>
            </div>
          </div>

          <p class="result-message">${msg}</p>
          ${adviceHTML}

          <div class="results-table-wrapper">
            <h3 class="table-title">${I18n.t('detailed_results')}</h3>
            <table class="results-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th></th>
                  <th>${I18n.t('col_question')}</th>
                  <th>${I18n.t('col_your_answer')}</th>
                  <th>${I18n.t('col_correct_answer')}</th>
                </tr>
              </thead>
              <tbody>${tableRows}</tbody>
            </table>
          </div>

          <button class="quiz-retry-btn" id="quiz-retry">↻ ${I18n.t('retry_quiz')}</button>
          <button class="quiz-back-btn" id="quiz-back" style="margin-left:12px;">← ${I18n.t('back_to_selection')}</button>
        </div>
      `;

      const submitBtn = document.getElementById('test-submit');
      const resultDiv = document.getElementById('test-result');
      if (submitBtn) submitBtn.style.display = 'none';
      if (resultDiv) {
        resultDiv.innerHTML = resultHTML;
        resultDiv.classList.add('visible');
        resultDiv.scrollIntoView({ behavior: 'smooth' });
      }

      const retryBtn = document.getElementById('quiz-retry');
      if (retryBtn) {
        retryBtn.addEventListener('click', () => {
          document.querySelectorAll('.test-option').forEach(o => {
            o.classList.remove('correct', 'wrong', 'selected');
            o.style.pointerEvents = '';
            o.querySelector('input').checked = false;
          });
          Object.keys(answers).forEach(k => delete answers[k]);
          if (submitBtn) submitBtn.style.display = '';
          if (resultDiv) {
            resultDiv.classList.remove('visible');
            resultDiv.innerHTML = '';
          }
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }

      const backBtn = document.getElementById('quiz-back');
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          const area = document.getElementById('quiz-area');
          const selector = document.getElementById('quiz-selector');
          if (area) area.style.display = 'none';
          if (selector) selector.style.display = '';
          if (submitBtn) submitBtn.style.display = '';
          if (resultDiv) {
            resultDiv.classList.remove('visible');
            resultDiv.innerHTML = '';
          }
        });
      }
    });
  },
  /* ============================================================
     TRAINING PLAN PAGE
     ============================================================ */
  training(mount) {
    const L = this.lang;
    const p = TRAINING_PLAN;

    // --- Introduction ---
    let html = `
      <section class="tp-intro">
        <h1>${this.pick(p.intro, 'title')}</h1>
        <p>${this.pick(p.intro, 'p1')}</p>
        <p>${this.pick(p.intro, 'p2')}</p>
      </section>
    `;

    // --- Domains Table ---
    html += `
      <section class="tp-section">
        <h2>${this.pick(p.domains, 'title')}</h2>
        <p class="tp-subtitle">${this.pick(p.domains, 'subtitle')}</p>
        <div class="tp-table-wrapper">
          <table class="tp-table">
            <thead>
              <tr>
                ${p.domains.headers[L].map(h => `<th>${h}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${p.domains.rows.map(r => `
                <tr>
                  <td class="tp-domain"><strong>${this.pick(r, 'domain')}</strong></td>
                  <td>${this.pick(r, 'value')}</td>
                  <td class="tp-concepts">${this.pick(r, 'concepts')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    // --- Clarifications ---
    html += `
      <section class="tp-section">
        <h2>${this.pick(p.clarifications, 'title')}</h2>
        <p class="tp-subtitle">${this.pick(p.clarifications, 'subtitle')}</p>
        <div class="tp-clarifications">
          ${p.clarifications.items.map(item => `
            <div class="tp-clarification-card">
              <div class="tp-letter">${item.letter}</div>
              <h3>${this.pick(item, 'title')}</h3>
              <div class="tp-clar-block">
                <strong>${L === 'uk' ? 'Обмеження:' : 'The Limitation:'}</strong>
                <p>${this.pick(item, 'limitation')}</p>
              </div>
              <div class="tp-clar-block">
                <strong>${L === 'uk' ? 'Ризик:' : 'The Risk:'}</strong>
                <p>${this.pick(item, 'risk')}</p>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;

    // --- 4-Week Training ---
    html += `
      <section class="tp-section">
        <h2>${this.pick(p.training, 'title')}</h2>
        <p class="tp-subtitle">${this.pick(p.training, 'subtitle')}</p>

        <div class="tp-daily">
          <h3>${this.pick(p.training.daily, 'title')}</h3>
          <div class="tp-daily-items">
            ${p.training.daily.items.map((item, i) => `
              <div class="tp-daily-item">
                <div class="tp-daily-num">${i + 1}</div>
                <div>
                  <h4>${this.pick(item, 'title')}</h4>
                  <p>${this.pick(item, 'text')}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="tp-weeks">
          ${p.training.weeks.map(w => `
            <div class="tp-week-card">
              <div class="tp-week-header">
                <span class="tp-week-num">${L === 'uk' ? 'Тиждень' : 'Week'} ${w.num}</span>
                <h3>${this.pick(w, 'title')}</h3>
              </div>
              <div class="tp-week-body">
                <div class="tp-week-row">
                  <strong>${L === 'uk' ? 'Цільові сфери:' : 'Target Specialties:'}</strong>
                  <span>${this.pick(w, 'target')}</span>
                </div>
                <div class="tp-week-row">
                  <strong>${L === 'uk' ? 'Основна мета:' : 'Core Objective:'}</strong>
                  <span>${this.pick(w, 'objective')}</span>
                </div>
                <div class="tp-week-row">
                  <strong>${L === 'uk' ? 'Щоденна вправа:' : 'Daily Drill:'}</strong>
                  <span>${this.pick(w, 'drill')}</span>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>
    `;

    // --- Complementary Table ---
    html += `
      <section class="tp-section">
        <h2>${this.pick(p.complementary, 'title')}</h2>
        <p class="tp-subtitle">${this.pick(p.complementary, 'subtitle')}</p>
        <div class="tp-table-wrapper">
          <table class="tp-table">
            <thead>
              <tr>
                ${p.complementary.headers[L].map(h => `<th>${h}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${p.complementary.rows.map(r => `
                <tr>
                  <td class="tp-domain"><strong>${this.pick(r, 'domain')}</strong></td>
                  <td>${this.pick(r, 'discipline')}</td>
                  <td>${this.pick(r, 'protocol')}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    // --- Sources ---
    html += `
      <section class="tp-section tp-sources">
        <h2>${this.pick(p.sources, 'title')}</h2>
        ${p.sources.sections.map(s => `
          <div class="tp-source-group">
            <h3>${this.pick(s, 'title')}</h3>
            <ul class="tp-source-list">
              ${s.items.map(item => `
                <li>
                  <a href="${item.link}" target="_blank" rel="noopener noreferrer">
                    <strong>${this.pick(item, 'title')}</strong> ↗
                  </a>
                  <p>${this.pick(item, 'desc')}</p>
                </li>
              `).join('')}
            </ul>
          </div>
        `).join('')}
      </section>
    `;

    mount.className = 'training-page';
    mount.innerHTML = html;
  },
  /* ============================================================
     ERA FILTER & SEARCH (called by main.js)
     ============================================================ */
  applyEra(era) {
    document.querySelectorAll('#content .content-card, #content .quote-card, #content .timeline-item')
      .forEach(c => {
        const show = era === 'all' || !c.dataset.era || c.dataset.era === era;
        c.style.display = show ? '' : 'none';
      });
  },

  applySearch(q) {
    q = (q || '').toLowerCase();
    document.querySelectorAll('#content .content-card, #content .quote-card, #content .timeline-item')
      .forEach(c => {
        c.style.display = c.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
  }
};

document.addEventListener('DOMContentLoaded', () => Render.init());