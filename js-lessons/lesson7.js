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
// 2. CURRICULUM STEPS (LESSON 7: LOOPS)
// ==========================================
const LESSON_STEPS = [
  {
    id: 'teach-1',
    type: 'teach',
    badge: 'Concept 1 of 4',
    title: 'Counting Loops: for & while',
    html: `
      <p class="step-body">
        Loops repeat a block of code without copy-pasting. Use a <strong><code>for</code></strong> loop when you know the start, stop condition, and step—and <strong><code>while</code></strong> when repeating until a condition becomes false.
      </p>
      <pre class="code-block"><span class="tok-tag">for</span> (<span class="tok-tag">let</span> i = <span class="tok-attr">0</span>; i &lt; <span class="tok-attr">3</span>; i++) {
  console.log(i); <span class="tok-comm">// 0, 1, 2</span>
}

<span class="tok-tag">let</span> retries = <span class="tok-attr">0</span>;
<span class="tok-tag">while</span> (retries &lt; <span class="tok-attr">3</span>) {
  retries++;
}</pre>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">Off-by-One Watch</div>
          <p><code>i &lt; arr.length</code> stops at <code>length - 1</code>, matching zero-based indices.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">Infinite Loops</div>
          <p>Always ensure a <code>while</code> loop eventually updates its condition toward <code>false</code>.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-1',
    type: 'mcq',
    title: 'How many times does this loop log?',
    prompt: 'for (let i = 0; i < 4; i++) { console.log(i); }',
    options: [
      { text: '<code>4</code> times (<code>0, 1, 2, 3</code>)', correct: true },
      { text: '<code>5</code> times (<code>0, 1, 2, 3, 4</code>)', correct: false },
      { text: '<code>3</code> times (<code>1, 2, 3</code>)', correct: false }
    ],
    correctFeedback: 'Spot on! i starts at 0 and runs while i < 4, so it prints 0, 1, 2, and 3.',
    wrongFeedback: 'Not quite! Because it starts at 0 and stops before 4, it logs 0, 1, 2, and 3 (4 times).'
  },
  {
    id: 'teach-2',
    type: 'teach',
    badge: 'Concept 2 of 4',
    title: 'Iterating Values with for...of',
    html: `
      <p class="step-body">
        When you want the <strong>values</strong> of an array, string, or Set—without managing index math—prefer <strong><code>for...of</code></strong>.
      </p>
      <div class="anatomy-wrap" aria-label="for...of Loop Anatomy">
        <div class="anatomy-part part-open">
          <span class="anatomy-code">for (const item</span>
          <span class="anatomy-label">Loop Binding</span>
        </div>
        <div class="anatomy-part part-text">
          <span class="anatomy-code">of</span>
          <span class="anatomy-label">Iterable Keyword</span>
        </div>
        <div class="anatomy-part part-close">
          <span class="anatomy-code">tasks)</span>
          <span class="anatomy-label">Collection</span>
        </div>
      </div>
      <p class="step-body" style="margin-top: 14px; margin-bottom: 0;">
        For plain object keys, use <code>Object.keys(obj)</code> with <code>for...of</code> (or <code>for...in</code> with care).
      </p>
    `
  },
  {
    id: 'q-2',
    type: 'builder',
    title: 'Build a for...of header',
    prompt: 'Tap the tokens in order to iterate each <code>tag</code> in <code>tags</code>:',
    tokens: ['of tags)', 'for (const tag ', ''],
    answer: ['for (const tag ', 'of tags)', ''],
    correctFeedback: 'Clean code! for (const tag of tags) reads each element directly.',
    wrongFeedback: 'Start with for (const tag , then add of tags), and leave the extra token out.'
  },
  {
    id: 'teach-3',
    type: 'teach',
    badge: 'Concept 3 of 4',
    title: 'Controlling Flow: break & continue',
    html: `
      <p class="step-body">
        Use <strong><code>break</code></strong> to exit a loop early, and <strong><code>continue</code></strong> to skip the rest of the current iteration and move to the next one.
      </p>
      <pre class="code-block"><span class="tok-tag">for</span> (<span class="tok-tag">const</span> n <span class="tok-tag">of</span> [<span class="tok-attr">1</span>, <span class="tok-attr">2</span>, <span class="tok-attr">3</span>, <span class="tok-attr">4</span>]) {
  <span class="tok-tag">if</span> (n === <span class="tok-attr">2</span>) <span class="tok-tag">continue</span>; <span class="tok-comm">// skip 2</span>
  <span class="tok-tag">if</span> (n === <span class="tok-attr">4</span>) <span class="tok-tag">break</span>;    <span class="tok-comm">// stop before 4</span>
  console.log(n);           <span class="tok-comm">// logs 1, then 3</span>
}</pre>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">break</div>
          <p>Terminates the innermost loop immediately.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">continue</div>
          <p>Jumps to the next step update/iteration.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-3',
    type: 'mcq',
    title: 'Which keyword skips only the current iteration?',
    prompt: 'You want to ignore empty strings in a list but keep looping through the rest:',
    options: [
      { text: '<code>continue</code>', correct: true },
      { text: '<code>break</code>', correct: false },
      { text: '<code>return</code>', correct: false }
    ],
    correctFeedback: 'You got it! continue skips the rest of that iteration while keeping the loop alive.',
    wrongFeedback: 'break exits the whole loop, and return exits the entire function—continue skips just that iteration.'
  },
  {
    id: 'teach-4',
    type: 'teach',
    badge: 'Concept 4 of 4',
    title: 'do...while & Array Methods',
    html: `
      <p class="step-body">
        A <strong><code>do...while</code></strong> loop checks its condition <em>after</em> the body, so it always runs at least once. For transforming arrays, methods like <code>map</code>, <code>filter</code>, and <code>find</code> are often clearer than manual loops.
      </p>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">do...while</div>
          <p>Runs once before checking the condition (handy for prompts/retries).</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">for...in</div>
          <p>Enumerates property keys—avoid for arrays where order/prototype keys surprise you.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">Array Helpers</div>
          <p>Use <code>find</code> when you just need the first match instead of a manual <code>break</code>.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-4',
    type: 'mcq',
    title: 'When is do...while different from while?',
    prompt: 'Compare their condition checks:',
    options: [
      { text: '<code>do...while</code> executes its body at least once even if the condition starts false', correct: true },
      { text: '<code>do...while</code> cannot use <code>break</code>', correct: false },
      { text: '<code>do...while</code> only loops over arrays', correct: false }
    ],
    correctFeedback: 'Sharp eyes! The post-test condition guarantees at least one execution.',
    wrongFeedback: 'Remember: do...while tests after the body, so it runs at least once.'
  },
  {
    id: 'q-5',
    type: 'blank',
    title: 'Final Challenge: Stop once found',
    prompt: 'Complete the loop so it exits as soon as a match is found:',
    codeBefore: 'for (const item of items) {\n  if (item === target) {\n    found = true;\n    ',
    codeAfter: ';\n  }\n}',
    choices: ['break', 'continue', 'of'],
    answer: 'break',
    correctFeedback: 'Lesson mastered! break exits the loop immediately after finding target.',
    wrongFeedback: 'Almost! Use break to stop searching once you have found the match.'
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
          <span class="tray-placeholder">Tap the blocks below to assemble your loop header...</span>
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

    setDockNeutral('Assemble the loop', 'Tap tokens to add them; tap a placed token to remove it.', 'Check Answer', false);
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

    setDockNeutral('Complete the loop', 'Choose the missing control keyword from the options below.', 'Check Answer', false);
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
    tray.innerHTML = `<span class="tray-placeholder">Tap the blocks below to assemble your loop header...</span>`;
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
  localStorage.setItem('jsLesson7Done', 'true');
  playTone('complete');
  if (bottomDock) bottomDock.style.display = 'none';

  const accuracy = totalAttempts > 0
    ? Math.round((correctAttempts / totalAttempts) * 100)
    : 100;

  stageWrap.innerHTML = `
    <section class="complete-card card-enter">
      <div class="trophy-circle" aria-hidden="true">🏆</div>
      <span class="step-badge badge-learn">Lesson 7 Complete</span>
      <h1 class="step-title" style="margin-top: 12px;">Loops Mastered!</h1>
      <p class="step-body" style="max-width: 500px; margin-inline: auto;">
        You can count with <code>for</code> and <code>while</code>, iterate values with <code>for...of</code>, control flow with <code>break</code> and <code>continue</code>, and avoid off-by-one bugs.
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

// Boot Lesson 7
initLesson();