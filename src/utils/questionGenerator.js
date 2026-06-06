// =============================================
// 算数・数学クイズ 問題生成ユーティリティ
// =============================================

const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const shuffle = (arr) => [...arr].sort(() => Math.random() - 0.5);
const pick = (arr) => arr[random(0, arr.length - 1)];

/** 数値の正解に対して、近い誤答をcount個生成する */
const nearbyWrongs = (correct, count = 3, minDelta = 1, maxDelta = 8) => {
  const num = Number(correct);
  const wrongs = new Set();
  let attempts = 0;
  while (wrongs.size < count && attempts < 300) {
    const sign = Math.random() < 0.5 ? 1 : -1;
    const delta = random(minDelta, maxDelta) * sign;
    const candidate = num + delta;
    if (candidate >= 0 && candidate !== num) {
      wrongs.add(String(candidate));
    }
    attempts++;
  }
  // フォールバック
  let fill = 1;
  while (wrongs.size < count) {
    const c = num + fill * 3;
    if (c !== num) wrongs.add(String(c));
    fill++;
  }
  return Array.from(wrongs).slice(0, count);
};

/** 選択肢つき問題オブジェクトを作成 */
const makeChoice = (question, answer, wrongs, explanation, topic) => ({
  question,
  answer: String(answer),
  answerType: 'choice',
  choices: shuffle([String(answer), ...wrongs.map(String)]),
  explanation,
  topic,
});

/** 入力形式の問題オブジェクトを作成 */
const makeInput = (question, answer, explanation, topic) => ({
  question,
  answer: String(answer),
  answerType: 'input',
  choices: null,
  explanation,
  topic,
});

// =============================================
// 小学1年生 — 足し算・引き算（20以内）
// =============================================
function grade1() {
  const type = random(0, 1);
  if (type === 0) {
    const a = random(1, 9);
    const b = random(1, Math.min(9, 20 - a));
    const ans = a + b;
    return makeChoice(
      `${a} ＋ ${b} ＝ □`,
      ans,
      nearbyWrongs(ans, 3, 1, 4),
      `${a} ＋ ${b} ＝ ${ans}`,
      '足し算'
    );
  } else {
    const a = random(2, 10);
    const b = random(1, a - 1);
    const ans = a - b;
    return makeChoice(
      `${a} ー ${b} ＝ □`,
      ans,
      nearbyWrongs(ans, 3, 1, 4),
      `${a} ー ${b} ＝ ${ans}`,
      '引き算'
    );
  }
}

// =============================================
// 小学2年生 — 2桁の計算・かけ算（2〜5の段）
// =============================================
function grade2() {
  const type = random(0, 2);
  if (type === 0) {
    // 2桁+1桁 or 2桁+2桁
    const a = random(10, 89);
    const b = random(1, 99 - a);
    const ans = a + b;
    return makeChoice(`${a} ＋ ${b} ＝ □`, ans, nearbyWrongs(ans, 3, 1, 10), `${a} ＋ ${b} ＝ ${ans}`, '足し算');
  } else if (type === 1) {
    // 2桁-1桁 or 2桁-2桁
    const a = random(11, 99);
    const b = random(1, a - 1);
    const ans = a - b;
    return makeChoice(`${a} ー ${b} ＝ □`, ans, nearbyWrongs(ans, 3, 1, 10), `${a} ー ${b} ＝ ${ans}`, '引き算');
  } else {
    // かけ算 2〜5の段
    const a = random(2, 5);
    const b = random(1, 9);
    const ans = a * b;
    return makeChoice(
      `${a} × ${b} ＝ □`,
      ans,
      nearbyWrongs(ans, 3, 1, 5),
      `${a} の ${b} 倍は ${ans}`,
      'かけ算（九九）'
    );
  }
}

