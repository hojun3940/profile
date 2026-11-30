// kanji-quiz — build of src/quiz.ts + src/main.ts + data/questions.json
const questions = [
  {
    "id": "q001",
    "sentence": "新規事業の計画を最後まで遂行する。",
    "target": "遂行",
    "answer": "すいこう",
    "distractors": [
      "ついこう",
      "すいぎょう",
      "ずいこう"
    ],
    "otherValidReadings": [],
    "meaningKo": "수행 (끝까지 해냄)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q002",
    "sentence": "為替の変動が今期の業績に大きく影響した。",
    "target": "為替",
    "answer": "かわせ",
    "distractors": [
      "いがえ",
      "ためかえ",
      "かわがえ"
    ],
    "otherValidReadings": [],
    "meaningKo": "환, 환율 (외환)",
    "tags": [
      "N1",
      "business",
      "jukujikun"
    ]
  },
  {
    "id": "q003",
    "sentence": "売掛金と買掛金を相殺して処理する。",
    "target": "相殺",
    "answer": "そうさい",
    "distractors": [
      "あいさい",
      "そうせつ",
      "しょうさい"
    ],
    "otherValidReadings": [
      "そうさつ"
    ],
    "meaningKo": "상쇄",
    "tags": [
      "N1",
      "business",
      "accounting"
    ]
  },
  {
    "id": "q004",
    "sentence": "プロジェクトの進捗を週に一度報告してください。",
    "target": "進捗",
    "answer": "しんちょく",
    "distractors": [
      "しんしょう",
      "しんちょう",
      "しんほ"
    ],
    "otherValidReadings": [],
    "meaningKo": "진척 (진행 상황)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q005",
    "sentence": "設備の購入について稟議を上げる。",
    "target": "稟議",
    "answer": "りんぎ",
    "distractors": [
      "ひんぎ",
      "りんき",
      "ほんぎ"
    ],
    "otherValidReadings": [],
    "meaningKo": "품의 (결재를 올림)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q006",
    "sentence": "取引先と納期について折衝を重ねた。",
    "target": "折衝",
    "answer": "せっしょう",
    "distractors": [
      "せっちゅう",
      "おりしょう",
      "せっしょ"
    ],
    "otherValidReadings": [],
    "meaningKo": "절충, 교섭 (협상)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q007",
    "sentence": "契約書の所定の欄に押印をお願いします。",
    "target": "押印",
    "answer": "おういん",
    "distractors": [
      "おしいん",
      "こういん",
      "おうがん"
    ],
    "otherValidReadings": [],
    "meaningKo": "날인 (도장을 찍음)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q008",
    "sentence": "人材紹介会社に転職先を斡旋してもらった。",
    "target": "斡旋",
    "answer": "あっせん",
    "distractors": [
      "かんせん",
      "あっせい",
      "あくせん"
    ],
    "otherValidReadings": [],
    "meaningKo": "알선",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q009",
    "sentence": "新制度は来年度から漸次導入される予定だ。",
    "target": "漸次",
    "answer": "ぜんじ",
    "distractors": [
      "ざんじ",
      "せんじ",
      "ぜんし"
    ],
    "otherValidReadings": [],
    "meaningKo": "점차 (차츰)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q010",
    "sentence": "説明会の会場で資料を頒布した。",
    "target": "頒布",
    "answer": "はんぷ",
    "distractors": [
      "ぶんぷ",
      "はんぶ",
      "へんぷ"
    ],
    "otherValidReadings": [],
    "meaningKo": "배포 (나누어 줌)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q011",
    "sentence": "設備投資の費用を五年かけて償却する。",
    "target": "償却",
    "answer": "しょうきゃく",
    "distractors": [
      "しょうかく",
      "じょうきゃく",
      "しょうきょう"
    ],
    "otherValidReadings": [],
    "meaningKo": "상각 (비용·부채를 나누어 처리)",
    "tags": [
      "N1",
      "business",
      "accounting"
    ]
  },
  {
    "id": "q012",
    "sentence": "売上は年々逓減している。",
    "target": "逓減",
    "answer": "ていげん",
    "distractors": [
      "たいげん",
      "ていへん",
      "ていがん"
    ],
    "otherValidReadings": [],
    "meaningKo": "체감 (점점 줄어듦)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q013",
    "sentence": "法令を遵守することが企業の責務だ。",
    "target": "遵守",
    "answer": "じゅんしゅ",
    "distractors": [
      "そんしゅ",
      "じゅんじゅ",
      "しゅんしゅ"
    ],
    "otherValidReadings": [],
    "meaningKo": "준수 (규칙을 지킴)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q014",
    "sentence": "新製品の品質に懸念が残る。",
    "target": "懸念",
    "answer": "けねん",
    "distractors": [
      "けんねん",
      "かんねん",
      "けいねん"
    ],
    "otherValidReadings": [],
    "meaningKo": "우려, 걱정",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q015",
    "sentence": "契約の義務を誠実に履行する。",
    "target": "履行",
    "answer": "りこう",
    "distractors": [
      "りぎょう",
      "ふっこう",
      "れいこう"
    ],
    "otherValidReadings": [],
    "meaningKo": "이행 (약속·의무를 실행함)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q016",
    "sentence": "出張費は月末にまとめて精算する。",
    "target": "精算",
    "answer": "せいさん",
    "distractors": [
      "しょうさん",
      "せいざん",
      "せんさん"
    ],
    "otherValidReadings": [],
    "meaningKo": "정산 (금액을 자세히 계산해 처리)",
    "tags": [
      "N1",
      "business",
      "accounting"
    ]
  },
  {
    "id": "q017",
    "sentence": "会議の趣旨を事前に共有する。",
    "target": "趣旨",
    "answer": "しゅし",
    "distractors": [
      "しゅうし",
      "しゅじ",
      "しゅがん"
    ],
    "otherValidReadings": [],
    "meaningKo": "취지 (목적, 의도)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q018",
    "sentence": "報告書から重要な部分を抜粋する。",
    "target": "抜粋",
    "answer": "ばっすい",
    "distractors": [
      "ぬきすい",
      "ばっさい",
      "はっすい"
    ],
    "otherValidReadings": [],
    "meaningKo": "발췌 (필요한 부분만 뽑음)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q019",
    "sentence": "提出された書類の内容を精査する。",
    "target": "精査",
    "answer": "せいさ",
    "distractors": [
      "せいざ",
      "しょうさ",
      "せいし"
    ],
    "otherValidReadings": [],
    "meaningKo": "정밀 조사 (자세히 살핌)",
    "tags": [
      "N1",
      "business"
    ]
  },
  {
    "id": "q020",
    "sentence": "納品された部品を検収する。",
    "target": "検収",
    "answer": "けんしゅう",
    "distractors": [
      "けんしゅ",
      "げんしゅう",
      "けんおさ"
    ],
    "otherValidReadings": [],
    "meaningKo": "검수 (납품물을 검사하고 받음)",
    "tags": [
      "N1",
      "business",
      "accounting"
    ]
  },
  {
    "id": "n1021",
    "sentence": "悪い印象を払拭するために努力した。",
    "target": "払拭",
    "answer": "ふっしょく",
    "distractors": [
      "ふつしき",
      "ほっしょく",
      "ふっしき"
    ],
    "otherValidReadings": [],
    "meaningKo": "불식 (말끔히 떨쳐냄)",
    "tags": [
      "N1"
    ]
  },
  {
    "id": "n1022",
    "sentence": "前任者の方針を踏襲する。",
    "target": "踏襲",
    "answer": "とうしゅう",
    "distractors": [
      "ふしゅう",
      "とうしゅ",
      "とうじゅう"
    ],
    "otherValidReadings": [],
    "meaningKo": "답습 (이전 방식을 그대로 따름)",
    "tags": [
      "N1"
    ]
  },
  {
    "id": "n1023",
    "sentence": "売上で競合他社を凌駕した。",
    "target": "凌駕",
    "answer": "りょうが",
    "distractors": [
      "りょうか",
      "りんが",
      "りょうき"
    ],
    "otherValidReadings": [],
    "meaningKo": "능가",
    "tags": [
      "N1"
    ]
  },
  {
    "id": "n1024",
    "sentence": "この問題は大きな混乱を惹起した。",
    "target": "惹起",
    "answer": "じゃっき",
    "distractors": [
      "じゃくき",
      "じゃき",
      "にゃっき"
    ],
    "otherValidReadings": [],
    "meaningKo": "야기 (일을 일으킴)",
    "tags": [
      "N1"
    ]
  },
  {
    "id": "n1025",
    "sentence": "台風で予定の変更を余儀なくされた。",
    "target": "余儀なく",
    "answer": "よぎなく",
    "distractors": [
      "よきなく",
      "あまぎなく",
      "よげなく"
    ],
    "otherValidReadings": [],
    "meaningKo": "어쩔 수 없이",
    "tags": [
      "N1"
    ]
  },
  {
    "id": "n1026",
    "sentence": "細かい点に拘泥しすぎないほうがいい。",
    "target": "拘泥",
    "answer": "こうでい",
    "distractors": [
      "くでい",
      "こうねい",
      "こうでん"
    ],
    "otherValidReadings": [],
    "meaningKo": "구애됨, 얽매임",
    "tags": [
      "N1"
    ]
  },
  {
    "id": "n1027",
    "sentence": "財政が逼迫している。",
    "target": "逼迫",
    "answer": "ひっぱく",
    "distractors": [
      "ひっせき",
      "ひつはく",
      "ひっはく"
    ],
    "otherValidReadings": [],
    "meaningKo": "핍박 (사정이 몹시 어려워짐)",
    "tags": [
      "N1"
    ]
  },
  {
    "id": "n1028",
    "sentence": "役人に賄賂を渡すのは犯罪だ。",
    "target": "賄賂",
    "answer": "わいろ",
    "distractors": [
      "まいろ",
      "わいる",
      "わいらく"
    ],
    "otherValidReadings": [],
    "meaningKo": "뇌물",
    "tags": [
      "N1"
    ]
  },
  {
    "id": "n1029",
    "sentence": "部長が社員の苦労を慰労した。",
    "target": "慰労",
    "answer": "いろう",
    "distractors": [
      "いらう",
      "いろ",
      "いりょう"
    ],
    "otherValidReadings": [],
    "meaningKo": "위로 (노고를 치하함)",
    "tags": [
      "N1"
    ]
  },
  {
    "id": "n1030",
    "sentence": "不正な処理を是正する。",
    "target": "是正",
    "answer": "ぜせい",
    "distractors": [
      "ぜしょう",
      "しせい",
      "ぜじょう"
    ],
    "otherValidReadings": [],
    "meaningKo": "시정 (바로잡음)",
    "tags": [
      "N1"
    ]
  },
  {
    "id": "n2001",
    "sentence": "天候が収穫に影響を与える。",
    "target": "影響",
    "answer": "えいきょう",
    "distractors": [
      "えいぎょう",
      "えんきょう",
      "えいこう"
    ],
    "otherValidReadings": [],
    "meaningKo": "영향",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2002",
    "sentence": "職場の環境を改善する。",
    "target": "環境",
    "answer": "かんきょう",
    "distractors": [
      "かんけい",
      "かんぎょう",
      "がんきょう"
    ],
    "otherValidReadings": [],
    "meaningKo": "환경",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2003",
    "sentence": "不思議な現象が起こった。",
    "target": "現象",
    "answer": "げんしょう",
    "distractors": [
      "げんぞう",
      "けんしょう",
      "げんじょう"
    ],
    "otherValidReadings": [],
    "meaningKo": "현상",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2004",
    "sentence": "若者の車離れが進む傾向にある。",
    "target": "傾向",
    "answer": "けいこう",
    "distractors": [
      "けいごう",
      "けっこう",
      "けいきょう"
    ],
    "otherValidReadings": [],
    "meaningKo": "경향",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2005",
    "sentence": "健康を維持するために運動する。",
    "target": "維持",
    "answer": "いじ",
    "distractors": [
      "いち",
      "いし",
      "ゆいじ"
    ],
    "otherValidReadings": [],
    "meaningKo": "유지",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2006",
    "sentence": "その主張には根拠がない。",
    "target": "根拠",
    "answer": "こんきょ",
    "distractors": [
      "こんこ",
      "ごんきょ",
      "こんぎょ"
    ],
    "otherValidReadings": [],
    "meaningKo": "근거",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2007",
    "sentence": "抽象的な話では分からない。",
    "target": "抽象",
    "answer": "ちゅうしょう",
    "distractors": [
      "ちゅうぞう",
      "ちゅしょう",
      "ちょうしょう"
    ],
    "otherValidReadings": [],
    "meaningKo": "추상",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2008",
    "sentence": "夏はエアコンの需要が高まる。",
    "target": "需要",
    "answer": "じゅよう",
    "distractors": [
      "じゅうよう",
      "しゅよう",
      "じゅやく"
    ],
    "otherValidReadings": [],
    "meaningKo": "수요",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2009",
    "sentence": "電力の供給が追いつかない。",
    "target": "供給",
    "answer": "きょうきゅう",
    "distractors": [
      "こうきゅう",
      "きょうこう",
      "くきゅう"
    ],
    "otherValidReadings": [],
    "meaningKo": "공급",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2010",
    "sentence": "会員に情報を提供する。",
    "target": "提供",
    "answer": "ていきょう",
    "distractors": [
      "ていこう",
      "ちょうきょう",
      "ていぐ"
    ],
    "otherValidReadings": [],
    "meaningKo": "제공",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2011",
    "sentence": "状況を正確に把握する。",
    "target": "把握",
    "answer": "はあく",
    "distractors": [
      "はわく",
      "ほあく",
      "はおく"
    ],
    "otherValidReadings": [],
    "meaningKo": "파악",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2012",
    "sentence": "上司が企画を承認した。",
    "target": "承認",
    "answer": "しょうにん",
    "distractors": [
      "しょうしん",
      "じょうにん",
      "しょにん"
    ],
    "otherValidReadings": [],
    "meaningKo": "승인",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2013",
    "sentence": "彼は会社の発展に貢献した。",
    "target": "貢献",
    "answer": "こうけん",
    "distractors": [
      "こうげん",
      "ごうけん",
      "こうせん"
    ],
    "otherValidReadings": [],
    "meaningKo": "공헌",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2014",
    "sentence": "お互いに妥協点を探る。",
    "target": "妥協",
    "answer": "だきょう",
    "distractors": [
      "たきょう",
      "だこう",
      "だけつ"
    ],
    "otherValidReadings": [],
    "meaningKo": "타협",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2015",
    "sentence": "該当する項目に印をつける。",
    "target": "該当",
    "answer": "がいとう",
    "distractors": [
      "かいとう",
      "がいどう",
      "けいとう"
    ],
    "otherValidReadings": [],
    "meaningKo": "해당",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2016",
    "sentence": "彼は新しい概念を提案した。",
    "target": "概念",
    "answer": "がいねん",
    "distractors": [
      "かいねん",
      "がいてん",
      "げいねん"
    ],
    "otherValidReadings": [],
    "meaningKo": "개념",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2017",
    "sentence": "本番で実力を発揮する。",
    "target": "発揮",
    "answer": "はっき",
    "distractors": [
      "はつき",
      "はっけ",
      "ほっき"
    ],
    "otherValidReadings": [],
    "meaningKo": "발휘",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2018",
    "sentence": "上司の機嫌が悪い。",
    "target": "機嫌",
    "answer": "きげん",
    "distractors": [
      "きけん",
      "きこん",
      "ぎげん"
    ],
    "otherValidReadings": [],
    "meaningKo": "기분, 심기",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2019",
    "sentence": "住民が道路の整備を要求した。",
    "target": "要求",
    "answer": "ようきゅう",
    "distractors": [
      "ようぐ",
      "よこう",
      "ようごう"
    ],
    "otherValidReadings": [],
    "meaningKo": "요구",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2020",
    "sentence": "試験の範囲を確認する。",
    "target": "範囲",
    "answer": "はんい",
    "distractors": [
      "はんじ",
      "はんき",
      "ばんい"
    ],
    "otherValidReadings": [],
    "meaningKo": "범위",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2021",
    "sentence": "スマートフォンが急速に普及した。",
    "target": "普及",
    "answer": "ふきゅう",
    "distractors": [
      "ふぎゅう",
      "ふきょう",
      "ほきゅう"
    ],
    "otherValidReadings": [],
    "meaningKo": "보급",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2022",
    "sentence": "交通規則に違反した。",
    "target": "違反",
    "answer": "いはん",
    "distractors": [
      "いばん",
      "いほん",
      "いはい"
    ],
    "otherValidReadings": [],
    "meaningKo": "위반",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2023",
    "sentence": "導入するかどうかを検討する。",
    "target": "検討",
    "answer": "けんとう",
    "distractors": [
      "けんどう",
      "げんとう",
      "けんちょう"
    ],
    "otherValidReadings": [],
    "meaningKo": "검토",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2024",
    "sentence": "説明を聞いてようやく納得した。",
    "target": "納得",
    "answer": "なっとく",
    "distractors": [
      "のうとく",
      "なっこく",
      "なっどく"
    ],
    "otherValidReadings": [],
    "meaningKo": "납득",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2025",
    "sentence": "輸送中に商品が破損した。",
    "target": "破損",
    "answer": "はそん",
    "distractors": [
      "はぞん",
      "はそ",
      "ばそん"
    ],
    "otherValidReadings": [],
    "meaningKo": "파손",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2026",
    "sentence": "車が壁に衝突した。",
    "target": "衝突",
    "answer": "しょうとつ",
    "distractors": [
      "しょうどつ",
      "しょうしつ",
      "じょうとつ"
    ],
    "otherValidReadings": [],
    "meaningKo": "충돌",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2027",
    "sentence": "緊急の連絡が入った。",
    "target": "緊急",
    "answer": "きんきゅう",
    "distractors": [
      "きんぎゅう",
      "ぎんきゅう",
      "きんこう"
    ],
    "otherValidReadings": [],
    "meaningKo": "긴급",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2028",
    "sentence": "二つの商品を比較する。",
    "target": "比較",
    "answer": "ひかく",
    "distractors": [
      "ひこう",
      "ぴかく",
      "ひがく"
    ],
    "otherValidReadings": [],
    "meaningKo": "비교",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2029",
    "sentence": "長年の誤解がようやく解消した。",
    "target": "解消",
    "answer": "かいしょう",
    "distractors": [
      "かいじょう",
      "がいしょう",
      "かいそう"
    ],
    "otherValidReadings": [],
    "meaningKo": "해소",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n2030",
    "sentence": "無駄な経費を削減する。",
    "target": "削減",
    "answer": "さくげん",
    "distractors": [
      "さくがん",
      "さっげん",
      "しょくげん"
    ],
    "otherValidReadings": [],
    "meaningKo": "삭감",
    "tags": [
      "N2"
    ]
  },
  {
    "id": "n3001",
    "sentence": "留学の経験は私の宝物だ。",
    "target": "経験",
    "answer": "けいけん",
    "distractors": [
      "けいげん",
      "げいけん",
      "きょうけん"
    ],
    "otherValidReadings": [],
    "meaningKo": "경험",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3002",
    "sentence": "出かける準備をする。",
    "target": "準備",
    "answer": "じゅんび",
    "distractors": [
      "じゅうび",
      "しゅんび",
      "じゅんぴ"
    ],
    "otherValidReadings": [],
    "meaningKo": "준비",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3003",
    "sentence": "友達と日曜日に会う約束をした。",
    "target": "約束",
    "answer": "やくそく",
    "distractors": [
      "やくぞく",
      "よくそく",
      "やぐそく"
    ],
    "otherValidReadings": [],
    "meaningKo": "약속",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3004",
    "sentence": "先生が文法をていねいに説明した。",
    "target": "説明",
    "answer": "せつめい",
    "distractors": [
      "せっめい",
      "せつみょう",
      "ぜつめい"
    ],
    "otherValidReadings": [],
    "meaningKo": "설명",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3005",
    "sentence": "後で連絡します。",
    "target": "連絡",
    "answer": "れんらく",
    "distractors": [
      "れんろく",
      "れんがく",
      "りんらく"
    ],
    "otherValidReadings": [],
    "meaningKo": "연락",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3006",
    "sentence": "進路について先生に相談する。",
    "target": "相談",
    "answer": "そうだん",
    "distractors": [
      "そうたん",
      "しょうだん",
      "そうざん"
    ],
    "otherValidReadings": [],
    "meaningKo": "상담",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3007",
    "sentence": "午後から会議がある。",
    "target": "会議",
    "answer": "かいぎ",
    "distractors": [
      "かいき",
      "かいげ",
      "がいぎ"
    ],
    "otherValidReadings": [],
    "meaningKo": "회의",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3008",
    "sentence": "来週の予定を決める。",
    "target": "予定",
    "answer": "よてい",
    "distractors": [
      "よじょう",
      "よでい",
      "ようてい"
    ],
    "otherValidReadings": [],
    "meaningKo": "예정",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3009",
    "sentence": "道路では車に注意してください。",
    "target": "注意",
    "answer": "ちゅうい",
    "distractors": [
      "ちゅい",
      "ちゅうき",
      "じゅうい"
    ],
    "otherValidReadings": [],
    "meaningKo": "주의",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3010",
    "sentence": "日本は四季がはっきりした季節の変化がある。",
    "target": "季節",
    "answer": "きせつ",
    "distractors": [
      "きぜつ",
      "きせち",
      "きしつ"
    ],
    "otherValidReadings": [],
    "meaningKo": "계절",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3011",
    "sentence": "電車は定刻に駅に到着した。",
    "target": "到着",
    "answer": "とうちゃく",
    "distractors": [
      "とうじゃく",
      "どうちゃく",
      "とちゃく"
    ],
    "otherValidReadings": [],
    "meaningKo": "도착",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3012",
    "sentence": "飛行機は予定どおりに出発した。",
    "target": "出発",
    "answer": "しゅっぱつ",
    "distractors": [
      "しゅっぱく",
      "しゅぱつ",
      "しゅうはつ"
    ],
    "otherValidReadings": [],
    "meaningKo": "출발",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3013",
    "sentence": "早く起きる習慣をつける。",
    "target": "習慣",
    "answer": "しゅうかん",
    "distractors": [
      "しゅかん",
      "しゅうがん",
      "しゅうけん"
    ],
    "otherValidReadings": [],
    "meaningKo": "습관",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3014",
    "sentence": "家族は私にとって大切な存在だ。",
    "target": "大切",
    "answer": "たいせつ",
    "distractors": [
      "だいせつ",
      "たいぜつ",
      "おおぎり"
    ],
    "otherValidReadings": [],
    "meaningKo": "소중함",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3015",
    "sentence": "駅員さんは親切に道を教えてくれた。",
    "target": "親切",
    "answer": "しんせつ",
    "distractors": [
      "しんぜつ",
      "しんきり",
      "しんせち"
    ],
    "otherValidReadings": [],
    "meaningKo": "친절",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3016",
    "sentence": "この問題は簡単に解ける。",
    "target": "簡単",
    "answer": "かんたん",
    "distractors": [
      "かんだん",
      "げんたん",
      "かんたい"
    ],
    "otherValidReadings": [],
    "meaningKo": "간단",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3017",
    "sentence": "ルールが複雑でよく分からない。",
    "target": "複雑",
    "answer": "ふくざつ",
    "distractors": [
      "ふくさつ",
      "ふくぞく",
      "ふくざく"
    ],
    "otherValidReadings": [],
    "meaningKo": "복잡",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3018",
    "sentence": "この町は交通が便利だ。",
    "target": "交通",
    "answer": "こうつう",
    "distractors": [
      "こうとう",
      "ごうつう",
      "こうづう"
    ],
    "otherValidReadings": [],
    "meaningKo": "교통",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3019",
    "sentence": "山の景色がとても美しい。",
    "target": "景色",
    "answer": "けしき",
    "distractors": [
      "けいしき",
      "げしき",
      "けいしょく"
    ],
    "otherValidReadings": [],
    "meaningKo": "경치",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3020",
    "sentence": "作業の邪魔をしないでください。",
    "target": "邪魔",
    "answer": "じゃま",
    "distractors": [
      "じゃば",
      "ざま",
      "しゃま"
    ],
    "otherValidReadings": [],
    "meaningKo": "방해",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3021",
    "sentence": "風邪で学校を欠席した。",
    "target": "欠席",
    "answer": "けっせき",
    "distractors": [
      "けっしき",
      "けつせき",
      "げっせき"
    ],
    "otherValidReadings": [],
    "meaningKo": "결석",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3022",
    "sentence": "メールにすぐ返事を書いた。",
    "target": "返事",
    "answer": "へんじ",
    "distractors": [
      "へんし",
      "へんず",
      "はんじ"
    ],
    "otherValidReadings": [],
    "meaningKo": "답장, 대답",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3023",
    "sentence": "夜に大きな音を出すと近所に迷惑をかける。",
    "target": "迷惑",
    "answer": "めいわく",
    "distractors": [
      "めいかく",
      "めいおく",
      "みょうわく"
    ],
    "otherValidReadings": [],
    "meaningKo": "폐, 민폐",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3024",
    "sentence": "交差点で事故があった。",
    "target": "事故",
    "answer": "じこ",
    "distractors": [
      "じご",
      "しこ",
      "じこう"
    ],
    "otherValidReadings": [],
    "meaningKo": "사고",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3025",
    "sentence": "会議で新しい計画が決定した。",
    "target": "決定",
    "answer": "けってい",
    "distractors": [
      "けつてい",
      "けっじょう",
      "けいてい"
    ],
    "otherValidReadings": [],
    "meaningKo": "결정",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3026",
    "sentence": "毎日日本語の勉強を続ける。",
    "target": "続ける",
    "answer": "つづける",
    "distractors": [
      "つずける",
      "つつける",
      "ぞくける"
    ],
    "otherValidReadings": [],
    "meaningKo": "계속하다",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3027",
    "sentence": "辞書で意味を調べる。",
    "target": "調べる",
    "answer": "しらべる",
    "distractors": [
      "しらびる",
      "ちょべる",
      "しろべる"
    ],
    "otherValidReadings": [],
    "meaningKo": "조사하다, 찾아보다",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3028",
    "sentence": "友達に荷物を集める手伝いをしてもらった。",
    "target": "集める",
    "answer": "あつめる",
    "distractors": [
      "あつまる",
      "しゅうめる",
      "あづめる"
    ],
    "otherValidReadings": [],
    "meaningKo": "모으다",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3029",
    "sentence": "忘れ物を学校に届ける。",
    "target": "届ける",
    "answer": "とどける",
    "distractors": [
      "とどげる",
      "とどくる",
      "ととける"
    ],
    "otherValidReadings": [],
    "meaningKo": "전달하다, 배달하다",
    "tags": [
      "N3"
    ]
  },
  {
    "id": "n3030",
    "sentence": "昨日あまり寝ていなくて眠い。",
    "target": "眠い",
    "answer": "ねむい",
    "distractors": [
      "ねぶい",
      "ねぼい",
      "ねむり"
    ],
    "otherValidReadings": [],
    "meaningKo": "졸리다",
    "tags": [
      "N3"
    ]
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
const all = questions              ;
const PASS_RATE = 0.7;
const STORE_KEY = 'kanjiquiz.wrongIds';
let session                 = null;

// ---------- 오답노트 저장 (localStorage 불가 환경에서도 동작) ----------
function loadWrongIds()           {
  try {
    const v = JSON.parse(localStorage.getItem(STORE_KEY) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return memoryWrong;
  }
}
let memoryWrong           = [];
function saveWrongIds(ids          ) {
  memoryWrong = ids;
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(ids));
  } catch {
    /* 저장 불가 시 메모리에만 유지 */
  }
}
function markResult(q          , correct         ) {
  const ids = loadWrongIds().filter((id) => id !== q.id);
  if (!correct) ids.push(q.id);
  saveWrongIds(ids);
}
function wrongQuestions()             {
  const ids = loadWrongIds();
  return all.filter((q) => ids.includes(q.id));
}

function esc(s        )         {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}
function sentenceHtml(q          )         {
  return esc(q.sentence).replace(esc(q.target), `<u>${esc(q.target)}</u>`);
}
function levelOf(q          )         {
  return q.tags.find((t) => /^N[1-3]$/.test(t)) ?? '';
}

// ---------- 1) 레벨 선택 ----------
function showLevel() {
  const wrongCount = wrongQuestions().length;
  app.innerHTML = `
    <div class="mascot">🐰</div>
    <h1>漢字読みクイズ</h1>
    <p class="sub">읽는 법을 맞혀 봐요! 먼저 레벨을 골라 주세요 ✏️</p>
    <div class="grid three">
      <button class="lv n3" data-lv="N3">N3<small>기초</small></button>
      <button class="lv n2" data-lv="N2">N2<small>중급</small></button>
      <button class="lv n1" data-lv="N1">N1<small>상급·비즈니스</small></button>
    </div>
    <div class="row">
      <button class="plain" id="notebook" ${wrongCount ? '' : 'disabled'}>📒 오답노트 (${wrongCount})</button>
    </div>
    <p class="note">틀린 문제는 자동으로 오답노트에 쌓이고, 다시 맞히면 사라져요.</p>`;
  app.querySelectorAll                   ('[data-lv]').forEach((b) =>
    b.addEventListener('click', () => showCount(b.dataset.lv         )),
  );
  app.querySelector('#notebook') .addEventListener('click', showNotebook);
}

// ---------- 2) 문항 수 선택 ----------
function showCount(level       ) {
  const pool = all.filter((q) => q.tags.includes(level));
  app.innerHTML = `
    <div class="mascot">🐥</div>
    <h2>${level} · 몇 문제 풀까요?</h2>
    <div class="grid three">
      ${[10, 20, 30]
        .map(
          (n) =>
            `<button class="lv" data-n="${n}" ${pool.length < n ? 'disabled' : ''}>${n}<small>문제</small></button>`,
        )
        .join('')}
    </div>
    <p class="note">${Math.round(PASS_RATE * 100)}% 이상 맞히면 합격증서를 받을 수 있어요 🎓</p>
    <div class="row"><button class="back" id="back">← 레벨 다시 고르기</button></div>`;
  app.querySelectorAll                   ('[data-n]').forEach((b) =>
    b.addEventListener('click', () => {
      const n = Number(b.dataset.n);
      session = { label: level, level, list: shuffle(pool).slice(0, n), i: 0, score: 0, misses: [] };
      showQuestion();
    }),
  );
  app.querySelector('#back') .addEventListener('click', showLevel);
}

// ---------- 3) 퀴즈 ----------
function showQuestion() {
  const s = session ;
  if (s.i >= s.list.length) return showResult();
  const q = s.list[s.i];
  app.innerHTML = `
    <div class="meta"><span>${esc(s.label)}</span><span>${s.i + 1} / ${s.list.length}</span></div>
    <div class="bar"><i style="width:${(s.i / s.list.length) * 100}%"></i></div>
    <div class="card">
      <p class="sentence">${sentenceHtml(q)}</p>
      <div class="choices"></div>
      <p class="fb"></p>
      <div class="row" id="nextRow"></div>
    </div>`;
  const choicesEl = app.querySelector('.choices') ;
  const fb = app.querySelector('.fb') ;
  for (const choice of makeChoices(q)) {
    const button = document.createElement('button');
    button.textContent = choice;
    button.addEventListener('click', () => {
      const correct = isCorrect(q, choice);
      markResult(q, correct);
      if (correct) s.score++;
      else s.misses.push({ q, picked: choice });
      choicesEl.querySelectorAll('button').forEach((b) => {
        (b                     ).disabled = true;
        if (b.textContent === q.answer) b.classList.add('ok');
      });
      if (!correct) button.classList.add('ng');
      fb.textContent = correct
        ? `⭕ 정답! ${q.target}（${q.answer}）: ${q.meaningKo}`
        : `❌ 아쉬워요… 정답은「${q.answer}」: ${q.meaningKo}`;
      const next = document.createElement('button');
      next.className = 'mint';
      next.textContent = s.i + 1 >= s.list.length ? '결과 보기 🎉' : '다음 →';
      next.addEventListener('click', () => {
        s.i++;
        showQuestion();
      });
      app.querySelector('#nextRow') .append(next);
    });
    choicesEl.append(button);
  }
}

// ---------- 4) 결과 ----------
function showResult() {
  const s = session ;
  const total = s.list.length;
  const rate = s.score / total;
  const pct = Math.round(rate * 100);
  const passed = rate >= PASS_RATE && s.level !== null;
  app.innerHTML = `
    <div class="mascot">${rate >= PASS_RATE ? '🎉' : '💪'}</div>
    <h2>결과 (${esc(s.label)})</h2>
    <div class="card center">
      <p class="score">${s.score} / ${total}</p>
      <p><span class="badge">정답률 ${pct}%</span></p>
      <p>${
        passed
          ? '합격! 정말 대단해요 👏 아래에서 합격증서를 만들어 보세요.'
          : rate >= PASS_RATE
            ? '합격 점수예요! (오답노트 복습에는 증서가 발급되지 않아요)'
            : `합격 기준은 ${Math.round(PASS_RATE * 100)}%예요. 오답노트로 복습하고 다시 도전!`
      }</p>
      <div class="row">
        ${s.misses.length ? '<button class="pink" id="review">📒 틀린 문제 보기</button>' : ''}
        <button class="sky" id="again">🔁 다시 하기</button>
        <button class="plain" id="home">🏠 처음으로</button>
      </div>
    </div>
    <div id="certArea"></div>`;
  app.querySelector('#review')?.addEventListener('click', () => showMisses(s));
  app.querySelector('#again') .addEventListener('click', () => (s.level ? showCount(s.level) : showNotebook()));
  app.querySelector('#home') .addEventListener('click', showLevel);
  if (passed) showCertificate(s, pct);
}

// 이번 회차에서 틀린 문제 목록
function showMisses(s         ) {
  app.innerHTML = `
    <div class="mascot">📒</div>
    <h2>이번에 틀린 문제 (${s.misses.length})</h2>
    <div class="card">${s.misses.map((m) => missItem(m.q, m.picked)).join('')}</div>
    <div class="row">
      <button class="pink" id="retry">틀린 문제만 다시 풀기</button>
      <button class="back" id="back">← 결과로</button>
    </div>`;
  app.querySelector('#retry') .addEventListener('click', () => startRetry(s.misses.map((m) => m.q), '오답 복습'));
  app.querySelector('#back') .addEventListener('click', showResult);
}
function missItem(q          , picked         )         {
  return `<div class="wrong-item">
    <div class="s">${sentenceHtml(q)}</div>
    <div class="a">${picked ? `<span class="x">내 답: ${esc(picked)}</span> → ` : ''}정답 <b>${esc(q.answer)}</b> · ${esc(q.meaningKo)} ${levelOf(q) ? `(${levelOf(q)})` : ''}</div>
  </div>`;
}
function startRetry(list            , label        ) {
  session = { label, level: null, list: shuffle(list), i: 0, score: 0, misses: [] };
  showQuestion();
}

// 누적 오답노트
function showNotebook() {
  const list = wrongQuestions();
  if (!list.length) return showLevel();
  app.innerHTML = `
    <div class="mascot">📒</div>
    <h2>오답노트 (${list.length})</h2>
    <div class="card">${list.map((q) => missItem(q)).join('')}</div>
    <div class="row">
      <button class="pink" id="retry">전부 다시 풀기</button>
      <button class="back" id="back">← 처음으로</button>
    </div>`;
  app.querySelector('#retry') .addEventListener('click', () => startRetry(list, '오답노트'));
  app.querySelector('#back') .addEventListener('click', showLevel);
}

// ---------- 5) 합격증서 + 이메일 ----------
function drawCertificate(canvas                   , name        , s         , pct        ) {
  const ctx = canvas.getContext('2d') ;
  const W = canvas.width;
  const H = canvas.height;
  const font = `'Zen Maru Gothic','Hiragino Maru Gothic ProN','Yu Gothic','Malgun Gothic',sans-serif`;
  ctx.fillStyle = '#fff8ee';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#4a3b32';
  ctx.lineWidth = 8;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.strokeStyle = '#ff8fa3';
  ctx.lineWidth = 4;
  ctx.setLineDash([2, 12]);
  ctx.lineCap = 'round';
  ctx.strokeRect(44, 44, W - 88, H - 88);
  ctx.setLineDash([]);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#4a3b32';
  ctx.font = `64px ${font}`;
  ctx.fillText('🎓', W / 2, 120);
  ctx.font = `900 54px ${font}`;
  ctx.fillText('合格証書', W / 2, 190);
  ctx.font = `700 22px ${font}`;
  ctx.fillStyle = '#8d7b6e';
  ctx.fillText('漢字読みクイズ  合格証', W / 2, 228);
  ctx.fillStyle = '#4a3b32';
  ctx.font = `900 46px ${font}`;
  ctx.fillText(`${name || 'お名前'} さん`, W / 2, 316);
  ctx.strokeStyle = '#4a3b32';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 230, 334);
  ctx.lineTo(W / 2 + 230, 334);
  ctx.stroke();
  ctx.font = `700 24px ${font}`;
  ctx.fillText(`${s.label} 漢字読みクイズで`, W / 2, 390);
  ctx.fillText(`${s.list.length}問中 ${s.score}問正解（正答率 ${pct}%）`, W / 2, 428);
  ctx.fillText('見事、合格しました！おめでとうございます。', W / 2, 466);
  const d = new Date();
  ctx.fillStyle = '#8d7b6e';
  ctx.font = `700 20px ${font}`;
  ctx.fillText(`${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日  ·  漢字読みクイズ 🐰`, W / 2, 530);
}

