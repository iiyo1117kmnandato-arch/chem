const substances = [
  {
    id: "kmno4-acid", name: "過マンガン酸カリウム", formula: "KMnO₄", category: "oxidizer",
    condition: "酸性（H⁺を含む）", before: "MnO₄⁻", after: "Mn²⁺",
    half: "MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O"
  },
  {
    id: "kmno4-neutral", name: "過マンガン酸カリウム", formula: "KMnO₄", category: "oxidizer",
    condition: "中性・弱塩基性", before: "MnO₄⁻", after: "MnO₂",
    half: "MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻"
  },
  {
    id: "mno2-acid", name: "二酸化マンガン", formula: "MnO₂", category: "oxidizer",
    condition: "酸性", before: "MnO₂", after: "Mn²⁺",
    half: "MnO₂ + 4H⁺ + 2e⁻ → Mn²⁺ + 2H₂O"
  },
  {
    id: "k2cr2o7-acid", name: "二クロム酸カリウム", formula: "K₂Cr₂O₇", category: "oxidizer",
    condition: "酸性（H⁺を含む）", before: "Cr₂O₇²⁻", after: "Cr³⁺",
    half: "Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O"
  },
  {
    id: "conc-hno3", name: "濃硝酸", formula: "HNO₃", category: "oxidizer",
    condition: "濃硝酸", before: "NO₃⁻", after: "NO₂",
    half: "NO₃⁻ + 2H⁺ + e⁻ → NO₂ + H₂O"
  },
  {
    id: "dil-hno3", name: "希硝酸", formula: "HNO₃", category: "oxidizer",
    condition: "希硝酸", before: "NO₃⁻", after: "NO",
    half: "NO₃⁻ + 4H⁺ + 3e⁻ → NO + 2H₂O"
  },
  {
    id: "hot-conc-h2so4", name: "熱濃硫酸", formula: "H₂SO₄", category: "oxidizer",
    condition: "加熱した濃硫酸", before: "SO₄²⁻", after: "SO₂",
    half: "SO₄²⁻ + 4H⁺ + 2e⁻ → SO₂ + 2H₂O"
  },
  {
    id: "cl2", name: "塩素", formula: "Cl₂", category: "oxidizer",
    condition: "通常の酸化還元反応", before: "Cl₂", after: "Cl⁻",
    half: "Cl₂ + 2e⁻ → 2Cl⁻"
  },
  {
    id: "o2", name: "酸素", formula: "O₂", category: "oxidizer",
    condition: "酸化剤として", before: "O₂", after: "H₂O",
    half: "O₂ + 4H⁺ + 4e⁻ → 2H₂O"
  },
  {
    id: "o3", name: "オゾン", formula: "O₃", category: "oxidizer",
    condition: "酸性溶液を含む反応", before: "O₃", after: "O₂",
    half: "O₃ + 2H⁺ + 2e⁻ → O₂ + H₂O"
  },
  {
    id: "h2o2-oxidizer", name: "過酸化水素", formula: "H₂O₂", category: "oxidizer",
    condition: "酸化剤として（酸性）", before: "H₂O₂", after: "H₂O",
    half: "H₂O₂ + 2H⁺ + 2e⁻ → 2H₂O"
  },
  {
    id: "so2-oxidizer", name: "二酸化硫黄", formula: "SO₂", category: "oxidizer",
    condition: "酸化剤として、強い還元剤と反応", before: "SO₂", after: "S",
    half: "SO₂ + 4H⁺ + 4e⁻ → S + 2H₂O"
  },
  {
    id: "na", name: "ナトリウム", formula: "Na", category: "reducer",
    condition: "単体として電子を放出", before: "Na", after: "Na⁺",
    half: "Na → Na⁺ + e⁻"
  },
  {
    id: "h2", name: "水素", formula: "H₂", category: "reducer",
    condition: "還元剤として酸化", before: "H₂", after: "H⁺",
    half: "H₂ → 2H⁺ + 2e⁻"
  },
  {
    id: "sncl2", name: "塩化スズ(II)", formula: "SnCl₂", category: "reducer",
    condition: "Sn²⁺が酸化される", before: "Sn²⁺", after: "Sn⁴⁺",
    half: "Sn²⁺ → Sn⁴⁺ + 2e⁻"
  },
  {
    id: "feso4", name: "硫酸鉄(II)", formula: "FeSO₄", category: "reducer",
    condition: "Fe²⁺が酸化される", before: "Fe²⁺", after: "Fe³⁺",
    half: "Fe²⁺ → Fe³⁺ + e⁻"
  },
  {
    id: "h2s", name: "硫化水素", formula: "H₂S", category: "reducer",
    condition: "硫黄が生成する場合", before: "H₂S", after: "S",
    half: "H₂S → S + 2H⁺ + 2e⁻"
  },
  {
    id: "ki", name: "ヨウ化カリウム", formula: "KI", category: "reducer",
    condition: "I⁻が酸化される", before: "I⁻", after: "I₂",
    half: "2I⁻ → I₂ + 2e⁻"
  },
  {
    id: "h2c2o4", name: "シュウ酸", formula: "(COOH)₂", category: "reducer",
    condition: "酸性水溶液中", before: "H₂C₂O₄", after: "CO₂",
    half: "H₂C₂O₄ → 2CO₂ + 2H⁺ + 2e⁻"
  },
  {
    id: "na2c2o4", name: "シュウ酸ナトリウム", formula: "Na₂C₂O₄", category: "reducer",
    condition: "シュウ酸イオンが酸化される", before: "C₂O₄²⁻", after: "CO₂",
    half: "C₂O₄²⁻ → 2CO₂ + 2e⁻"
  },
  {
    id: "na2s2o3", name: "チオ硫酸ナトリウム", formula: "Na₂S₂O₃", category: "reducer",
    condition: "ヨウ素と反応する場合", before: "S₂O₃²⁻", after: "S₄O₆²⁻",
    half: "2S₂O₃²⁻ → S₄O₆²⁻ + 2e⁻"
  },
  {
    id: "so2-reducer", name: "二酸化硫黄", formula: "SO₂", category: "reducer",
    condition: "還元剤として酸化", before: "SO₂", after: "SO₄²⁻",
    half: "SO₂ + 2H₂O → SO₄²⁻ + 4H⁺ + 2e⁻"
  },
  {
    id: "h2o2-reducer", name: "過酸化水素", formula: "H₂O₂", category: "reducer",
    condition: "還元剤として酸化", before: "H₂O₂", after: "O₂",
    half: "H₂O₂ → O₂ + 2H⁺ + 2e⁻"
  }
];