// =============================================
// 小学3年生 — 九九全部・割り算
// =============================================
function grade3() {
  const type = random(0, 1);
  if (type === 0) {
    const a = random(2, 9);
    const b = random(1, 9);
    const ans = a * b;
    return makeChoice(
      `${a} × ${b} ＝ □`,
      ans,
      nearbyWrongs(ans, 3, 1, 8),
      `${a} × ${b} ＝ ${ans}`,
      'かけ算（九九）'
    );
  } else {
    const b = random(2, 9);
    const ans = random(1, 9);
    const a = b * ans;
    return makeChoice(
      `${a} ÷ ${b} ＝ □`,
      ans,
      nearbyWrongs(ans, 3, 1, 5),
      `${a} ÷ ${b} ＝ ${ans}（${b} × ${ans} ＝ ${a}）`,
      '割り算'
    );
  }
}

// =============================================
// 小学4年生 — 大きな数・2桁×1桁・余りのある割り算
// =============================================
function grade4() {
  const type = random(0, 2);
  if (type === 0) {
    // 2桁 × 1桁
    const a = random(12, 99);
    const b = random(2, 9);
    const ans = a * b;
    return makeChoice(
      `${a} × ${b} ＝ □`,
      ans,
      nearbyWrongs(ans, 3, 5, 30),
      `${a} × ${b} ＝ ${ans}`,
      '2桁のかけ算'
    );
  } else if (type === 1) {
    // 2桁 × 2桁
    const a = random(11, 49);
    const b = random(11, 49);
    const ans = a * b;
    return makeChoice(
      `${a} × ${b} ＝ □`,
      ans,
      nearbyWrongs(ans, 3, 10, 80),
      `${a} × ${b} ＝ ${ans}`,
      '2桁×2桁のかけ算'
    );
  } else {
    // 余りのある割り算
    const b = random(2, 9);
    const q = random(2, 12);
    const r = random(1, b - 1);
    const a = b * q + r;
    const ans = q;
    const wrongs = nearbyWrongs(q, 3, 1, 4);
    return makeChoice(
      `${a} ÷ ${b} ＝ □ 余り ${r}`,
      ans,
      wrongs,
      `${a} ÷ ${b} ＝ ${q} 余り ${r}（${b} × ${q} ＝ ${b * q}、${b * q} ＋ ${r} ＝ ${a}）`,
      '余りのある割り算'
    );
  }
}

// =============================================
// 小学5年生 — 分数（同分母）・小数
// =============================================
function grade5() {
  const type = random(0, 1);
  if (type === 0) {
    // 同じ分母の分数の足し算
    const denom = random(3, 8);
    const a = random(1, denom - 1);
    const b = random(1, denom - a);
    const numAns = a + b;
    const ansStr = numAns >= denom
      ? `${Math.floor(numAns / denom)}と${numAns % denom}/${denom}`
      : `${numAns}/${denom}`;
    const correct = `${numAns}/${denom}`;
    const wrongs = [
      `${numAns + 1}/${denom}`,
      `${Math.max(1, numAns - 1)}/${denom}`,
      `${numAns}/${denom + 1}`,
    ];
    return makeChoice(
      `${a}/${denom} ＋ ${b}/${denom} ＝ □`,
      correct,
      wrongs,
      `分母はそのまま、分子どうしを足します：(${a}＋${b})/${denom} ＝ ${correct}`,
      '分数の足し算'
    );
  } else {
    // 小数の計算
    const a = (random(10, 90) / 10);
    const b = (random(10, 90) / 10);
    const op = random(0, 1);
    if (op === 0) {
      const ans = Math.round((a + b) * 10) / 10;
      const wrongs = [String(Math.round((ans + 0.2) * 10) / 10), String(Math.round((ans - 0.2) * 10) / 10), String(Math.round((ans + 1.1) * 10) / 10)];
      return makeChoice(
        `${a} ＋ ${b} ＝ □`,
        ans,
        wrongs,
        `${a} ＋ ${b} ＝ ${ans}`,
        '小数の足し算'
      );
    } else {
      const big = Math.max(a, b);
      const small = Math.min(a, b);
      const ans = Math.round((big - small) * 10) / 10;
      const wrongs = [String(Math.round((ans + 0.3) * 10) / 10), String(Math.round((ans - 0.2) * 10) / 10), String(Math.round((ans + 1.2) * 10) / 10)];
      return makeChoice(
        `${big} ー ${small} ＝ □`,
        ans,
        wrongs,
        `${big} ー ${small} ＝ ${ans}`,
        '小数の引き算'
      );
    }
  }
}

