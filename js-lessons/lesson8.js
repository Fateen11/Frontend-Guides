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
      osc.frequency.setValueAtTime(523.25, now);        // C5
      osc.frequency.setValueAtTime(659.25, now + 0.09); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.18); // G5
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
// 2. CURRICULUM STEPS (LESSON 8: FUNCTIONS)
// ==========================================
const LESSON_STEPS = [
  {
    id: 'teach-1',
    type: 'teach',
    badge: 'Concept 1 of 4',
    title: 'Declarations, Parameters & Return Values',
    html: `
      <p class="step-body">
        Functions package reusable logic. <strong>Parameters</strong> are the placeholders in the definition; <strong>arguments</strong> are the values passed when calling it.
      </p>
      <pre class="code-block"><span class="tok-tag">function</span> <span class="tok-attr">add</span>(a, b) {
  <span class="tok-tag">return</span> a + b;
}

<span class="tok-tag">const</span> total = add(<span class="tok-attr">3</span>, <span class="tok-attr">4</span>); <span class="tok-comm">// 7</span></pre>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">Implicit undefined</div>
          <p>A function with no <code>return</code> statement evaluates to <code>undefined</code>.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">Default Params</div>
          <p><code>function greet(name = "friend")</code> kicks in for <code>undefined</code>.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-1',
    type: 'mcq',
    title: 'What does a function return without a return statement?',
    prompt: 'function logHi() { console.log("hi"); } const res = logHi();',
    options: [
      { text: '<code>undefined</code>', correct: true },
      { text: '<code>null</code>', correct: false },
      { text: '<code>"hi"</code>', correct: false }
    ],
    correctFeedback: 'Spot on! Functions without an explicit return value always evaluate to undefined.',
    wrongFeedback: 'Not quite! Logging to the console is a side effect; without return, the result is undefined.'
  },
  {
    id: 'teach-2',
    type: 'teach',
    badge: 'Concept 2 of 4',
    title: 'Arrow Functions & Concise Returns',
    html: `
      <p class="step-body">
        Arrow functions offer compact syntax and are great for callbacks. Single-expression bodies return implicitly without braces.
      </p>
      <div class="anatomy-wrap" aria-label="Arrow Function Anatomy">
        <div class="anatomy-part part-open">
          <span class="anatomy-code">(x)</span>
          <span class="anatomy-label">Parameters</span>
        </div>
        <div class="anatomy-part part-text">
          <span class="anatomy-code">=&gt;</span>
          <span class="anatomy-label">Arrow</span>
        </div>
        <div class="anatomy-part part-close">
          <span class="anatomy-code">x * 2</span>
          <span class="anatomy-label">Implicit Return</span>
        </div>
      </div>
      <p class="step-body" style="margin-top: 14px; margin-bottom: 0;">
        If you return an object literal implicitly, wrap it in parentheses: <code>(x) =&gt; ({ value: x })</code>.
      </p>
    `
  },
  {
    id: 'q-2',
    type: 'builder',
    title: 'Build a double arrow function',
    prompt: 'Tap the tokens in order to define <code>const double = n =&gt; n * 2;</code>:',
    tokens: ['n * 2;', 'const double = ', 'n => '],
    answer: ['const double = ', 'n => ', 'n * 2;'],
    correctFeedback: 'Clean code! Arrow syntax with an implicit return keeps short helpers crisp.',
    wrongFeedback: 'Start with const double = , add n => , and finish with n * 2;.'
  },
  {
    id: 'teach-3',
    type: 'teach',
    badge: 'Concept 3 of 4',
    title: 'Scope & Closures',
    html: `
      <p class="step-body">
        Variables declared with <code>let</code> or <code>const</code> inside a function are scoped to that function. A <strong>closure</strong> lets an inner function remember variables from its outer scope even after the outer call finishes.
      </p>
      <pre class="code-block"><span class="tok-tag">function</span> <span class="tok-attr">makeCounter</span>() {
  <span class="tok-tag">let</span> count = <span class="tok-attr">0</span>;
  <span class="tok-tag">return</span> () =&gt; ++count;
}
<span class="tok-tag">const</span> next = makeCounter();
next(); <span class="tok-comm">// 1</span>
next(); <span class="tok-comm">// 2</span></pre>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">Encapsulation</div>
          <p><code>count</code> stays private—callers can only increment it via <code>next()</code>.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">Hoisting Note</div>
          <p>Function declarations are hoisted; <code>const fn = () =&gt; {}</code> is not.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-3',
    type: 'mcq',
    title: 'What enables next() in makeCounter to keep incrementing count?',
    prompt: 'Think about lexical environment retention:',
    options: [
      { text: 'A <strong>closure</strong> preserving access to <code>count</code>', correct: true },
      { text: 'Copying <code>count</code> into <code>window</code> automatically', correct: false },
      { text: 'Re-running <code>makeCounter()</code> on every call', correct: false }
    ],
    correctFeedback: 'You got it! The returned arrow function closes over count from makeCounter’s scope.',
    wrongFeedback: 'Closures keep outer lexical variables alive for inner functions—without polluting globals.'
  },
  {
    id: 'teach-4',
    type: 'teach',
    badge: 'Concept 4 of 4',
    title: 'Higher-Order Functions & Rest Params',
    html: `
      <p class="step-body">
        Functions are first-class values: you can pass them as callbacks or return them. Use <strong>rest parameters (<code>...nums</code>)</strong> to accept a variable number of arguments as an array.
      </p>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">Callbacks</div>
          <p><code>[1, 2, 3].map(n =&gt; n * 2)</code> passes a function into <code>map</code>.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">Rest Args</div>
          <p><code>function sum(...nums)</code> gathers extra arguments into <code>nums</code>.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">Pure Functions</div>
          <p>Prefer functions that compute from inputs without mutating external state.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-4',
    type: 'mcq',
    title: 'What type is nums inside function sum(...nums)?',
    prompt: 'Rest parameters collect remaining arguments into:',
    options: [
      { text: 'A real <code>Array</code>', correct: true },
      { text: 'A plain object with numbered keys', correct: false },
      { text: 'A comma-separated string', correct: false }
    ],
    correctFeedback: 'Sharp eyes! Rest parameters produce a true Array, so you can use reduce, map, or length.',
    wrongFeedback: 'Unlike the legacy arguments object, rest parameters (...nums) are real Arrays.'
  },
  {
    id: 'q-5',
    type: 'blank',
    title: 'Final Challenge: Pass a callback to filter',
    prompt: 'Complete the call so <code>evens</code> keeps only even numbers:',
    codeBefore: 'const nums = [1, 2, 3, 4];\nconst evens = nums.',
    codeAfter: '(n => n % 2 === 0);',
    choices: ['filter', 'return', 'arguments'],
    answer: 'filter',
    correctFeedback: 'Lesson mastered! filter takes a predicate function and returns matching elements.',
    wrongFeedback: 'Almost! Use the array method filter to keep elements that match the condition.'
  }
];

// ==========================================
// 3. DUOLINGO SPACED-REPETITION ENGINE STATE
// ==========================================
let queue = [];
let masteredIds = new Set();
let totalAttempts = 0;
let correctAttempts = 0;

let stepStatus = 'idle'; // 'idle' | 'ready' | 'checked-correct' | 'checked-wrong'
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
    const bankHtml = step.tokens.map((tok, idx) => `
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
          <span class="tray-placeholder">Tap the blocks below to assemble your arrow function...</span>
        </div>
        <div class="token-bank" id="tokenBank">${bankHtml}</div>
      </article>
    `;

    document.querySelectorAll('#tokenBank .token-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        if (stepStatus.startsWith('checked')) return;
        const bankIdx = Number(chip.dataset.bankIdx);
        if (builderSelected.includes(bankIdx)) return;
        playTone('tap');
        builderSelected.push(bankIdx);
        syncBuilderUI(step);
      });
    });

    setDockNeutral('Assemble the function', 'Tap tokens to add them; tap a placed token to remove it.', 'Check Answer', false);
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

    setDockNeutral('Complete the call', 'Choose the missing array method from the options below.', 'Check Answer', false);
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
    tray.innerHTML = `<span class="tray-placeholder">Tap the blocks below to assemble your arrow function...</span>`;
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
    const userSequence = builderSelected.map(idx => step.tokens[idx]);
    isCorrect = JSON.stringify(userSequence) === JSON.stringify(step.answer);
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
  localStorage.setItem('jsLesson8Done', 'true');
  playTone('complete');
  if (bottomDock) bottomDock.style.display = 'none';

  const accuracy = totalAttempts > 0
    ? Math.round((correctAttempts / totalAttempts) * 100)
    : 100;

  stageWrap.innerHTML = `
    <section class="complete-card card-enter">
      <div class="trophy-circle" aria-hidden="true">🏆</div>
      <span class="step-badge badge-learn">Lesson 8 Complete</span>
      <h1 class="step-title" style="margin-top: 12px;">Functions Mastered!</h1>
      <p class="step-body" style="max-width: 500px; margin-inline: auto;">
        You can write declarations and arrow functions, understand closures and scope, and compose callbacks with rest parameters.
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

// Boot Lesson 8
initLesson();