function normalizeText(value) {
  let text = value.trim();
  const subReverse = {"₀":"0","₁":"1","₂":"2","₃":"3","₄":"4","₅":"5","₆":"6","₇":"7","₈":"8","₉":"9"};
  const supReverse = {"⁰":"0","¹":"1","²":"2","³":"3","⁴":"4","⁵":"5","⁶":"6","⁷":"7","⁸":"8","⁹":"9",
                      "⁺":"+","⁻":"-"};
  text = text.replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)([⁺⁻])/g, (_, digits, sign) => {
    const asciiDigits = digits.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, c => supReverse[c]);
    const asciiSign = sign === "⁺" ? "+" : "-";
    return `^${asciiDigits}${asciiSign}`;
  });
  text = text.replace(/[₀₁₂₃₄₅₆₇₈₉]/g, c => subReverse[c]);
  text = text.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]/g, c => supReverse[c]);
  text = text.replace(/[＝=]/g, "=");
  text = text.replace(/[→⇨⇒]/g, "->");
  text = text.replace(/\s+/g, "");
  text = text.replace(/[·・]/g, "+");
  return text;
}

function parseFormula(formula) {
  const text = normalizeText(formula);
  if (!text) return null;
  let charge = 0;
  let body = text;
  const explicitCharge = text.match(/\^(\d*)([+-])$/);
  if (explicitCharge) {
    const amount = explicitCharge[1] ? Number(explicitCharge[1]) : 1;
    charge = explicitCharge[2] === "+" ? amount : -amount;
    body = text.slice(0, explicitCharge.index);
  } else {
    const simpleIonCharge = text.match(/^([A-Z][a-z]?)([2-9])([+-])$/);
    if (simpleIonCharge) {
      const amount = Number(simpleIonCharge[2]);
      charge = simpleIonCharge[3] === "+" ? amount : -amount;
      body = simpleIonCharge[1];
    } else {
      const chargeMatch = text.match(/([+-])$/);
      if (chargeMatch) {
        charge = chargeMatch[1] === "+" ? 1 : -1;
        body = text.slice(0, chargeMatch.index);
      }
    }
  }

  if (!body) return null;
  const counts = {};
  let position = 0;

  function parseGroup(closing = null) {
    const groupCounts = {};
    let hasTerm = false;
    while (position < body.length) {
      const char = body[position];
      if (char === ")" || char === "]") {
        if (!closing || char !== closing) return null;
        position += 1;
        return { counts: groupCounts, hasTerm };
      }

      let termCounts;
      if (char === "(" || char === "[") {
        position += 1;
        const group = parseGroup(char === "(" ? ")" : "]");
        if (!group || !group.hasTerm) return null;
        termCounts = group.counts;
      } else {
        const elementMatch = body.slice(position).match(/^[A-Z][a-z]?/);
        if (!elementMatch) return null;
        position += elementMatch[0].length;
        termCounts = { [elementMatch[0]]: 1 };
      }

      const numberMatch = body.slice(position).match(/^\d+/);
      const multiplier = numberMatch ? Number(numberMatch[0]) : 1;
      if (!Number.isSafeInteger(multiplier) || multiplier < 1) return null;
      if (numberMatch) position += numberMatch[0].length;
      for (const [element, count] of Object.entries(termCounts)) {
        groupCounts[element] = (groupCounts[element] || 0) + count * multiplier;
      }
      hasTerm = true;
    }
    return closing ? null : { counts: groupCounts, hasTerm };
  }

  const parsed = parseGroup();
  if (!parsed || position !== body.length || !parsed.hasTerm) return null;
  Object.assign(counts, parsed.counts);
  return { counts, charge };
}