// =============================================
// 小学6年生 — 分数の掛け算・割り算・割合
// =============================================
function grade6() {
  const type = random(0, 2);
  if (type === 0) {
    // 分数 × 整数
    const denom = random(2, 6);
    const numer = random(1, denom - 1);
    const n = random(2, 6);
    const rawNum = numer * n;
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const g = gcd(rawNum, denom);
    const ansNumer = rawNum / g;
    const ansDenom = denom / g;
    const ans = ansDenom === 1 ? String(ansNumer) : `${ansNumer}/${ansDenom}`;
    const wrongs = [`${rawNum + 1}/${denom}`, `${numer}/${denom * n}`, `${rawNum - 1}/${denom}`];
    return makeChoice(
      `${numer}/${denom} × ${n} ＝ □`,
      ans,
      wrongs,
      `分子に${n}をかけます：${numer}×${n}/${denom} ＝ ${rawNum}/${denom}${g > 1 ? ` ＝ ${ans}（約分）` : ''}`,
      '分数×整数'
    );
  } else if (type === 1) {
    // 割合（百分率）
    const base = pick([100, 200, 500, 50, 400]);
    const rate = pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80]);
    const ans = base * rate / 100;
    const wrongs = nearbyWrongs(ans, 3, 5, base / 10);
    return makeChoice(
      `${base}円の${rate}%はいくらですか？`,
      ans,
      wrongs,
      `${base} × ${rate}/100 ＝ ${base} × 0.${rate < 10 ? '0' + rate : rate} ＝ ${ans}円`,
      '割合（%）'
    );
  } else {
    // 分数 ÷ 整数
    const n = random(2, 4);
    const denom = random(2, 6);
    const numer = random(1, denom - 1);
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const newDenom = denom * n;
    const g = gcd(numer, newDenom);
    const ansNumer = numer / g;
    const ansDenom = newDenom / g;
    const ans = ansDenom === 1 ? String(ansNumer) : `${ansNumer}/${ansDenom}`;
    const wrongs = [`${numer}/${denom + n}`, `${numer * n}/${denom}`, `${numer + 1}/${newDenom}`];
    return makeChoice(
      `${numer}/${denom} ÷ ${n} ＝ □`,
      ans,
      wrongs,
      `分母に${n}をかけます：${numer}/${denom}×${n} ＝ ${numer}/${newDenom}${g > 1 ? ` ＝ ${ans}（約分）` : ''}`,
      '分数÷整数'
    );
  }
}

// =============================================
// 中学1年生 — 正負の数・一次方程式
// =============================================
const juniorHighQuestions1 = [
  () => {
    const a = random(1, 10);
    const b = random(1, 10);
    const ans = -(a + b);
    return makeChoice(`(ー${a}) ＋ (ー${b}) ＝ □`, ans, nearbyWrongs(ans, 3, 1, 5), `負の数どうしの足し算：ー${a + b}`, '正負の数');
  },
  () => {
    const a = random(1, 10);
    const b = random(1, a - 1);
    const ans = -(a - b);
    return makeChoice(`(ー${a}) ＋ ${b} ＝ □`, ans, nearbyWrongs(ans, 3, 1, 5), `ー${a} ＋ ${b} ＝ ー${a - b}`, '正負の数');
  },
  () => {
    const a = random(1, 10);
    const b = random(1, 10);
    const ans = a + b;
    return makeChoice(`${a} ー (ー${b}) ＝ □`, ans, nearbyWrongs(ans, 3, 1, 5), `負の数を引くと正の数を足すことと同じ：${a} ＋ ${b} ＝ ${ans}`, '正負の数');
  },
  () => {
    const ans = random(2, 9);
    const b = random(1, 20);
    const c = ans + b;
    return makeChoice(`x ＋ ${b} ＝ ${c}　→　x ＝ □`, ans, nearbyWrongs(ans, 3, 1, 5), `両辺から${b}を引く：x ＝ ${c} ー ${b} ＝ ${ans}`, '一次方程式');
  },
  () => {
    const ans = random(2, 9);
    const a = random(2, 5);
    const c = a * ans;
    return makeChoice(`${a}x ＝ ${c}　→　x ＝ □`, ans, nearbyWrongs(ans, 3, 1, 5), `両辺を${a}で割る：x ＝ ${c} ÷ ${a} ＝ ${ans}`, '一次方程式');
  },
  () => {
    const ans = random(1, 8);
    const a = random(2, 4);
    const b = random(1, 10);
    const c = a * ans + b;
    return makeChoice(`${a}x ＋ ${b} ＝ ${c}　→　x ＝ □`, ans, nearbyWrongs(ans, 3, 1, 5), `${b}を移項して${a}で割る：x ＝ (${c}ー${b}) ÷ ${a} ＝ ${ans}`, '一次方程式');
  },
  () => {
    const a = random(-8, -1);
    const b = random(1, 8);
    const ans = a * b;
    return makeChoice(`(${a}) × ${b} ＝ □`, ans, nearbyWrongs(ans, 3, 2, 10), `負×正＝負：${ans}`, '正負の数の乗法');
  },
  () => {
    const a = random(-6, -2);
    const b = random(-6, -2);
    const ans = a * b;
    return makeChoice(`(${a}) × (${b}) ＝ □`, ans, nearbyWrongs(ans, 3, 2, 10), `負×負＝正：${ans}`, '正負の数の乗法');
  },
];

