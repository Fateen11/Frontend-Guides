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
// 2. CURRICULUM STEPS (LESSON 6: LINKS AND NAVIGATION)
// ==========================================
const LESSON_STEPS = [
  {
    id: 'teach-1',
    type: 'teach',
    badge: 'Concept 1 of 4',
    title: 'The Anchor Tag & href',
    html: `
      <p class="step-body">
        Links connect the web. You create them with the <strong><code>&lt;a&gt;</code></strong> (anchor) tag and the <strong><code>href</code></strong> (hypertext reference) attribute to specify the destination.
      </p>
      <div class="anatomy-wrap" aria-label="Anchor Tag Anatomy">
        <div class="anatomy-part part-open">
          <span class="anatomy-code">&lt;a href="/about.html"&gt;</span>
          <span class="anatomy-label">Opening + Destination</span>
        </div>
        <div class="anatomy-part part-text">
          <span class="anatomy-code">About Us</span>
          <span class="anatomy-label">Link Text</span>
        </div>
        <div class="anatomy-part part-close">
          <span class="anatomy-code">&lt;/a&gt;</span>
          <span class="anatomy-label">Closing Tag</span>
        </div>
      </div>
    `
  },
  {
    id: 'q-1',
    type: 'mcq',
    title: 'Which attribute sets where an <a> link takes the user?',
    prompt: 'Pick the required destination attribute for links:',
    options: [
      { text: '<code>href</code>', correct: true },
      { text: '<code>src</code>', correct: false },
      { text: '<code>to</code>', correct: false }
    ],
    correctFeedback: 'Spot on! Anchor tags use href to point to pages, files, or sections.',
    wrongFeedback: 'Not quite! <a> links use href (hypertext reference); src is typically used for media like <img>.'
  },
  {
    id: 'teach-2',
    type: 'teach',
    badge: 'Concept 2 of 4',
    title: 'Relative vs. Absolute Paths',
    html: `
      <p class="step-body">
        Paths tell the browser where to find your target:
      </p>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">Relative Path</div>
          <p>Points within your own project, like <code>./about.html</code> or <code>../content.html</code>.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">Absolute URL</div>
          <p>Full address including protocol, like <code>https://developer.mozilla.org</code>.</p>
        </div>
      </div>
      <pre class="code-block"><span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-str">"../content.html"</span><span class="tok-tag">&gt;</span>Course Index<span class="tok-tag">&lt;/a&gt;</span></pre>
    `
  },
  {
    id: 'q-2',
    type: 'builder',
    title: 'Build a relative navigation link',
    prompt: 'Tap the tokens in order to link to <code>lessons.html</code> with the label <code>All Lessons</code>:',
    tokens: ['All Lessons', '</a>', '<a href="lessons.html">'],
    answer: ['<a href="lessons.html">', 'All Lessons', '</a>'],
    correctFeedback: 'Clean code! Relative paths keep your project portable across folders and hosts.',
    wrongFeedback: 'Order matters: <a href="lessons.html"> first, then All Lessons, then </a>.'
  },
  {
    id: 'teach-3',
    type: 'teach',
    badge: 'Concept 3 of 4',
    title: 'New Tabs, Security, & Anchor Jumps',
    html: `
      <p class="step-body">
        External links can open in a new tab with <code>target="_blank"</code>, and <code>#id</code> links jump straight to a section on the same page:
      </p>
      <pre class="code-block"><span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-str">"https://example.com"</span> <span class="tok-attr">target</span>=<span class="tok-str">"_blank"</span> <span class="tok-attr">rel</span>=<span class="tok-str">"noopener noreferrer"</span><span class="tok-tag">&gt;</span>Docs<span class="tok-tag">&lt;/a&gt;</span>
<span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-str">"#faq"</span><span class="tok-tag">&gt;</span>Jump to FAQ<span class="tok-tag">&lt;/a&gt;</span></pre>
      <div class="concept-grid">
        <div class="mini-pill-card">
          <div class="tag-title">rel="noopener noreferrer"</div>
          <p>Protects your page when opening external sites in a new tab.</p>
        </div>
        <div class="mini-pill-card">
          <div class="tag-title">#hash</div>
          <p>Scrolls to an element with a matching <code>id="faq"</code>.</p>
        </div>
      </div>
    `
  },
  {
    id: 'q-3',
    type: 'mcq',
    title: 'What does href="#contact" do?',
    prompt: 'Choose the right behavior for a hash link:',
    options: [
      { text: 'Scrolls to the element with <code>id="contact"</code> on the current page', correct: true },
      { text: 'Sends an email to contact@example.com', correct: false },
      { text: 'Deletes the contact section from the DOM', correct: false }
    ],
    correctFeedback: 'You got it! Hash fragments jump to matching IDs on the same page.',
    wrongFeedback: 'Hash links like #contact jump to a matching id="contact" anchor on the page (email links use mailto:).'
  },
  {
    id: 'teach-4',
    type: 'teach',
    badge: 'Concept 4 of 4',
    title: 'Navigation Landmarks & Link Text',
    html: `
      <p class="step-body">
        Wrap primary site menus inside a <strong><code>&lt;nav&gt;</code></strong> landmark so assistive tech can find them quickly, and write descriptive link text instead of vague "click here" labels.
      </p>
      <pre class="code-block"><span class="tok-tag">&lt;nav</span> <span class="tok-attr">aria-label</span>=<span class="tok-str">"Primary"</span><span class="tok-tag">&gt;</span>
  <span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-str">"/index.html"</span><span class="tok-tag">&gt;</span>Home<span class="tok-tag">&lt;/a&gt;</span>
  <span class="tok-tag">&lt;a</span> <span class="tok-attr">href</span>=<span class="tok-str">"../content.html"</span><span class="tok-tag">&gt;</span>Course 1<span class="tok-tag">&lt;/a&gt;</span>
<span class="tok-tag">&lt;/nav&gt;</span></pre>
    `
  },
  {
    id: 'q-4',
    type: 'mcq',
    title: 'Which link text is best for accessibility and SEO?',
    prompt: 'Pick the clearest label for a link to your HTML cheat sheet:',
    options: [
      { text: '<code>Read the HTML Tag Cheat Sheet</code>', correct: true },
      { text: '<code>Click here</code>', correct: false },
      { text: '<code>Link</code>', correct: false }
    ],
    correctFeedback: 'Great habit! Descriptive link text tells users where they are going out of context.',
    wrongFeedback: 'Generic labels like "Click here" or "Link" are vague for screen reader users and search engines.'
  },
  {
    id: 'q-5',
    type: 'blank',
    title: 'Final Challenge: Open external docs safely',
    prompt: 'Tap the missing attribute value to open this link in a new tab:',
    codeBefore: '<a href="https://example.com" target="',
    codeAfter: '">External Docs</a>',
    choices: ['_blank', '_top', 'new'],
    answer: '_blank',
    correctFeedback: 'Lesson mastered! You can build clean internal menus, jump links, and external references.',
    wrongFeedback: 'Almost! Use target="_blank" to open a linked document in a new tab or window.'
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
          <span class="tray-placeholder">Tap the blocks below to build your link...</span>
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

    setDockNeutral('Assemble the link', 'Tap tokens to add them; tap a placed token to remove it.', 'Check Answer', false);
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

    setDockNeutral('Complete the link', 'Choose the target value from the options below.', 'Check Answer', false);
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
    tray.innerHTML = `<span class="tray-placeholder">Tap the blocks below to build your link...</span>`;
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
  localStorage.setItem('htmlLesson6Done', 'true');
  playTone('complete');
  if (bottomDock) bottomDock.style.display = 'none';

  const accuracy = totalAttempts > 0
    ? Math.round((correctAttempts / totalAttempts) * 100)
    : 100;

  stageWrap.innerHTML = `
    <section class="complete-card card-enter">
      <div class="trophy-circle" aria-hidden="true">🏆</div>
      <span class="step-badge badge-learn">Part 1 · Lesson 6 Complete</span>
      <h1 class="step-title" style="margin-top: 12px;">Links &amp; Navigation Mastered!</h1>
      <p class="step-body" style="max-width: 500px; margin-inline: auto;">
        You can connect pages with relative and absolute paths, use anchor jumps, open external links safely, and wrap menus in <code>&lt;nav&gt;</code>.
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

// Boot Lesson 6
initLesson();