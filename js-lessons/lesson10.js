// ==========================================
// 1. THEME & SOUND PREFERENCES
// ==========================================
const body = document.body;
const themeBtn = document.getElementById('darkModeToggle');
const soundBtn = document.getElementById('soundToggle');
const savedTheme = localStorage.getItem('darkMode');
const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

function applyTheme(isDark) {
  body.classList.toggle('dark', isDark);
  if (themeBtn) {
    themeBtn.textContent = isDark ? '☀️' : '🌙';
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', isDark ? '#1e293b' : '#fef3c7');
  }
}
applyTheme(savedTheme === 'enabled' || (!savedTheme && systemDark));

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const nextDark = !body.classList.contains('dark');
    applyTheme(nextDark);
    localStorage.setItem('darkMode', nextDark ? 'enabled' : 'disabled');
  });
}

let soundEnabled = true;
if (soundBtn) {
  soundBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? '🔊' : '🔇';
    soundBtn.setAttribute('aria-label', soundEnabled ? 'Mute sound effects' : 'Unmute sound effects');
  });
}

// Lightweight Web Audio API Sound Effects (Zero external audio files)
let audioCtx = null;
function playTone(type) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.36);
      osc.start(now);
      osc.stop(now + 0.36);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(210, now);
      osc.frequency.linearRampToValueAtTime(155, now + 0.24);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    } else if (type === 'tap') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    } else if (type === 'complete') {
      osc.type = 'triangle';
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        osc.frequency.setValueAtTime(freq, now + idx * 0.11);
      });
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.55);
    }
  } catch (e) {
    // Ignore audio restrictions if blocked
  }
}