function showCertificate(s         , pct        ) {
  const area = app.querySelector('#certArea') ;
  area.innerHTML = `
    <div class="card">
      <h2>🎓 합격증서</h2>
      <canvas id="cert" width="900" height="600"></canvas>
      <label for="nm">이름 (증서에 표시)</label>
      <input type="text" id="nm" maxlength="20" placeholder="예: 심호준" />
      <label for="em">이메일 주소</label>
      <input type="email" id="em" placeholder="you@example.com" />
      <p class="fb" id="msg"></p>
      <div class="row">
        <button class="pink" id="send">✉️ 메일로 보내기</button>
        <button class="sky" id="save">⬇️ 이미지 저장</button>
      </div>
      <p class="note">GitHub Pages는 서버가 없어서, 「메일로 보내기」는 내 메일 앱을 열어 내용을 채워 줘요. 증서 이미지는 「이미지 저장」 후 첨부해 주세요.</p>
    </div>`;
  const canvas = area.querySelector                   ('#cert') ;
  const nm = area.querySelector                  ('#nm') ;
  const em = area.querySelector                  ('#em') ;
  const msg = area.querySelector('#msg') ;
  const redraw = () => drawCertificate(canvas, nm.value.trim(), s, pct);
  redraw();
  document.fonts?.ready.then(redraw);
  nm.addEventListener('input', redraw);
  area.querySelector('#save') .addEventListener('click', () => {
    const a = document.createElement('a');
    a.download = `kanji-quiz-${s.label}-certificate.png`;
    a.href = canvas.toDataURL('image/png');
    a.click();
  });
  area.querySelector('#send') .addEventListener('click', () => {
    const addr = em.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(addr)) {
      msg.textContent = '⚠️ 이메일 주소를 확인해 주세요.';
      return;
    }
    const who = nm.value.trim() || 'あなた';
    const subject = `【合格証書】漢字読みクイズ ${s.label} 合格`;
    const body = `${who} さん\n\n漢字読みクイズ ${s.label} で ${s.list.length}問中${s.score}問正解（正答率 ${pct}%）、合格しました！おめでとうございます 🎓\n\n※ 証書の画像は「画像を保存」から保存して添付してください。`;
    msg.textContent = '✉️ 메일 앱을 열었어요!';
    location.href = `mailto:${encodeURIComponent(addr)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

showLevel();