function grade7() {
  return pick(juniorHighQuestions1)();
}

// =============================================
// 中学2年生 — 文字式・連立方程式・多項式
// =============================================
const juniorHighQuestions2 = [
  () => {
    const a = random(2, 5);
    const b = random(1, 6);
    const c = random(1, 4);
    const d = random(1, 6);
    // (a + bx) + (c + dx) = (a+c) + (b+d)x
    const sumConst = a + c;
    const sumCoef = b + d;
    const ans = `${sumCoef}x＋${sumConst}`;
    const wrongs = [`${sumCoef + 1}x＋${sumConst}`, `${sumCoef}x＋${sumConst + 1}`, `${sumCoef - 1}x＋${sumConst + 2}`];
    return makeChoice(
      `(${a}＋${b}x) ＋ (${c}＋${d}x) ＝ □`,
      ans, wrongs,
      `同類項をまとめる：(${b}＋${d})x ＋ (${a}＋${c}) ＝ ${ans}`,
      '文字式の計算'
    );
  },
  () => {
    const a = random(2, 6);
    const b = random(2, 6);
    const c = random(2, 6);
    const d = random(2, 6);
    // ax + by = c, dx + ey = f の連立方程式（簡単な整数解）
    const x = random(1, 4);
    const y = random(1, 4);
    const rhs1 = a * x + b * y;
    const rhs2 = c * x + d * y;
    return makeChoice(
      `連立方程式\n${a}x ＋ ${b}y ＝ ${rhs1}\n${c}x ＋ ${d}y ＝ ${rhs2}\nのとき、x の値は？`,
      x,
      nearbyWrongs(x, 3, 1, 4),
      `解は x＝${x}、y＝${y}。代入すると：${a}×${x}＋${b}×${y}＝${rhs1} ✓`,
      '連立方程式'
    );
  },
  () => {
    const a = random(2, 5);
    const b = random(1, 8);
    const exp = a * a - 2 * a * b + b * b; // (a-b)^2
    return makeChoice(
      `(x ＋ ${a})(x ＋ ${b}) を展開すると？\n（x² の係数は1）`,
      `x²＋${a + b}x＋${a * b}`,
      [`x²＋${a * b}x＋${a + b}`, `x²＋${a + b + 1}x＋${a * b}`, `x²＋${a + b}x＋${a * b + 1}`],
      `(x＋a)(x＋b) ＝ x²＋(a＋b)x＋ab\n${a}＋${b}＝${a + b}、${a}×${b}＝${a * b}`,
      '多項式の展開'
    );
  },
  () => {
    const a = random(2, 6);
    const sq = a * a;
    return makeChoice(
      `(x ＋ ${a})² を展開すると？`,
      `x²＋${2 * a}x＋${sq}`,
      [`x²＋${2 * a + 1}x＋${sq}`, `x²＋${2 * a}x＋${sq + 1}`, `x²＋${a}x＋${sq}`],
      `(x＋a)² ＝ x²＋2ax＋a²\n2×${a}＝${2 * a}、${a}²＝${sq}`,
      '乗法公式'
    );
  },
  () => {
    const a = random(2, 6);
    const sq = a * a;
    return makeChoice(
      `(x ＋ ${a})(x ー ${a}) を展開すると？`,
      `x²ー${sq}`,
      [`x²＋${sq}`, `x²ー${2 * a}x＋${sq}`, `x²ー${a}x＋${sq}`],
      `(x＋a)(x－a) ＝ x²－a²\na²＝${sq}`,
      '乗法公式（和と差の積）'
    );
  },
];