// ==========================================
// 2. CURRICULUM STEPS (LESSON 10: SELECTING & MODIFYING ELEMENTS)
// ==========================================
const LESSON_STEPS = [
  {
    id: 'teach-1',
    type: 'teach',
    badge: 'Concept 1 of 4',
    title: 'Precision Selection & Traversal',
    html: `
      <p class="step-body">
        Beyond <code>querySelector</code>, you can scope lookups inside a container, walk up to ancestors with <strong><code>closest()</code></strong>, and find unique IDs fast.
      </p>
      <div class="selector-strip" aria-label="Common DOM Selection Methods">
        <div class="sel-chip-card">
          <div class="sel-code">#id</div>
          <span class="sel-note"><code>getElementById("nav")</code> — fastest single ID lookup.</span>
        </div>
        <div class="sel-chip-card">
          <div class="sel-code">scoped</div>
          <span class="sel-note"><code>card.querySelector(".title")</code> — search only inside <code>card</code>.</span>
        </div>
        <div class="sel-chip-card">
          <div class="sel-code">ancestors</div>
          <span class="sel-note"><code>target.closest("li")</code> — nearest matching parent/self.</span>
        </div>
      </div>
    `
  },
  {
    id: 'q-1',
    type: 'mcq',
    title: 'Which method finds the nearest matching ancestor (or the element itself)?',
    prompt: 'Great for event delegation inside nested cards:',
    options: [
      { text: '<code>el.closest(".item")</code>', correct: true },
      { text: '<code>el.parentClass(".item")</code>', correct: false },
      { text: '<code>el.queryParent(".item")</code>', correct: false }
    ],
    correctFeedback: 'Spot on! closest() walks up the DOM tree and returns the first matching ancestor or el itself.',
    wrongFeedback: 'Not quite! Use el.closest(".item") to find the nearest matching ancestor or self.'
  },
  {
    id: 'teach-2',
    type: 'teach',
    badge: 'Concept 2 of 4',
    title: 'Attributes, Properties & data-*',
    html: `
      <p class="step-body">
        HTML attributes live in markup; DOM properties reflect live state. Use <strong><code>dataset</code></strong> for custom <code>data-*</code> attributes and <code>setAttribute</code> / <code>removeAttribute</code> for ARIA &amp; HTML attributes.
      </p>
      <div class="anatomy-wrap" aria-label="data-* Dataset Mapping">
        <div class="anatomy-part part-open">
          <span class="anatomy-code">data-user-id="7"</span>
          <span class="anatomy-label">HTML Attribute</span>
        </div>
        <div class="anatomy-part part-text">
          <span class="anatomy-code">⇄</span>
          <span class="anatomy-label">camelCase</span>
        </div>
        <div class="anatomy-part part-close">
          <span class="anatomy-code">el.dataset.userId</span>
          <span class="anatomy-label">JS Property ("7")</span>
        </div>
      </div>
      <p class="step-body" style="margin-top: 14px; margin-bottom: 0;">
        Form controls like <code>input.value</code> and <code>checkbox.checked</code> should be read/written as properties, not stale attributes.
      </p>
    `
  },
  {
    id: 'q-2',
    type: 'builder',
    title: 'Read a kebab-case data attribute',
    prompt: 'Tap the tokens in order to read <code>data-plan-tier</code> from <code>card</code>:',
    tokens: ['planTier', 'card.dataset.', ''],
    answer: ['card.dataset.', 'planTier', ''],
    correctFeedback: 'Clean code! dataset converts data-plan-tier to camelCase planTier.',
    wrongFeedback: 'Start with card.dataset., add planTier, and leave the extra token out.'
  },
  {
    id: 'teach-3',
    type: 'teach',
    badge: 'Concept 3 of 4',
    title: 'Styles, CSS Variables & Layout Reads',
    html: `
      <p class="step-body">
        Keep visual rules in CSS classes whenever possible. When you do set inline styles, use <strong><code>style.setProperty()</code></strong> for CSS custom properties.
      </p>
      <pre class="code-block"><span class="tok-attr">const</span> meter = document.querySelector(<span class="tok-str">".meter"</span>);
meter.style.setProperty(<span class="tok-str">"--fill"</span>, <span class="tok-str">"75%"</span>);
meter.classList.replace(<span class="tok-str">"is-loading"</span>, <span class="tok-str">"is-ready"</span>);
<span class="tok-attr">const</span> rect = meter.getBoundingClientRect(); <span class="tok-comm">// width, height, top</span></pre>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">classList.replace</div>
          <p>Swaps one state class for another in a single atomic call.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">CSS Variables</div>
          <p>Drive dynamic progress widths or themes without scattering inline rules.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-3',
    type: 'mcq',
    title: 'How do you update a CSS custom property like --progress on an element?',
    prompt: 'Pick the standard DOM API:',
    options: [
      { text: '<code>el.style.setProperty("--progress", "60%")</code>', correct: true },
      { text: '<code>el.dataset.progress = "60%"</code>', correct: false },
      { text: '<code>el.setCssVar("--progress", "60%")</code>', correct: false }
    ],
    correctFeedback: 'You got it! style.setProperty("--progress", "60%") updates custom properties cleanly.',
    wrongFeedback: 'CSS custom properties are modified via el.style.setProperty("--name", value).'
  },
  {
    id: 'teach-4',
    type: 'teach',
    badge: 'Concept 4 of 4',
    title: 'Inserting, Moving & Removing Nodes',
    html: `
      <p class="step-body">
        DOM nodes can only exist in <strong>one place</strong> at a time—appending an existing node moves it. Use <code>prepend</code>, <code>before</code>, <code>replaceWith</code>, or <code>remove()</code>.
      </p>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">prepend / append</div>
          <p>Insert nodes or text at the start or end of a parent.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">replaceWith</div>
          <p>Swap an old element out for a fresh node or fragment.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">remove()</div>
          <p>Detaches an element directly without needing <code>parentNode</code>.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-4',
    type: 'mcq',
    title: 'What happens if you call parent.append(existingChild)?',
    prompt: 'existingChild is already inside parent:',
    options: [
      { text: 'It <strong>moves</strong> <code>existingChild</code> to the end of <code>parent</code> (no duplicate)', correct: true },
      { text: 'It clones a second copy inside <code>parent</code>', correct: false },
      { text: 'It throws a <code>HierarchyError</code>', correct: false }
    ],
    correctFeedback: 'Sharp eyes! Appending an existing DOM node relocates it instead of duplicating it.',
    wrongFeedback: 'DOM nodes aren’t duplicated by append()—calling it on an existing child moves it to the end.'
  },
  {
    id: 'q-5',
    type: 'blank',
    title: 'Final Challenge: Remove a stale banner',
    prompt: 'Complete the call to detach <code>banner</code> from the DOM:',
    codeBefore: 'const banner = document.querySelector(".promo-banner");\nbanner?.',
    codeAfter: '();',
    choices: ['remove', 'replaceWith', 'closest'],
    answer: 'remove',
    correctFeedback: 'Lesson mastered! banner?.remove() safely deletes the element if it exists.',
    wrongFeedback: 'Almost! Call remove() to detach the element directly from the DOM.'
  }
];

