'use strict';

const questions = [
  {
    question: '日本で最も長い川はどれですか？',
    choices: ['利根川', '信濃川', '木曽川', '淀川'],
    answer: 1,
    choiceExplanations: [
      '全長約322kmで日本第2位の長さ。群馬県を源流とし関東平野を流れます。',
      '全長約367kmで日本最長の川。長野県から新潟県を流れ日本海に注ぎます。',
      '全長約227km。岐阜・愛知・三重を流れ伊勢湾に注ぎます。',
      '全長約75km。琵琶湖を源流とし大阪湾に注ぎます。'
    ]
  },
  {
    question: '元素記号「Fe」が表す元素はどれですか？',
    choices: ['銅', '金', '鉄', '銀'],
    answer: 2,
    choiceExplanations: [
      '銅の元素記号は「Cu」。ラテン語の Cuprum（キプロス島の銅）に由来します。',
      '金の元素記号は「Au」。ラテン語の Aurum（輝くもの）に由来します。',
      '鉄の元素記号は「Fe」。ラテン語の Ferrum に由来し、原子番号は26です。',
      '銀の元素記号は「Ag」。ラテン語の Argentum（白く輝くもの）に由来します。'
    ]
  },
  {
    question: '世界で最も面積が大きい国はどれですか？',
    choices: ['カナダ', 'アメリカ', '中国', 'ロシア'],
    answer: 3,
    choiceExplanations: [
      '約998万km²で世界第2位。国土の大部分は森林・ツンドラです。',
      '約983万km²で世界第3位。アラスカを含む50州からなります。',
      '約960万km²で世界第4位。人口は世界最多クラスです。',
      '約1,710万km²で世界最大。日本の国土の約45倍にあたります。'
    ]
  },
  {
    question: '光合成で植物が取り込む気体はどれですか？',
    choices: ['酸素', '窒素', '二酸化炭素', '水素'],
    answer: 2,
    choiceExplanations: [
      '酸素は光合成で生成され、外に放出される気体です。取り込むのではありません。',
      '窒素は大気の約78%を占めますが、光合成には直接使われません。',
      '二酸化炭素（CO₂）は光合成で取り込まれ、糖（ブドウ糖）の合成に使われます。',
      '水素は単体では光合成に利用されません。水（H₂O）の中の水素が間接的に使われます。'
    ]
  },
  {
    question: '江戸幕府を開いた人物は誰ですか？',
    choices: ['豊臣秀吉', '織田信長', '徳川家康', '徳川秀忠'],
    answer: 2,
    choiceExplanations: [
      '豊臣秀吉は天下統一を成し遂げましたが幕府は開かず、太閤として政治を行いました。',
      '織田信長は戦国時代に活躍しましたが、1582年の本能寺の変で没しました。',
      '徳川家康は1603年に征夷大将軍に任命され、江戸に幕府を開きました。',
      '徳川秀忠は家康の三男で、江戸幕府の第2代将軍を務めました。'
    ]
  }
];

const TOTAL = questions.length;
let currentIndex = 0;
let score = 0;

const screenStart  = document.getElementById('screen-start');
const screenQuiz   = document.getElementById('screen-quiz');
const screenResult = document.getElementById('screen-result');

const progressBar     = document.getElementById('progress-bar');
const questionCounter = document.getElementById('question-counter');
const questionText    = document.getElementById('question-text');
const choicesEl       = document.getElementById('choices');
const feedbackEl      = document.getElementById('feedback');
const feedbackIcon    = document.getElementById('feedback-icon');
const feedbackMessage = document.getElementById('feedback-message');
const btnNext         = document.getElementById('btn-next');
const resultScore     = document.getElementById('result-score');
const resultComment   = document.getElementById('result-comment');

document.getElementById('btn-start').addEventListener('click', startQuiz);
btnNext.addEventListener('click', goNext);
document.getElementById('btn-retry').addEventListener('click', startQuiz);

function showScreen(screen) {
  [screenStart, screenQuiz, screenResult].forEach(s => s.classList.remove('active'));
  screen.classList.add('active');
}

function startQuiz() {
  currentIndex = 0;
  score = 0;
  showScreen(screenQuiz);
  renderQuestion();
}

function renderQuestion() {
  const q = questions[currentIndex];

  progressBar.style.width = `${(currentIndex / TOTAL) * 100}%`;
  questionCounter.textContent = `問題 ${currentIndex + 1} / ${TOTAL}`;
  questionText.textContent = q.question;

  choicesEl.innerHTML = '';
  q.choices.forEach((text, i) => {
    const wrap = document.createElement('div');
    wrap.className = 'choice-wrap';

    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = text;
    btn.addEventListener('click', () => selectAnswer(i));

    const exp = document.createElement('p');
    exp.className = 'choice-explanation hidden';
    exp.textContent = q.choiceExplanations[i];

    wrap.appendChild(btn);
    wrap.appendChild(exp);
    choicesEl.appendChild(wrap);
  });

  feedbackEl.classList.add('hidden');
}

function selectAnswer(selectedIndex) {
  const q = questions[currentIndex];
  const isCorrect = selectedIndex === q.answer;

  if (isCorrect) score++;

  const wraps = choicesEl.querySelectorAll('.choice-wrap');
  wraps.forEach((wrap, i) => {
    const btn = wrap.querySelector('.choice-btn');
    const exp = wrap.querySelector('.choice-explanation');
    btn.disabled = true;
    if (i === q.answer) btn.classList.add('correct');
    if (i === selectedIndex && !isCorrect) btn.classList.add('incorrect');
    exp.classList.remove('hidden');
  });

  feedbackIcon.textContent = isCorrect ? '⭕' : '❌';
  feedbackMessage.textContent = isCorrect
    ? '正解！'
    : `不正解… 正解は「${q.choices[q.answer]}」`;
  feedbackMessage.className = `feedback-message ${isCorrect ? 'correct' : 'incorrect'}`;

  btnNext.textContent = currentIndex === TOTAL - 1 ? '結果を見る' : '次の問題へ';
  feedbackEl.classList.remove('hidden');
}

function goNext() {
  currentIndex++;
  if (currentIndex < TOTAL) {
    renderQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  progressBar.style.width = '100%';
  resultScore.innerHTML = `${score} <span>/ ${TOTAL}問正解</span>`;

  if (score === TOTAL) {
    resultComment.textContent = '全問正解！素晴らしい！';
  } else if (score >= 4) {
    resultComment.textContent = 'あと少し！惜しかったですね。';
  } else if (score >= 2) {
    resultComment.textContent = 'もう少し勉強してみましょう。';
  } else {
    resultComment.textContent = '次回はきっとうまくいきます。頑張れ！';
  }

  showScreen(screenResult);
}