function grade8() {
  return pick(juniorHighQuestions2)();
}

// =============================================
// 中学3年生 — 二次方程式・平方根・二次関数
// =============================================
const juniorHighQuestions3 = [
  () => {
    const r1 = random(1, 6);
    const r2 = random(1, 6);
    const b = -(r1 + r2);
    const c = r1 * r2;
    const bStr = b < 0 ? `ー${-b}` : `＋${b}`;
    const cStr = c < 0 ? `ー${-c}` : `＋${c}`;
    return makeChoice(
      `x² ${bStr}x ${cStr} ＝ 0 の解は？（小さい順）`,
      `x＝${Math.min(r1, r2)}, ${Math.max(r1, r2)}`,
      [
        `x＝${Math.min(r1, r2) + 1}, ${Math.max(r1, r2)}`,
        `x＝${Math.min(r1, r2)}, ${Math.max(r1, r2) + 1}`,
        `x＝${Math.min(r1, r2) - 1}, ${Math.max(r1, r2) + 2}`,
      ],
      `因数分解：(x－${r1})(x－${r2}) ＝ 0 → x＝${r1} または x＝${r2}`,
      '二次方程式（因数分解）'
    );
  },
  () => {
    const n = pick([4, 9, 16, 25, 36, 49]);
    const sq = Math.sqrt(n);
    return makeChoice(
      `√${n} の値は？`,
      sq,
      nearbyWrongs(sq, 3, 1, 3),
      `√${n} ＝ ${sq}（${sq}² ＝ ${n}）`,
      '平方根'
    );
  },
  () => {
    const a = random(2, 5);
    const n = a * a * random(2, 4);
    const inner = n / (a * a);
    const ans = `${a}√${inner}`;
    const wrongs = [`${a + 1}√${inner}`, `${a}√${inner + 1}`, `${a - 1}√${inner}`];
    return makeChoice(
      `√${n} を簡単にすると？`,
      ans,
      wrongs,
      `√${n} ＝ √(${a * a}×${inner}) ＝ ${a}√${inner}`,
      '平方根の変形'
    );
  },
  () => {
    const a = random(1, 4);
    const h = random(-3, 3);
    const k = random(-5, 5);
    // y = a(x-h)^2 + k の頂点
    return makeChoice(
      `y ＝ ${a}(x ${h >= 0 ? 'ー' + h : '＋' + (-h)})² ＋ (${k}) の頂点の座標は？`,
      `(${h}, ${k})`,
      [`(${-h}, ${k})`, `(${h}, ${-k})`, `(${h + 1}, ${k})`],
      `y ＝ a(x－p)²＋q の頂点は (p, q)。\nよって頂点は (${h}, ${k})`,
      '二次関数の頂点'
    );
  },
  () => {
    const r = pick([1, 2, 3, 4, 5, 6]);
    const r2 = r * r;
    return makeChoice(
      `x² ＝ ${r2} を解くと？`,
      `x ＝ ±${r}`,
      [`x ＝ ${r}`, `x ＝ ±${r + 1}`, `x ＝ ±${r - 1}`],
      `x² ＝ ${r2} → x ＝ ±√${r2} ＝ ±${r}`,
      '二次方程式（平方根）'
    );
  },
];

function grade9() {
  return pick(juniorHighQuestions3)();
}