// ==========================================
// 3. DUOLINGO SPACED-REPETITION ENGINE STATE
// ==========================================
let queue = [];
let masteredIds = new Set();
let totalAttempts = 0;
let correctAttempts = 0;

let stepStatus = 'idle';
let selectedOptionIdx = null;
let builderSelected = [];
let blankSelected = null;

const stageWrap = document.getElementById('stageWrap');
const bottomDock = document.getElementById('bottomDock');
const feedbackIcon = document.getElementById('feedbackIcon');
const feedbackTitle = document.getElementById('feedbackTitle');
const feedbackDetail = document.getElementById('feedbackDetail');
const primaryActionBtn = document.getElementById('primaryActionBtn');
const progressFill = document.getElementById('progressFill');
const progressLabel = document.getElementById('progressLabel');

function initLesson() {
  queue = LESSON_STEPS.map(step => ({ ...step, isReview: false }));
  masteredIds = new Set();
  totalAttempts = 0;
  correctAttempts = 0;
  renderCurrentStep();
}

function updateProgress() {
  const totalUnique = LESSON_STEPS.length;
  const pct = Math.round((masteredIds.size / totalUnique) * 100);
  if (progressFill) progressFill.style.width = `${pct}%`;
  if (progressLabel) progressLabel.textContent = `${pct}%`;
}

function setDockNeutral(title, detail, btnText, btnEnabled) {
  if (!bottomDock) return;
  bottomDock.className = 'bottom-dock';
  if (feedbackIcon) feedbackIcon.textContent = '💡';
  if (feedbackTitle) feedbackTitle.textContent = title;
  if (feedbackDetail) feedbackDetail.textContent = detail;
  if (primaryActionBtn) {
    primaryActionBtn.textContent = btnText;
    primaryActionBtn.disabled = !btnEnabled;
  }
}

function setDockResult(isCorrect, message) {
  if (!bottomDock) return;
  bottomDock.className = `bottom-dock ${isCorrect ? 'state-correct' : 'state-wrong'}`;
  if (feedbackIcon) feedbackIcon.textContent = isCorrect ? '🎉' : '🔁';
  if (feedbackTitle) {
    feedbackTitle.textContent = isCorrect
      ? 'Spot on!'
      : 'Not quite — we’ll bring this one back!';
  }
  if (feedbackDetail) feedbackDetail.textContent = message;
  if (primaryActionBtn) {
    primaryActionBtn.textContent = isCorrect ? 'Continue' : 'Got it';
    primaryActionBtn.disabled = false;
  }
}

