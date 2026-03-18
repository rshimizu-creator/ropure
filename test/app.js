/* ===================================================
   ディズニー マジック クイズ - アプリロジック
   =================================================== */

// ========== 定数 ==========
const STORAGE_KEY = 'disneyMagicQuizScores';
const TOTAL_Q     = 10;

const CATEGORIES = [
  { name: 'キャラクター', icon: '🏰' },
  { name: '映画タイトル', icon: '🎬' },
  { name: '名セリフ',     icon: '💬' },
  { name: '楽曲',         icon: '🎵' },
  { name: '公開年',       icon: '📅' }
];

// ========== 状態 ==========
const state = {
  username:     '',
  category:     '',
  questions:    [],
  currentIndex: 0,
  score:        0,
  answered:     false
};

// ========== 起動 ==========
document.addEventListener('DOMContentLoaded', () => {
  createStars();
  initWelcome();
  initCategory();
  initResult();
  showScreen('welcome');
});

// ========== 星 ==========
function createStars() {
  const container = document.getElementById('stars');
  for (let i = 0; i < 160; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2.5 + 0.8;
    s.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      top:${Math.random() * 100}%;
      --dur:${(Math.random() * 3 + 2).toFixed(1)}s;
      --delay:${(Math.random() * 4).toFixed(1)}s;
    `;
    container.appendChild(s);
  }
}

// ========== 画面切替 ==========
function showScreen(name) {
  document.querySelectorAll('.screen').forEach(el => {
    el.classList.remove('active');
    el.style.display = 'none';
  });
  const target = document.getElementById(`screen-${name}`);
  target.style.display = 'flex';
  // 次フレームで active を付与してアニメーション発火
  requestAnimationFrame(() => {
    requestAnimationFrame(() => target.classList.add('active'));
  });
}

// ========== ウェルカム画面 ==========
function initWelcome() {
  const input  = document.getElementById('username-input');
  const btnGo  = document.getElementById('btn-to-category');

  const validate = () => {
    btnGo.disabled = input.value.trim().length === 0;
  };

  input.addEventListener('input', validate);
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !btnGo.disabled) btnGo.click();
  });

  btnGo.addEventListener('click', () => {
    state.username = input.value.trim();
    showScreen('category');
    document.getElementById('category-input').focus();
  });
}

// ========== カテゴリ画面（サジェスト） ==========
function initCategory() {
  const input       = document.getElementById('category-input');
  const list        = document.getElementById('suggest-list');
  const badge       = document.getElementById('selected-category');
  const btnStart    = document.getElementById('btn-quiz-start');
  let   hlIndex     = -1;

  function getFiltered() {
    const val = input.value.trim().toLowerCase();
    return val
      ? CATEGORIES.filter(c => c.name.toLowerCase().includes(val))
      : [...CATEGORIES];
  }

  function renderList(items) {
    list.innerHTML = '';
    if (items.length === 0) { list.style.display = 'none'; return; }
    list.style.display = 'block';
    items.forEach((cat, i) => {
      const div = document.createElement('div');
      div.className = 'suggest-item';
      div.innerHTML = `<span class="suggest-icon">${cat.icon}</span><span>${cat.name}</span>`;
      div.addEventListener('mouseenter', () => { hlIndex = i; applyHL(items); });
      div.addEventListener('click', () => pick(cat));
      list.appendChild(div);
    });
  }

  function applyHL(items) {
    list.querySelectorAll('.suggest-item').forEach((el, i) => {
      el.classList.toggle('highlighted', i === hlIndex);
    });
  }

  function pick(cat) {
    state.category  = cat.name;
    input.value     = cat.name;
    list.style.display = 'none';
    badge.textContent  = `${cat.icon}  ${cat.name}`;
    badge.style.display = 'inline-flex';
    btnStart.disabled   = false;
    hlIndex = -1;
  }

  function resetPick() {
    state.category = '';
    badge.style.display = 'none';
    btnStart.disabled   = true;
  }

  input.addEventListener('focus', () => { renderList(getFiltered()); });

  input.addEventListener('input', () => {
    resetPick();
    hlIndex = -1;
    renderList(getFiltered());
  });

  input.addEventListener('keydown', e => {
    const items = getFiltered();
    const max   = items.length - 1;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      hlIndex = Math.min(hlIndex + 1, max);
      applyHL(items);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      hlIndex = Math.max(hlIndex - 1, 0);
      applyHL(items);
    } else if (e.key === 'Enter') {
      if (hlIndex >= 0 && items[hlIndex]) {
        pick(items[hlIndex]);
      } else if (!btnStart.disabled) {
        btnStart.click();
      }
    } else if (e.key === 'Escape') {
      list.style.display = 'none';
    }
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('.suggest-wrapper')) list.style.display = 'none';
  });

  btnStart.addEventListener('click', () => {
    if (!state.category) return;
    startQuiz();
  });
}

// ========== クイズ開始 ==========
function startQuiz() {
  const pool = QUESTIONS[state.category];
  state.questions    = shuffle([...pool]).slice(0, TOTAL_Q);
  state.currentIndex = 0;
  state.score        = 0;
  state.answered     = false;
  showScreen('quiz');
  renderQuestion();
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// ========== 問題レンダリング ==========
function renderQuestion() {
  const q   = state.questions[state.currentIndex];
  const num = state.currentIndex + 1;

  // プログレスバー
  document.getElementById('progress-fill').style.width = `${(num / TOTAL_Q) * 100}%`;

  // ヘッダー情報
  document.getElementById('q-num-label').textContent = `問題 ${num} / ${TOTAL_Q}`;
  const badge = document.getElementById('difficulty-badge');
  badge.textContent = q.difficulty;
  badge.className   = `difficulty-badge ${q.difficulty}`;

  // 問題文
  document.getElementById('question-text').textContent = q.question;

  // スコア表示
  updateScoreDisplay();

  // 選択肢をシャッフルして生成
  const labels  = ['A', 'B', 'C', 'D'];
  const indices = [0, 1, 2, 3];
  // 選択肢はシャッフルしない（問題データの順番を維持）
  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-label">${labels[i]}</span><span class="option-text">${opt}</span>`;
    btn.addEventListener('click', () => handleAnswer(i, q.answer));
    grid.appendChild(btn);
  });

  state.answered = false;
}