// =============================================
// 高校1年生 — 二次関数・三角比・数列
// =============================================
const highSchoolQuestions1 = [
  () => {
    const a = pick([1, 2, 3]);
    const p = pick([-3, -2, -1, 0, 1, 2, 3]);
    const q = pick([-4, -3, -2, -1, 0, 1, 2, 3, 4]);
    // y = a(x-p)^2 + q の最小値（a>0の場合）
    return makeChoice(
      `y ＝ ${a}(x ${p >= 0 ? 'ー' + p : '＋' + (-p)})² ＋ ${q}（${a > 0 ? 'a＞0' : ''}）の最小値は？`,
      q,
      nearbyWrongs(q, 3, 1, 5),
      `a＞0 なので x＝${p} のとき最小値 y＝${q}`,
      '二次関数の最大・最小'
    );
  },
  () => {
    const angles = [
      { deg: 0, sin: '0', cos: '1', tan: '0' },
      { deg: 30, sin: '1/2', cos: '√3/2', tan: '1/√3' },
      { deg: 45, sin: '√2/2', cos: '√2/2', tan: '1' },
      { deg: 60, sin: '√3/2', cos: '1/2', tan: '√3' },
      { deg: 90, sin: '1', cos: '0', tan: '定義なし' },
    ];
    const a = pick(angles);
    const func = pick(['sin', 'cos']);
    const val = func === 'sin' ? a.sin : a.cos;
    const wrongs = ['0', '1/2', '√2/2', '√3/2', '1'].filter(v => v !== val).slice(0, 3);
    return makeChoice(
      `${func} ${a.deg}° ＝ □`,
      val,
      wrongs,
      `${func} ${a.deg}° ＝ ${val}（三角比の値）`,
      '三角比'
    );
  },
  () => {
    // 等差数列
    const a1 = random(1, 10);
    const d = random(1, 5);
    const n = random(5, 10);
    const ans = a1 + (n - 1) * d;
    return makeChoice(
      `初項 ${a1}、公差 ${d} の等差数列の第${n}項は？`,
      ans,
      nearbyWrongs(ans, 3, 2, 10),
      `an ＝ a1 ＋ (n－1)d ＝ ${a1} ＋ ${n - 1}×${d} ＝ ${ans}`,
      '等差数列'
    );
  },
  () => {
    // 等比数列
    const a1 = pick([1, 2, 3]);
    const r = pick([2, 3]);
    const n = random(3, 6);
    const ans = a1 * Math.pow(r, n - 1);
    return makeChoice(
      `初項 ${a1}、公比 ${r} の等比数列の第${n}項は？`,
      ans,
      nearbyWrongs(ans, 3, 5, 30),
      `an ＝ a1 × rⁿ⁻¹ ＝ ${a1} × ${r}^${n - 1} ＝ ${ans}`,
      '等比数列'
    );
  },
  () => {
    // 二次方程式の判別式
    const b = random(-4, 4);
    const c = random(-6, 6);
    const D = b * b - 4 * c;
    const result = D > 0 ? '2つの実数解' : D === 0 ? '重解（1つの解）' : '実数解なし';
    const wrongs = ['2つの実数解', '重解（1つの解）', '実数解なし'].filter(v => v !== result);
    return makeChoice(
      `x² ${b >= 0 ? '＋' + b : 'ー' + (-b)}x ${c >= 0 ? '＋' + c : 'ー' + (-c)} ＝ 0 の解の種類は？`,
      result,
      wrongs,
      `判別式 D ＝ b²－4ac ＝ ${b}²－4×${c} ＝ ${D}\nD${D > 0 ? '＞0' : D === 0 ? '＝0' : '＜0'} なので${result}`,
      '二次方程式の判別式'
    );
  },
];

function grade10() {
  return pick(highSchoolQuestions1)();
}