// ==========================================
// 4. RENDERING CURRENT STEP
// ==========================================
function renderCurrentStep() {
  updateProgress();

  if (queue.length === 0) {
    renderCompletionScreen();
    return;
  }

  const step = queue[0];
  selectedOptionIdx = null;
  builderSelected = [];
  blankSelected = null;

  if (step.type === 'teach') {
    stepStatus = 'ready';
    stageWrap.innerHTML = `
      <article class="step-card card-enter">
        <div class="badge-row">
          <span class="step-badge badge-learn">📖 ${step.badge}</span>
        </div>
        <h1 class="step-title">${step.title}</h1>
        ${step.html}
      </article>
    `;
    setDockNeutral('Take a quick look', 'Read through this concept, then tap Continue to practice.', 'Continue', true);
    return;
  }

  stepStatus = 'idle';
  const reviewBadge = step.isReview
    ? `<span class="step-badge badge-review">🔁 Reviewing Missed Question</span>`
    : '';

  if (step.type === 'mcq') {
    const letters = ['A', 'B', 'C', 'D'];
    const optionsHtml = step.options.map((opt, idx) => `
      <button type="button" class="option-btn" data-idx="${idx}">
        <span class="option-key">${letters[idx]}</span>
        <span class="option-text">${opt.text}</span>
      </button>
    `).join('');

    stageWrap.innerHTML = `
      <article class="step-card card-enter" id="activeCard">
        <div class="badge-row">
          <span class="step-badge badge-practice">✍️ Quick Check</span>
          ${reviewBadge}
        </div>
        <h1 class="step-title">${step.title}</h1>
        <p class="step-body">${step.prompt}</p>
        <div class="options-list" id="optionsList">${optionsHtml}</div>
      </article>
    `;

    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (stepStatus.startsWith('checked')) return;
        playTone('tap');
        selectedOptionIdx = Number(btn.dataset.idx);
        document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        stepStatus = 'ready';
        primaryActionBtn.disabled = false;
      });
    });

    setDockNeutral('Select an answer', 'Pick the option that best answers the question.', 'Check Answer', false);
  }

  if (step.type === 'builder') {
    const bankTokens = step.tokens.filter(t => t !== '');
    const bankHtml = bankTokens.map((tok, idx) => `
      <button type="button" class="token-chip" data-bank-idx="${idx}">${escapeHtml(tok)}</button>
    `).join('');

    stageWrap.innerHTML = `
      <article class="step-card card-enter" id="activeCard">
        <div class="badge-row">
          <span class="step-badge badge-practice">🧩 Code Builder</span>
          ${reviewBadge}
        </div>
        <h1 class="step-title">${step.title}</h1>
        <p class="step-body">${step.prompt}</p>
        <div class="builder-tray" id="builderTray" aria-label="Your assembled code">
          <span class="tray-placeholder">Tap the blocks below to assemble your dataset lookup...</span>
        </div>
        <div class="token-bank" id="tokenBank">${bankHtml}</div>
      </article>
    `;

    const builderStep = { ...step, tokens: bankTokens, answer: step.answer.filter(t => t !== '') };

    document.querySelectorAll('#tokenBank .token-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        if (stepStatus.startsWith('checked')) return;
        const bankIdx = Number(chip.dataset.bankIdx);
        if (builderSelected.includes(bankIdx)) return;
        playTone('tap');
        builderSelected.push(bankIdx);
        syncBuilderUI(builderStep);
      });
    });

    setDockNeutral('Assemble the lookup', 'Tap tokens to add them; tap a placed token to remove it.', 'Check Answer', false);
  }

  if (step.type === 'blank') {
    const choicesHtml = step.choices.map((choice, idx) => `
      <button type="button" class="token-chip" data-choice-idx="${idx}">${escapeHtml(choice)}</button>
    `).join('');

    stageWrap.innerHTML = `
      <article class="step-card card-enter" id="activeCard">
        <div class="badge-row">
          <span class="step-badge badge-practice">⚡ Fill in the Blank</span>
          ${reviewBadge}
        </div>
        <h1 class="step-title">${step.title}</h1>
        <p class="step-body">${step.prompt}</p>
        <pre class="blank-editor">${escapeHtml(step.codeBefore)}<span class="blank-slot" id="blankSlot">?</span>${escapeHtml(step.codeAfter)}</pre>
        <div class="blank-choices" id="blankChoices">${choicesHtml}</div>
      </article>
    `;

    document.querySelectorAll('#blankChoices .token-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        if (stepStatus.startsWith('checked')) return;
        playTone('tap');
        blankSelected = step.choices[Number(chip.dataset.choiceIdx)];
        document.querySelectorAll('#blankChoices .token-chip').forEach(c => c.classList.remove('in-tray'));
        chip.classList.add('in-tray');

        const slot = document.getElementById('blankSlot');
        slot.textContent = blankSelected;
        slot.classList.add('filled');

        stepStatus = 'ready';
        primaryActionBtn.disabled = false;
      });
    });

    setDockNeutral('Complete the cleanup', 'Choose the missing DOM method from the options below.', 'Check Answer', false);
  }
}

function syncBuilderUI(step) {
  const tray = document.getElementById('builderTray');
  const bankChips = document.querySelectorAll('#tokenBank .token-chip');

  bankChips.forEach(chip => {
    const idx = Number(chip.dataset.bankIdx);
    chip.classList.toggle('used', builderSelected.includes(idx));
  });

  if (builderSelected.length === 0) {
    tray.classList.remove('has-tokens');
    tray.innerHTML = `<span class="tray-placeholder">Tap the blocks below to assemble your dataset lookup...</span>`;
    stepStatus = 'idle';
    primaryActionBtn.disabled = true;
  } else {
    tray.classList.add('has-tokens');
    tray.innerHTML = builderSelected.map((bankIdx, pos) => `
      <button type="button" class="token-chip in-tray" data-pos="${pos}">${escapeHtml(step.tokens[bankIdx])}</button>
    `).join('');

    tray.querySelectorAll('.token-chip').forEach(placed => {
      placed.addEventListener('click', () => {
        if (stepStatus.startsWith('checked')) return;
        playTone('tap');
        const pos = Number(placed.dataset.pos);
        builderSelected.splice(pos, 1);
        syncBuilderUI(step);
      });
    });

    stepStatus = 'ready';
    primaryActionBtn.disabled = false;
  }
}

