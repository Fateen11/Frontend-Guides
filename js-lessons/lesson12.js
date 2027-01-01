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
// 2. CURRICULUM STEPS (LESSON 12: BASIC FORM VALIDATION)
// ==========================================
const LESSON_STEPS = [
  {
    id: 'teach-1',
    type: 'teach',
    badge: 'Concept 1 of 4',
    title: 'Native HTML Constraints & Constraint API',
    html: `
      <p class="step-body">
        Start with semantic HTML attributes (<code>required</code>, <code>type="email"</code>, <code>minlength</code>) before writing custom JS. Inspect validity in code with <strong><code>checkValidity()</code></strong> and <strong><code>validity</code></strong> flags.
      </p>
      <div class="guard-pipeline" aria-label="Form Validation Layers">
        <div class="guard-step">
          <span class="g-num">Layer 1</span>
          <div class="g-title">HTML Attributes</div>
          <p class="g-desc"><code>required</code>, <code>minlength</code>, <code>pattern</code></p>
        </div>
        <div class="guard-step">
          <span class="g-num">Layer 2</span>
          <div class="g-title">Client UX Feedback</div>
          <p class="g-desc">Trim values, highlight fields, announce errors</p>
        </div>
        <div class="guard-step">
          <span class="g-num">Layer 3</span>
          <div class="g-title">Server Authority</div>
          <p class="g-desc">Always re-validate &amp; authorize on the backend</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-1',
    type: 'mcq',
    title: 'Why can’t client-side validation be your only security check?',
    prompt: 'Think about how requests reach your server:',
    options: [
      { text: 'Users can bypass forms, edit DOM/JS, or call APIs directly—so the server must validate too', correct: true },
      { text: 'Browsers disable <code>required</code> attributes on mobile devices', correct: false },
      { text: 'JavaScript cannot read <code>input.value</code> before submit', correct: false }
    ],
    correctFeedback: 'Spot on! Client validation improves UX; server validation enforces trust and security.',
    wrongFeedback: 'Not quite! Client checks can be bypassed, so server-side validation is always required.'
  },
  {
    id: 'teach-2',
    type: 'teach',
    badge: 'Concept 2 of 4',
    title: 'Trimming, Guard Clauses & Error Messages',
    html: `
      <p class="step-body">
        Always <strong><code>.trim()</code></strong> text inputs so whitespace-only strings fail required checks, and pair inline error text with <code>aria-invalid</code> and <code>aria-describedby</code>.
      </p>
      <pre class="code-block"><span class="tok-attr">const</span> email = emailInput.value.trim();
<span class="tok-tag">if</span> (!email) {
  setError(emailInput, <span class="tok-str">"Please enter your email address."</span>);
  emailInput.focus();
  <span class="tok-tag">return</span>;
}</pre>
      <div class="anatomy-wrap" aria-label="Accessible Field Error Pair">
        <div class="anatomy-part part-open">
          <span class="anatomy-code">aria-invalid="true"</span>
          <span class="anatomy-label">Field State</span>
        </div>
        <div class="anatomy-part part-text">
          <span class="anatomy-code">aria-describedby</span>
          <span class="anatomy-label">Links Message</span>
        </div>
        <div class="anatomy-part part-close">
          <span class="anatomy-code">role="alert"</span>
          <span class="anatomy-label">Live Announcement</span>
        </div>
      </div>
    `
  },
  {
    id: 'q-2',
    type: 'builder',
    title: 'Reject whitespace-only names',
    prompt: 'Tap the tokens in order to check trimmed length:',
    tokens: ['.trim().length', 'nameInput.value', ' === 0'],
    answer: ['nameInput.value', '.trim().length', ' === 0'],
    correctFeedback: 'Clean code! Checking .trim().length === 0 catches spaces-only submissions.',
    wrongFeedback: 'Start with nameInput.value, add .trim().length, and finish with === 0.'
  },
  {
    id: 'teach-3',
    type: 'teach',
    badge: 'Concept 3 of 4',
    title: 'Custom Validation Messages & reportValidity',
    html: `
      <p class="step-body">
        Use <strong><code>setCustomValidity()</code></strong> to attach a domain rule (like password confirmation), and clear it with an empty string <code>""</code> once valid.
      </p>
      <pre class="code-block"><span class="tok-tag">if</span> (password.value !== confirm.value) {
  confirm.setCustomValidity(<span class="tok-str">"Passwords must match."</span>);
} <span class="tok-tag">else</span> {
  confirm.setCustomValidity(<span class="tok-str">""</span>);
}
form.reportValidity();</pre>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">Reset to ""</div>
          <p>A non-empty custom message keeps the input invalid until cleared.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">focus() on Error</div>
          <p>Move keyboard focus to the first invalid control so users can fix it fast.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-3',
    type: 'mcq',
    title: 'What must you pass to setCustomValidity() to mark a field valid again?',
    prompt: 'Clearing a custom constraint:',
    options: [
      { text: 'An empty string <code>""</code>', correct: true },
      { text: 'The boolean <code>true</code>', correct: false },
      { text: '<code>null</code> only', correct: false }
    ],
    correctFeedback: 'You got it! Passing "" clears the custom validity message so the field can pass.',
    wrongFeedback: 'Call setCustomValidity("") with an empty string to clear a custom validation error.'
  },
  {
    id: 'teach-4',
    type: 'teach',
    badge: 'Concept 4 of 4',
    title: 'Reading FormData & Double-Submit Guards',
    html: `
      <p class="step-body">
        Extract values cleanly with <code>new FormData(form)</code>, disable the submit button while a request is in flight, and re-enable it in <code>finally</code>.
      </p>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">FormData</div>
          <p>Reads named inputs, checkboxes, and selects in one snapshot.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">Busy Lock</div>
          <p>Disable submit during async saves to prevent duplicate charges/records.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">validity.tooShort</div>
          <p>Inspect specific failure reasons like <code>valueMissing</code> or <code>typeMismatch</code>.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-4',
    type: 'mcq',
    title: 'Which ValidityState flag is true when a required field is empty?',
    prompt: 'Inspecting input.validity:',
    options: [
      { text: '<code>valueMissing</code>', correct: true },
      { text: '<code>patternMismatch</code>', correct: false },
      { text: '<code>rangeUnderflow</code>', correct: false }
    ],
    correctFeedback: 'Sharp eyes! valueMissing flags empty required controls; typeMismatch flags bad formats like email.',
    wrongFeedback: 'valueMissing indicates a required field has no value.'
  },
  {
    id: 'q-5',
    type: 'blank',
    title: 'Final Challenge: Snapshot form entries',
    prompt: 'Complete the FormData call to read submitted fields:',
    codeBefore: 'form.addEventListener("submit", (e) => {\n  e.preventDefault();\n  const data = new ',
    codeAfter: '(form);\n});',
    choices: ['FormData', 'ValidityState', 'URLSearchParams'],
    answer: 'FormData',
    correctFeedback: 'Course complete! new FormData(form) collects form values cleanly for validation and submission.',
    wrongFeedback: 'Almost! Instantiate new FormData(form) to collect the form’s field values.'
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
          <span class="tray-placeholder">Tap the blocks below to assemble your check...</span>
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

    setDockNeutral('Assemble the check', 'Tap tokens to add them; tap a placed token to remove it.', 'Check Answer', false);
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

    setDockNeutral('Complete the submit handler', 'Choose the missing constructor from the options below.', 'Check Answer', false);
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
    tray.innerHTML = `<span class="tray-placeholder">Tap the blocks below to assemble your check...</span>`;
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
  localStorage.setItem('jsLesson12Done', 'true');
  playTone('complete');
  if (bottomDock) bottomDock.style.display = 'none';

  const accuracy = totalAttempts > 0
    ? Math.round((correctAttempts / totalAttempts) * 100)
    : 100;

  stageWrap.innerHTML = `
    <section class="complete-card card-enter">
      <div class="trophy-circle" aria-hidden="true">🏆</div>
      <span class="step-badge badge-learn">Lesson 12 Complete · Course Finished</span>
      <h1 class="step-title" style="margin-top: 12px;">Form Validation Mastered!</h1>
      <p class="step-body" style="max-width: 500px; margin-inline: auto;">
        You can combine HTML constraints, trimmed checks, accessible error states, <code>setCustomValidity()</code>, and <code>FormData</code> with confidence.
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
        <a href="../content.html" class="action-btn" style="text-decoration: none; display: inline-flex; align-items: center; justify-content: center;">Back to Course</a>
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

// Boot Lesson 12
initLesson();