// =============================================
// 高校2年生 — 指数・対数・微分
// =============================================
const highSchoolQuestions2 = [
  () => {
    const bases = [
      { base: 2, val: 8, exp: 3 },
      { base: 2, val: 16, exp: 4 },
      { base: 3, val: 9, exp: 2 },
      { base: 3, val: 27, exp: 3 },
      { base: 5, val: 25, exp: 2 },
      { base: 10, val: 1000, exp: 3 },
    ];
    const q = pick(bases);
    return makeChoice(
      `log_${q.base} ${q.val} ＝ □`,
      q.exp,
      nearbyWrongs(q.exp, 3, 1, 3),
      `${q.base}^${q.exp} ＝ ${q.val} なので log_${q.base} ${q.val} ＝ ${q.exp}`,
      '対数の計算'
    );
  },
  () => {
    const a = random(2, 4);
    const n = random(2, 4);
    const ans = Math.pow(a, n);
    return makeChoice(
      `${a}^${n} ＝ □`,
      ans,
      nearbyWrongs(ans, 3, 2, 15),
      `${a}^${n} ＝ ${Array(n).fill(a).join('×')} ＝ ${ans}`,
      '指数の計算'
    );
  },
  () => {
    // 微分（多項式）y = ax^n の導関数
    const a = random(2, 5);
    const n = random(2, 4);
    const da = a * n;
    const dn = n - 1;
    const ans = dn === 1 ? `${da}x` : `${da}x^${dn}`;
    const wrongs = [
      dn === 1 ? `${da + 1}x` : `${da + 1}x^${dn}`,
      dn === 1 ? `${da}x^2` : `${da}x^${dn + 1}`,
      dn === 1 ? `${da - 1}x` : `${da - 1}x^${dn}`,
    ];
    return makeChoice(
      `y ＝ ${a}x^${n} を x で微分すると？`,
      ans,
      wrongs,
      `(ax^n)' ＝ nax^(n-1)\n${a}×${n} ＝ ${da}、指数は ${n}－1 ＝ ${dn}`,
      '微分（基本）'
    );
  },
  () => {
    // 指数法則
    const a = random(2, 4);
    const m = random(2, 4);
    const n = random(2, 4);
    const ans = a ** (m + n);
    return makeChoice(
      `${a}^${m} × ${a}^${n} ＝ □`,
      ans,
      nearbyWrongs(ans, 3, 10, 50),
      `指数法則：a^m × a^n ＝ a^(m＋n)\n${a}^${m + n} ＝ ${ans}`,
      '指数法則'
    );
  },
  () => {
    // 対数の性質
    const cases = [
      { q: 'log 2 ＋ log 5 ＝ □（底は10）', ans: '1', explanation: 'log(2×5) ＝ log10 ＝ 1' },
      { q: 'log 100 ＝ □（底は10）', ans: '2', explanation: '10² ＝ 100 なので log₁₀100 ＝ 2' },
      { q: 'log 1 ＝ □（底は10）', ans: '0', explanation: '10⁰ ＝ 1 なので log₁₀1 ＝ 0' },
    ];
    const c = pick(cases);
    const wrongs = ['0', '1', '2', '-1', '3'].filter(v => v !== c.ans).slice(0, 3);
    return makeChoice(c.q, c.ans, wrongs, c.explanation, '対数の性質');
  },
];

function grade11() {
  return pick(highSchoolQuestions2)();
}