// ==========================================
// 5. ANSWER CHECKING & SPACED-REPETITION QUEUE
// ==========================================
if (primaryActionBtn) {
  primaryActionBtn.addEventListener('click', () => {
    if (queue.length === 0) return;
    const current = queue[0];

    if (current.type === 'teach') {
      playTone('tap');
      masteredIds.add(current.id);
      queue.shift();
      renderCurrentStep();
      return;
    }

    if (stepStatus === 'ready') {
      evaluateQuestion(current);
      return;
    }

    if (stepStatus === 'checked-correct') {
      masteredIds.add(current.id);
      queue.shift();
      renderCurrentStep();
    } else if (stepStatus === 'checked-wrong') {
      const missedStep = { ...queue.shift(), isReview: true };
      const insertIndex = Math.min(2, queue.length);
      queue.splice(insertIndex, 0, missedStep);
      renderCurrentStep();
    }
  });
}

function evaluateQuestion(step) {
  let isCorrect = false;
  totalAttempts++;

  if (step.type === 'mcq') {
    isCorrect = Boolean(step.options[selectedOptionIdx]?.correct);
    document.querySelectorAll('.option-btn').forEach((btn, idx) => {
      btn.disabled = true;
      if (step.options[idx].correct) {
        btn.classList.add('is-correct');
      } else if (idx === selectedOptionIdx && !isCorrect) {
        btn.classList.add('is-wrong');
      }
    });
  } else if (step.type === 'builder') {
    const bankTokens = step.tokens.filter(t => t !== '');
    const expected = step.answer.filter(t => t !== '');
    const userSequence = builderSelected.map(idx => bankTokens[idx]);
    isCorrect = JSON.stringify(userSequence) === JSON.stringify(expected);
    document.querySelectorAll('.token-chip').forEach(c => c.disabled = true);
  } else if (step.type === 'blank') {
    isCorrect = blankSelected === step.answer;
    document.querySelectorAll('.token-chip').forEach(c => c.disabled = true);
  }

  if (isCorrect) {
    stepStatus = 'checked-correct';
    correctAttempts++;
    playTone('correct');
    setDockResult(true, step.correctFeedback);
    const nextPct = Math.round(((masteredIds.size + 1) / LESSON_STEPS.length) * 100);
    if (progressFill) progressFill.style.width = `${nextPct}%`;
    if (progressLabel) progressLabel.textContent = `${nextPct}%`;
  } else {
    stepStatus = 'checked-wrong';
    playTone('wrong');
    const card = document.getElementById('activeCard');
    if (card) {
      card.classList.remove('shake-card');
      void card.offsetWidth;
      card.classList.add('shake-card');
    }
    setDockResult(false, step.wrongFeedback);
  }
}

// ==========================================
// 6. LESSON COMPLETION SCREEN
// ==========================================
function renderCompletionScreen() {
  localStorage.setItem('jsLesson10Done', 'true');
  playTone('complete');
  if (bottomDock) bottomDock.style.display = 'none';

  const accuracy = totalAttempts > 0
    ? Math.round((correctAttempts / totalAttempts) * 100)
    : 100;

  stageWrap.innerHTML = `
    <section class="complete-card card-enter">
      <div class="trophy-circle" aria-hidden="true">🏆</div>
      <span class="step-badge badge-learn">Lesson 10 Complete</span>
      <h1 class="step-title" style="margin-top: 12px;">Element Selection &amp; Mutation Mastered!</h1>
      <p class="step-body" style="max-width: 500px; margin-inline: auto;">
        You can scope queries, walk ancestors with <code>closest()</code>, read <code>dataset</code> attributes, update CSS variables, and move or remove nodes safely.
      </p>

      <div class="complete-stats">
        <div class="c-stat">
          <div class="c-stat-val">${accuracy}%</div>
          <div class="c-stat-lbl">Accuracy</div>
        </div>
        <div class="c-stat">
          <div class="c-stat-val">5 / 5</div>
          <div class="c-stat-lbl">Challenges Cleared</div>
        </div>
      </div>

      <div class="complete-actions">
        <button type="button" class="btn-secondary" id="restartBtn">↻ Practice Again</button>
        <a href="../content.html" class="action-btn" style="text-decoration: none; display: inline-flex; align-items: center; justify-content: center;">Continue</a>
      </div>
    </section>
  `;

  document.getElementById('restartBtn').addEventListener('click', () => {
    if (bottomDock) bottomDock.style.display = '';
    initLesson();
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// Boot Lesson 10
initLesson();