function isFormulaEquivalent(input, accepted) {
  const a = parseFormula(input);
  const b = parseFormula(accepted);
  if (!a || !b) return false;
  const keys = new Set([...Object.keys(a.counts), ...Object.keys(b.counts)]);
  for (const key of keys) {
    if ((a.counts[key] || 0) !== (b.counts[key] || 0)) return false;
  }
  return a.charge === b.charge;
}

function canonicalEquation(input) {
  const text = input.trim().replace(/->|[⇨⇒]/g, "→").replace(/\s*→\s*/g, "→");
  const split = text.split("→");
  if (split.length !== 2) return null;
  function side(value) {
    const terms = value.trim().split(/\s+\+\s+/);
    if (!terms.length || terms.some(term => !term)) return null;
    const parsedTerms = [];
    for (const term of terms) {
      const match = term.trim().match(/^(\d+)?(.+)$/);
      if (!match) return null;
      const coefficient = match[1] ? Number(match[1]) : 1;
      const species = normalizeText(match[2]);
      const unitChargeSpecies = species.replace(/\^1?([+-])$/, "$1");
      if (!Number.isSafeInteger(coefficient) || coefficient < 1) return null;
      const formula = unitChargeSpecies === "e-" ? { counts: {}, charge: -1 } :
        unitChargeSpecies === "e+" ? { counts: {}, charge: 1 } : parseFormula(species);
      if (!formula) return null;
      const composition = Object.entries(formula.counts).sort(([a], [b]) => a.localeCompare(b));
      parsedTerms.push(JSON.stringify({ coefficient, composition, charge: formula.charge }));
    }
    return parsedTerms.sort().join("|");
  }
  const left = side(split[0]);
  const right = side(split[1]);
  return left === null || right === null ? null : `${left}=>${right}`;
}

function isAnswerCorrect(input, item, mode) {
  const target = mode === "half" ? item.half : item.after;
  if (mode === "half") {
    const canonicalInput = canonicalEquation(input);
    const canonicalTarget = canonicalEquation(target);
    if (canonicalInput && canonicalTarget && canonicalInput === canonicalTarget) return true;
    return false;
  }
  return isFormulaEquivalent(input, target);
}

const elements = ["H","He","Li","Be","B","C","N","O","F","Na","Mg","Al","Si","P","S","Cl","K","Ca","Mn","Fe","Cu","Zn","Sn","I"];
const keyboardValues = ["H","e","C","N","O","Na","Mg","Al","Si","P","S","Cl","K","Ca","Mn","Fe","Cu","Zn","Sn","I"];

function insertAtCursor(text) {
  const input = document.getElementById("answer-input");
  const start = input.selectionStart;
  const end = input.selectionEnd;
  input.setRangeText(text, start, end, "end");
  input.focus();
}

function setupKeyboard() {
  const elementRow = document.getElementById("elements-row");
  const symbolRow = document.getElementById("symbols-row");
  keyboardValues.forEach(value => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "key-button";
    button.textContent = value;
    button.addEventListener("click", () => insertAtCursor(value));
    elementRow.appendChild(button);
  });

  const symbolValues = [
    "₀","₁","₂","₃","₄","₅","₆","₇","₈","₉",
    "⁰","¹","²","³","⁴","⁵","⁶","⁷","⁸","⁹",
    "⁺","⁻","^","+","-","(",")","→"," + ","←"
  ];
  symbolValues.forEach(value => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "key-button";
    button.textContent = value;
    button.addEventListener("click", () => insertAtCursor(value));
    symbolRow.appendChild(button);
  });

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "key-button wide";
  deleteButton.textContent = "削除";
  deleteButton.addEventListener("click", () => {
    const input = document.getElementById("answer-input");
    const start = input.selectionStart;
    const end = input.selectionEnd;
    if (start === end && start > 0) input.setRangeText("", start - 1, end, "end");
    else input.setRangeText("", start, end, "end");
    input.focus();
  });
  symbolRow.appendChild(deleteButton);
}