// =============================================
// 高校3年生 — 積分・数列・確率
// =============================================
const highSchoolQuestions3 = [
  () => {
    // 不定積分 ∫x^n dx
    const n = random(1, 4);
    const a = random(1, 4);
    const num = a;
    const denom = n + 1;
    const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
    const g = gcd(num, denom);
    const ansCoef = num / g;
    const ansDenom = denom / g;
    const ans = ansDenom === 1
      ? `${ansCoef}x^${n + 1} ＋ C`
      : `${ansCoef}/${ansDenom}・x^${n + 1} ＋ C`;
    const wrongs = [
      `${a}x^${n} ＋ C`,
      `${a}/${n}・x^${n + 1} ＋ C`,
      `${a}/${n + 2}・x^${n + 1} ＋ C`,
    ];
    return makeChoice(
      `∫ ${a}x^${n} dx ＝ □`,
      ans,
      wrongs,
      `∫ax^n dx ＝ a/(n＋1)×x^(n+1)＋C\n${a}/(${n}＋1) ＝ ${a}/${n + 1}${g > 1 ? `＝${ansCoef}/${ansDenom}` : ''}`,
      '不定積分'
    );
  },
  () => {
    // 定積分 ∫_0^b x dx = b²/2
    const b = random(2, 5);
    const ans = b * b / 2;
    const wrongs = [b * b, b, b * b / 2 + 1];
    return makeChoice(
      `∫₀^${b} x dx ＝ □`,
      ans,
      wrongs.map(String),
      `[x²/2]₀^${b} ＝ ${b}²/2 ー 0 ＝ ${ans}`,
      '定積分'
    );
  },
  () => {
    // 数列の和（等差）
    const a1 = random(1, 5);
    const d = random(1, 4);
    const n = random(5, 10);
    const an = a1 + (n - 1) * d;
    const sum = n * (a1 + an) / 2;
    return makeChoice(
      `初項 ${a1}、公差 ${d} の等差数列の\n初項から第${n}項までの和は？`,
      sum,
      nearbyWrongs(sum, 3, 5, 20),
      `Sn ＝ n(a1＋an)/2 ＝ ${n}×(${a1}＋${an})/2 ＝ ${sum}`,
      '等差数列の和'
    );
  },
  () => {
    // 確率
    const total = pick([4, 5, 6]);
    const fav = random(1, total - 1);
    const numStr = `${fav}/${total}`;
    const probOptions = [];
    for (let i = 1; i < total; i++) {
      probOptions.push(`${i}/${total}`);
    }
    const wrongs = probOptions.filter(v => v !== numStr).slice(0, 3);
    return makeChoice(
      `${total}枚のカード（1〜${total}）から1枚引くとき、\n${fav}以下の数が出る確率は？`,
      numStr,
      wrongs,
      `${fav}以下の結果は ${fav} 通り、全体は ${total} 通り\n確率 ＝ ${fav}/${total}`,
      '確率'
    );
  },
  () => {
    // 等比数列の和
    const a1 = random(1, 3);
    const r = pick([2, 3]);
    const n = random(3, 6);
    const sum = a1 * (Math.pow(r, n) - 1) / (r - 1);
    return makeChoice(
      `初項 ${a1}、公比 ${r} の等比数列の\n初項から第${n}項までの和は？`,
      sum,
      nearbyWrongs(sum, 3, 5, 30),
      `Sn ＝ a1(r^n－1)/(r－1) ＝ ${a1}×(${r}^${n}－1)/(${r}－1) ＝ ${sum}`,
      '等比数列の和'
    );
  },
];

function grade12() {
  return pick(highSchoolQuestions3)();
}

// =============================================
// メイン：学年に応じて問題を生成
// =============================================
const generators = {
  1: grade1,
  2: grade2,
  3: grade3,
  4: grade4,
  5: grade5,
  6: grade6,
  7: grade7,
  8: grade8,
  9: grade9,
  10: grade10,
  11: grade11,
  12: grade12,
};

export function generateQuestions(gradeLevel, count = 10) {
  const gen = generators[gradeLevel];
  if (!gen) return [];
  const questions = [];
  for (let i = 0; i < count; i++) {
    const q = gen();
    questions.push({ ...q, id: i });
  }
  return questions;
}

export const GRADE_INFO = [
  { level: 1, label: '小学1年生', emoji: '🌱', color: '#FFB347', school: '小学校' },
  { level: 2, label: '小学2年生', emoji: '🌼', color: '#FF9999', school: '小学校' },
  { level: 3, label: '小学3年生', emoji: '🌸', color: '#FFD700', school: '小学校' },
  { level: 4, label: '小学4年生', emoji: '🌺', color: '#98FB98', school: '小学校' },
  { level: 5, label: '小学5年生', emoji: '🍀', color: '#87CEEB', school: '小学校' },
  { level: 6, label: '小学6年生', emoji: '⭐', color: '#DDA0DD', school: '小学校' },
  { level: 7, label: '中学1年生', emoji: '📐', color: '#4FC3F7', school: '中学校' },
  { level: 8, label: '中学2年生', emoji: '📏', color: '#29B6F6', school: '中学校' },
  { level: 9, label: '中学3年生', emoji: '🔢', color: '#0288D1', school: '中学校' },
  { level: 10, label: '高校1年生', emoji: '📊', color: '#AB47BC', school: '高校' },
  { level: 11, label: '高校2年生', emoji: '📈', color: '#8E24AA', school: '高校' },
  { level: 12, label: '高校3年生', emoji: '🎓', color: '#6A1B9A', school: '高校' },
];
