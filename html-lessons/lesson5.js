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
// 2. CURRICULUM STEPS (LESSON 5: TEXT FORMATTING AND COMMENTS)
// ==========================================
const LESSON_STEPS = [
  {
    id: 'teach-1',
    type: 'teach',
    badge: 'Concept 1 of 4',
    title: 'Semantic vs. Visual Formatting',
    html: `
      <p class="step-body">
        HTML has formatting tags for both <strong>meaning</strong> (semantic) and <strong>appearance</strong>. Modern HTML prefers semantic tags because screen readers and search engines understand why text stands out.
      </p>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">&lt;strong&gt; &amp; &lt;em&gt;</div>
          <p><strong>Importance</strong> and <em>emphasis</em>—best for real meaning.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">&lt;b&gt; &amp; &lt;i&gt;</div>
          <p>Stylistic bold/italic for keywords, terms, or icons without extra weight.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-1',
    type: 'mcq',
    title: 'Which tag pair is best for signaling real importance to screen readers?',
    prompt: 'Pick the semantic formatting tags:',
    options: [
      { text: '<code>&lt;strong&gt;</code> and <code>&lt;em&gt;</code>', correct: true },
      { text: '<code>&lt;mark&gt;</code> and <code>&lt;br&gt;</code>', correct: false },
      { text: '<code>&lt;del&gt;</code> and <code>&lt;hr&gt;</code>', correct: false }
    ],
    correctFeedback: 'Spot on! <strong> and <em> carry semantic importance and emphasis.',
    wrongFeedback: 'Not quite! Use <strong> for strong importance and <em> for emphasis.'
  },
  {
    id: 'teach-2',
    type: 'teach',
    badge: 'Concept 2 of 4',
    title: 'Highlights, Edits, & Inline Code',
    html: `
      <p class="step-body">
        Beyond bold and italic, HTML gives you crisp inline tags for tutorials, prices, and notes:
      </p>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">&lt;mark&gt;</div>
          <p>Highlights matching search terms or key takeaways.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">&lt;del&gt; &amp; &lt;ins&gt;</div>
          <p>Shows deleted/old text and newly inserted replacements.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">&lt;code&gt;</div>
          <p>Formats snippets like <code>&lt;title&gt;</code> in a monospace font.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-2',
    type: 'builder',
    title: 'Wrap an inline tag name as code',
    prompt: 'Tap the tokens in order to format <code>&lt;code&gt;</code> around <code>&lt;main&gt;</code>:',
    tokens: ['</code>', '<main>', '<code>'],
    answer: ['<code>', '<main>', '</code>'],
    correctFeedback: 'Clean code! Wrapping tag names in <code>...</code> makes tutorials easy to scan.',
    wrongFeedback: 'Check the order: opening <code>, then <main>, then closing </code>.'
  },
  {
    id: 'teach-3',
    type: 'teach',
    badge: 'Concept 3 of 4',
    title: 'Subscripts & Superscripts',
    html: `
      <p class="step-body">
        For formulas, footnotes, and math exponents, use <strong><code>&lt;sub&gt;</code></strong> (lowered) and <strong><code>&lt;sup&gt;</code></strong> (raised):
      </p>
      <pre class="code-block"><span class="tok-tag">&lt;p&gt;</span>Water is H<span class="tok-tag">&lt;sub&gt;</span>2<span class="tok-tag">&lt;/sub&gt;</span>O and 2<span class="tok-tag">&lt;sup&gt;</span>3<span class="tok-tag">&lt;/sup&gt;</span> = 8.<span class="tok-tag">&lt;/p&gt;</span></pre>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">&lt;sub&gt;</div>
          <p>Subscript—ideal for chemical formulas like H<sub>2</sub>O.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">&lt;sup&gt;</div>
          <p>Superscript—ideal for exponents like x<sup>2</sup> or footnotes<sup>1</sup>.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-3',
    type: 'mcq',
    title: 'Which tag formats the "2" in H₂O?',
    prompt: 'Choose the right tag for lowered formula text:',
    options: [
      { text: '<code>&lt;sub&gt;</code>', correct: true },
      { text: '<code>&lt;sup&gt;</code>', correct: false },
      { text: '<code>&lt;small&gt;</code>', correct: false }
    ],
    correctFeedback: 'You got it! Subscripts (<sub>) sit below the baseline; superscripts (<sup>) sit above.',
    wrongFeedback: 'Look closely: <sup> raises text above the line, while <sub> lowers it for subscripts like H₂O.'
  },
  {
    id: 'teach-4',
    type: 'teach',
    badge: 'Concept 4 of 4',
    title: 'HTML Comments',
    html: `
      <p class="step-body">
        <strong>HTML comments</strong> are notes for developers (and future you). Browsers ignore them completely when rendering the page—<strong>never</strong> put secrets or passwords in comments because anyone can view page source!
      </p>
      <div class="anatomy-wrap" aria-label="HTML Comment Syntax">
        <div class="anatomy-part part-open">
          <span class="anatomy-code">&lt;!--</span>
          <span class="anatomy-label">Start</span>
        </div>
        <div class="anatomy-part part-text">
          <span class="anatomy-code">TODO: add hero</span>
          <span class="anatomy-label">Note</span>
        </div>
        <div class="anatomy-part part-close">
          <span class="anatomy-code">--&gt;</span>
          <span class="anatomy-label">End</span>
        </div>
      </div>
    `
  },
  {
    id: 'q-4',
    type: 'mcq',
    title: 'What is true about HTML comments?',
    prompt: 'Pick the statement that is actually accurate:',
    options: [
      { text: 'Browsers hide them from the rendered page, but visitors can still see them in View Source', correct: true },
      { text: 'They encrypt sensitive API keys so hackers cannot read them', correct: false },
      { text: 'They start with <code>//</code> just like JavaScript comments', correct: false }
    ],
    correctFeedback: 'Sharp catch! Comments are never secret—anyone can inspect them in DevTools or View Source.',
    wrongFeedback: 'Comments do not encrypt anything and don’t use //. They use <!-- ... --> and are visible in page source.'
  },
  {
    id: 'q-5',
    type: 'blank',
    title: 'Final Challenge: Close the HTML comment',
    prompt: 'Tap the missing closing sequence to finish this comment cleanly:',
    codeBefore: '<!-- Finish navbar layout ',
    codeAfter: '',
    choices: ['-->', '/>', '</!-->'],
    answer: '-->',
    correctFeedback: 'Lesson mastered! You can format text cleanly and leave helpful HTML comments.',
    wrongFeedback: 'Almost! HTML comments always close with -->.'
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
          <span class="tray-placeholder">Tap the blocks below to wrap your code...</span>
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

    setDockNeutral('Assemble the snippet', 'Tap tokens to add them; tap a placed token to remove it.', 'Check Answer', false);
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

    setDockNeutral('Complete the comment', 'Choose the closing syntax from the options below.', 'Check Answer', false);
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
    tray.innerHTML = `<span class="tray-placeholder">Tap the blocks below to wrap your code...</span>`;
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
  localStorage.setItem('htmlLesson5Done', 'true');
  playTone('complete');
  if (bottomDock) bottomDock.style.display = 'none';

  const accuracy = totalAttempts > 0
    ? Math.round((correctAttempts / totalAttempts) * 100)
    : 100;

  stageWrap.innerHTML = `
    <section class="complete-card card-enter">
      <div class="trophy-circle" aria-hidden="true">🏆</div>
      <span class="step-badge badge-learn">Part 1 · Lesson 5 Complete</span>
      <h1 class="step-title" style="margin-top: 12px;">Formatting &amp; Comments Mastered!</h1>
      <p class="step-body" style="max-width: 500px; margin-inline: auto;">
        You know how to pair semantic and inline formatting tags, render subscripts and superscripts, and leave safe, readable HTML comments.
      </p>

      <div class="complete-stats">
        <div class="c-stat">
          <div class="c-stat-val">${accuracy}%</div>
          <div class="c-stat-lbl">Accuracy</div>
        </div>
        <div class="c-stat">
          <div class="c-stat-val">5 / 5</div>
          <div class="c-stat-lbl">Concepts Cleared</div>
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

// Boot Lesson 5
initLesson();