let currentItem = null;
let currentMode = "random";

function getRandomItem() {
  return substances[Math.floor(Math.random() * substances.length)];
}

function getRandomMode() {
  const modes = ["forward", "half"];
  return modes[Math.floor(Math.random() * modes.length)];
}

function setQuestion() {
  currentItem = getRandomItem();
  const mode = currentMode === "random" ? getRandomMode() : currentMode;
  const categoryLabel = document.getElementById("category-label");
  const modeLabel = document.getElementById("mode-label");
  const questionText = document.getElementById("question-text");
  const conditionText = document.getElementById("condition-text");
  const answerInput = document.getElementById("answer-input");
  const answerLabel = document.getElementById("answer-label");
  const result = document.getElementById("result");

  categoryLabel.textContent = currentItem.category === "oxidizer" ? "酸化剤" : "還元剤";
  conditionText.textContent = `反応条件：${currentItem.condition}`;
  answerInput.value = "";
  result.hidden = true;

  if (mode === "forward") {
    modeLabel.textContent = "反応前 → 反応後";
    questionText.textContent = `${currentItem.name}（${currentItem.formula}）は、${currentItem.before} から何に変化しますか。`;
    answerLabel.textContent = "反応後の化学種";
  } else {
    modeLabel.textContent = "半反応式";
    questionText.textContent = `${currentItem.name}（${currentItem.formula}）の変化を、半反応式で入力してください。`;
    answerLabel.textContent = "半反応式";
  }
  currentItem.currentMode = mode;
  answerInput.focus();
}

function showResult() {
  const answerInput = document.getElementById("answer-input");
  const mode = currentItem.currentMode;
  const correct = isAnswerCorrect(answerInput.value, currentItem, mode);
  const result = document.getElementById("result");
  const resultTitle = document.getElementById("result-title");
  const explanation = document.getElementById("explanation");

  result.hidden = false;
  result.className = `result ${correct ? "correct" : "incorrect"}`;
  resultTitle.textContent = correct ? "正解" : "不正解";
  explanation.innerHTML = `
    <div><strong>反応前：</strong>${currentItem.before}</div>
    <div><strong>反応後：</strong>${currentItem.after}</div>
    <div><strong>反応条件：</strong>${currentItem.condition}</div>
    <div><strong>半反応式：</strong>${currentItem.half}</div>
  `;
}

function renderList(category = "all") {
  const container = document.getElementById("substance-list");
  const filtered = category === "all"
    ? substances
    : substances.filter(item => item.category === category);
  container.innerHTML = filtered.map(item => `
    <article class="substance-card">
      <h2>${item.name}（${item.formula}）</h2>
      <dl>
        <dt>区分</dt><dd>${item.category === "oxidizer" ? "酸化剤" : "還元剤"}</dd>
        <dt>反応前</dt><dd>${item.before}</dd>
        <dt>反応後</dt><dd>${item.after}</dd>
        <dt>反応条件</dt><dd>${item.condition}</dd>
        <dt>半反応式</dt><dd>${item.half}</dd>
      </dl>
    </article>
  `).join("");
}

function switchView(viewName) {
  document.querySelectorAll(".view").forEach(view => {
    view.classList.remove("is-active");
    view.hidden = true;
  });
  document.querySelectorAll(".nav-button").forEach(button => {
    button.classList.toggle("is-active", button.dataset.view === viewName);
  });
  const view = document.getElementById(`${viewName}-view`);
  view.hidden = false;
  view.classList.add("is-active");
}

document.querySelectorAll(".nav-button").forEach(button => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});

document.querySelectorAll(".mode-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".mode-button").forEach(other => other.classList.remove("is-active"));
    button.classList.add("is-active");
    currentMode = button.dataset.mode;
    setQuestion();
  });
});

document.querySelectorAll(".filter-button").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(other => other.classList.remove("is-active"));
    button.classList.add("is-active");
    renderList(button.dataset.category);
  });
});

document.getElementById("check-button").addEventListener("click", showResult);
document.getElementById("next-button").addEventListener("click", setQuestion);
document.getElementById("answer-input").addEventListener("keydown", event => {
  if (event.key === "Enter") showResult();
});

setupKeyboard();
renderList();
setQuestion();