function updateScoreDisplay() {
  document.getElementById('current-score').textContent = state.score;
  document.getElementById('current-total').textContent = state.currentIndex;
}

// ========== 回答処理 ==========
function handleAnswer(selected, correct) {
  if (state.answered) return;
  state.answered = true;

  const buttons = document.querySelectorAll('.option-btn');
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === correct) btn.classList.add('correct');
    else if (i === selected && i !== correct) btn.classList.add('wrong');
  });

  if (selected === correct) {
    state.score++;
    emitSparkles(true);
  } else {
    emitSparkles(false);
  }

  document.getElementById('current-score').textContent = state.score;
  document.getElementById('current-total').textContent = state.currentIndex + 1;

  setTimeout(() => {
    state.currentIndex++;
    if (state.currentIndex < state.questions.length) {
      renderQuestion();
    } else {
      finishQuiz();
    }
  }, 1300);
}

// ========== エフェクト ==========
function emitSparkles(isCorrect) {
  const container = document.getElementById('sparkles');
  const icons = isCorrect
    ? ['✨', '⭐', '🌟', '💫', '🎉']
    : ['💥', '❌', '😢'];
  const count = isCorrect ? 10 : 4;

  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'sparkle';
    el.textContent = icons[Math.floor(Math.random() * icons.length)];
    el.style.cssText = `
      left: ${15 + Math.random() * 70}%;
      top:  ${25 + Math.random() * 50}%;
      font-size: ${0.9 + Math.random() * 1.2}rem;
      animation-delay: ${(Math.random() * 0.3).toFixed(2)}s;
    `;
    container.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
}

// ========== 結果 ==========
function finishQuiz() {
  saveScore();
  renderResult();
  showScreen('result');
}

function renderResult() {
  const s = state.score;

  let emoji, msg;
  if (s === 10) {
    emoji = '🏆'; msg = '完璧！あなたはディズニーの申し子です！✨';
  } else if (s >= 8) {
    emoji = '🥇'; msg = '素晴らしい！ディズニーマスターですね！';
  } else if (s >= 6) {
    emoji = '🥈'; msg = 'なかなか！ディズニー通の実力です！';
  } else if (s >= 4) {
    emoji = '🥉'; msg = 'もう少し！もっと夢の世界を探検しよう！';
  } else {
    emoji = '🔮'; msg = '夢の旅はこれから！再挑戦してみよう！';
  }

  document.getElementById('result-emoji').textContent   = emoji;
  document.getElementById('final-score').textContent    = s;
  document.getElementById('result-message').textContent = msg;

  renderLeaderboard();
}

function initResult() {
  document.getElementById('btn-share').addEventListener('click', shareToX);
  document.getElementById('btn-retry').addEventListener('click', () => {
    // カテゴリ選択画面に戻してリセット
    document.getElementById('category-input').value = '';
    document.getElementById('selected-category').style.display = 'none';
    document.getElementById('btn-quiz-start').disabled = true;
    showScreen('category');
  });
  document.getElementById('btn-top').addEventListener('click', () => {
    showScreen('welcome');
    document.getElementById('username-input').value = '';
    document.getElementById('btn-to-category').disabled = true;
  });
}

function shareToX() {
  const text = `✨ ディズニーマジッククイズ ✨\n${state.username} さんが【${state.category}】カテゴリで ${state.score}/${TOTAL_Q} 点を獲得！\nあなたも挑戦してみて！🏰\n#ディズニークイズ #Disney`;
  const url  = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// ========== スコア管理（localStorage） ==========
function saveScore() {
  const list = loadScores();
  list.push({
    username: state.username,
    score:    state.score,
    total:    TOTAL_Q,
    category: state.category,
    date:     new Date().toISOString()
  });
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn('localStorage への保存に失敗しました:', e);
  }
}

function loadScores() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

// ========== ランキング ==========
function renderLeaderboard() {
  const all  = loadScores()
    .sort((a, b) => b.score - a.score || new Date(b.date) - new Date(a.date));
  const top5 = all.slice(0, 5);
  const list = document.getElementById('leaderboard-list');

  if (top5.length === 0) {
    list.innerHTML = '<p class="leaderboard-empty">まだ記録がありません ✨</p>';
    return;
  }

  list.innerHTML = top5.map((entry, i) => {
    const rankClass = ['r1', 'r2', 'r3'][i] ?? 'rn';
    const isMe = entry.username === state.username
               && entry.score    === state.score
               && entry.category === state.category;
    return `
      <div class="leaderboard-item${isMe ? ' my-score' : ''}">
        <div class="lb-rank ${rankClass}">${i + 1}</div>
        <span class="lb-name">${escHtml(entry.username)}</span>
        <span class="lb-cat">${escHtml(entry.category)}</span>
        <span class="lb-score">${entry.score}/${entry.total}</span>
      </div>
    `;
  }).join('');
}

function escHtml(str) {
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(str));
  return d.innerHTML;
}
