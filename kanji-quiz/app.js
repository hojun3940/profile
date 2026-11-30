// kanji-quiz — build of src/quiz.ts + src/main.ts + data/questions.json
const questions = [
  {
    "id": "q001",
    "sentence": "新規事業の計画を最後まで遂行する。",
    "target": "遂行",
    "answer": "すいこう",
    "distractors": ["ついこう", "すいぎょう", "ずいこう"],
    "otherValidReadings": [],
    "meaningKo": "수행 (끝까지 해냄)",
    "tags": ["N1", "business"]
  },
  {
    "id": "q002",
    "sentence": "為替の変動が今期の業績に大きく影響した。",
    "target": "為替",
    "answer": "かわせ",
    "distractors": ["いがえ", "ためかえ", "かわがえ"],
    "otherValidReadings": [],
    "meaningKo": "환, 환율 (외환)",
    "tags": ["N1", "business", "jukujikun"]
  },
  {
    "id": "q003",
    "sentence": "売掛金と買掛金を相殺して処理する。",
    "target": "相殺",
    "answer": "そうさい",
    "distractors": ["あいさい", "そうせつ", "しょうさい"],
    "otherValidReadings": ["そうさつ"],
    "meaningKo": "상쇄",
    "tags": ["N1", "business", "accounting"]
  },
  {
    "id": "q004",
    "sentence": "プロジェクトの進捗を週に一度報告してください。",
    "target": "進捗",
    "answer": "しんちょく",
    "distractors": ["しんしょう", "しんちょう", "しんほ"],
    "otherValidReadings": [],
    "meaningKo": "진척 (진행 상황)",
    "tags": ["N1", "business"]
  },
  {
    "id": "q005",
    "sentence": "設備の購入について稟議を上げる。",
    "target": "稟議",
    "answer": "りんぎ",
    "distractors": ["ひんぎ", "りんき", "ほんぎ"],
    "otherValidReadings": [],
    "meaningKo": "품의 (결재를 올림)",
    "tags": ["N1", "business"]
  },
  {
    "id": "q006",
    "sentence": "取引先と納期について折衝を重ねた。",
    "target": "折衝",
    "answer": "せっしょう",
    "distractors": ["せっちゅう", "おりしょう", "せっしょ"],
    "otherValidReadings": [],
    "meaningKo": "절충, 교섭 (협상)",
    "tags": ["N1", "business"]
  },
  {
    "id": "q007",
    "sentence": "契約書の所定の欄に押印をお願いします。",
    "target": "押印",
    "answer": "おういん",
    "distractors": ["おしいん", "こういん", "おうがん"],
    "otherValidReadings": [],
    "meaningKo": "날인 (도장을 찍음)",
    "tags": ["N1", "business"]
  },
  {
    "id": "q008",
    "sentence": "人材紹介会社に転職先を斡旋してもらった。",
    "target": "斡旋",
    "answer": "あっせん",
    "distractors": ["かんせん", "あっせい", "あくせん"],
    "otherValidReadings": [],
    "meaningKo": "알선",
    "tags": ["N1", "business"]
  },
  {
    "id": "q009",
    "sentence": "新制度は来年度から漸次導入される予定だ。",
    "target": "漸次",
    "answer": "ぜんじ",
    "distractors": ["ざんじ", "せんじ", "ぜんし"],
    "otherValidReadings": [],
    "meaningKo": "점차 (차츰)",
    "tags": ["N1", "business"]
  },
  {
    "id": "q010",
    "sentence": "説明会の会場で資料を頒布した。",
    "target": "頒布",
    "answer": "はんぷ",
    "distractors": ["ぶんぷ", "はんぶ", "へんぷ"],
    "otherValidReadings": [],
    "meaningKo": "배포 (나누어 줌)",
    "tags": ["N1", "business"]
  }
];
                        
             
                   
                 
                 
                        
                               
                    
                 
  

// 배열을 무작위로 섞는다 (Fisher–Yates)
function shuffle   (items     )      {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 정답 + 오답 3개를 섞어서 보기 4개를 만든다
function makeChoices(q          )           {
  return shuffle([q.answer, ...q.distractors]);
}

function isCorrect(q          , choice        )          {
  return choice === q.answer;
}



const app = document.querySelector                ('#app') ;
const order = shuffle(questions              );
let index = 0;
let score = 0;

function render() {
  if (index >= order.length) {
    app.innerHTML = `<h1>結果</h1><p>${order.length}問中 ${score}問正解</p>`;
    return;
  }

  const q = order[index];
  const sentenceHtml = q.sentence.replace(q.target, `<u>${q.target}</u>`);
  app.innerHTML = `
    <p>${index + 1} / ${order.length}</p>
    <p class="sentence">${sentenceHtml}</p>
    <div class="choices"></div>
    <p class="result"></p>
  `;

  const choicesEl = app.querySelector('.choices') ;
  const resultEl = app.querySelector('.result') ;

  for (const choice of makeChoices(q)) {
    const button = document.createElement('button');
    button.textContent = choice;
    button.addEventListener('click', () => {
      const correct = isCorrect(q, choice);
      if (correct) score++;
      resultEl.textContent = correct
        ? `⭕ 正解！ ${q.target}（${q.answer}）：${q.meaningKo}`
        : `❌ 不正解… 正解は「${q.answer}」：${q.meaningKo}`;
      choicesEl.querySelectorAll('button').forEach((b) => (b.disabled = true));

      const next = document.createElement('button');
      next.textContent = '次へ';
      next.addEventListener('click', () => {
        index++;
        render();
      });
      resultEl.after(next);
    });
    choicesEl.append(button);
  }
}

render();
