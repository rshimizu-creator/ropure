// ディズニー認知度クイズ 問題データ
// 5カテゴリ × 10問 (difficulty: "EASY" | "NORMAL" | "HARD")

const QUESTIONS = {
  'キャラクター': [
    {
      question: 'ミッキーマウスの恋人の名前は？',
      options: ['デイジーダック', 'ミニーマウス', 'クラリス', 'ルル'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: '「アナと雪の女王」に登場する雪だるまの名前は？',
      options: ['スヴェン', 'クリストフ', 'オラフ', 'ハンス'],
      answer: 2,
      difficulty: 'EASY'
    },
    {
      question: '「ライオン・キング」でシンバの父親の名前は？',
      options: ['スカー', 'ザズー', 'ムファサ', 'ラフィキ'],
      answer: 2,
      difficulty: 'EASY'
    },
    {
      question: '「アラジン」に登場するランプの魔人の名前は？',
      options: ['ジーニー', 'ジャファー', 'イアーゴ', 'アブー'],
      answer: 0,
      difficulty: 'EASY'
    },
    {
      question: '「リトル・マーメイド」でアリエルのヒレを奪った魔女の名前は？',
      options: ['マレフィセント', 'アースラ', 'クルエラ', 'イヴィル・クイーン'],
      answer: 1,
      difficulty: 'NORMAL'
    },
    {
      question: '「美女と野獣」に登場するろうそくの燭台のキャラクター名は？',
      options: ['ルミエール', 'コグスワース', 'チップ', 'ミセス・ポット'],
      answer: 0,
      difficulty: 'NORMAL'
    },
    {
      question: '「塔の上のラプンツェル」でラプンツェルが飼っているカメレオンの名前は？',
      options: ['パスカル', 'マックス', 'フリン', 'ゴーテル'],
      answer: 0,
      difficulty: 'NORMAL'
    },
    {
      question: '「モアナ」でモアナを助ける半神の名前は？',
      options: ['テ・フィティ', 'タマトア', 'マウイ', 'テ・カー'],
      answer: 2,
      difficulty: 'NORMAL'
    },
    {
      question: '「眠れる森の美女」でオーロラ姫に呪いをかけた魔女の名前は？',
      options: ['クルエラ', 'アースラ', 'マレフィセント', 'ハデス'],
      answer: 2,
      difficulty: 'HARD'
    },
    {
      question: '「ファンタジア」でほうきを弟子に使い魔法をかけてしまったのは誰？',
      options: ['ミッキーマウス', 'ドナルドダック', 'グーフィー', 'プルート'],
      answer: 0,
      difficulty: 'HARD'
    }
  ],

  '映画タイトル': [
    {
      question: 'ディズニー初の長編アニメーション映画（1937年公開）のタイトルは？',
      options: ['ピノキオ', 'バンビ', '白雪姫', 'ダンボ'],
      answer: 2,
      difficulty: 'EASY'
    },
    {
      question: '「トイ・ストーリー」シリーズを制作したアニメーションスタジオは？',
      options: ['ドリームワークス', 'ピクサー', 'イルミネーション', 'ブルースカイ'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: '「アナと雪の女王」の原作となったアンデルセンの童話のタイトルは？',
      options: ['シンデレラ', '眠れる森の美女', '雪の女王', '人魚姫'],
      answer: 2,
      difficulty: 'NORMAL'
    },
    {
      question: '「ムーラン」の舞台となっている国は？',
      options: ['日本', '中国', '韓国', 'モンゴル'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: '「ズートピア」で主人公ジュディ・ホップスの動物は？',
      options: ['キツネ', 'ウサギ', 'シカ', 'ネコ'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: '「ファインディング・ニモ」でニモが捕獲された水族館があるのは何という都市？',
      options: ['ニューヨーク', 'ロサンゼルス', 'シドニー', 'ロンドン'],
      answer: 2,
      difficulty: 'NORMAL'
    },
    {
      question: '「ポカホンタス」の主人公のモデルとなった実在の人物はどこの先住民？',
      options: ['ハワイ', 'アラスカ', 'バージニア', 'フロリダ'],
      answer: 2,
      difficulty: 'HARD'
    },
    {
      question: '「リメンバー・ミー」の主人公ミゲルが夢見る職業は？',
      options: ['ダンサー', 'ミュージシャン', '画家', '俳優'],
      answer: 1,
      difficulty: 'NORMAL'
    },
    {
      question: '「ターザン」で、ターザンを育てたゴリラの母親の名前は？',
      options: ['カラ', 'サビ', 'ターク', 'ジェーン'],
      answer: 0,
      difficulty: 'HARD'
    },
    {
      question: '「ブレイブ／メリダとおそろしの森」の舞台となっている地域は？',
      options: ['アイルランド', 'スコットランド', 'ウェールズ', 'イングランド'],
      answer: 1,
      difficulty: 'NORMAL'
    }
  ],

  '名セリフ': [
    {
      question: '「ハクナ・マタタ（心配いらないよ）」というフレーズが登場するディズニー映画は？',
      options: ['モアナ', 'ターザン', 'ライオン・キング', 'バンビ'],
      answer: 2,
      difficulty: 'EASY'
    },
    {
      question: '「ビビディ・バビディ・ブー」と唱える魔法使い（フェアリー・ゴッドマザー）が登場する映画は？',
      options: ['白雪姫', 'シンデレラ', '眠れる森の美女', 'アラジン'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: '「夢は願えばかなうもの（A Dream Is a Wish Your Heart Makes）」が登場する映画は？',
      options: ['ピノキオ', 'ダンボ', 'シンデレラ', '白雪姫'],
      answer: 2,
      difficulty: 'NORMAL'
    },
    {
      question: '「愛は扉を開く（Love Is an Open Door）」が挿入歌として使われている映画は？',
      options: ['塔の上のラプンツェル', 'アナと雪の女王', '美女と野獣', 'リトル・マーメイド'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: '「泳ぎ続けよう（Just Keep Swimming）」と繰り返すキャラクターが登場する映画は？',
      options: ['モアナ', 'ファインディング・ニモ', 'シャーク・テイル', 'アトランティス'],
      answer: 1,
      difficulty: 'NORMAL'
    },
    {
      question: '「無限の彼方へ、さあ行くぞ！（To Infinity and Beyond!）」と叫ぶキャラクターは？',
      options: ['ウッディ', 'バズ・ライトイヤー', 'レックス', 'ハム'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: '「オハナとは家族のこと（Ohana means family）」が登場する映画は？',
      options: ['モアナ', 'リロ・アンド・スティッチ', 'ポカホンタス', 'ムーラン'],
      answer: 1,
      difficulty: 'NORMAL'
    },
    {
      question: '「鏡よ鏡、壁の鏡よ（Magic mirror on the wall）」が登場する映画は？',
      options: ['シンデレラ', '眠れる森の美女', '白雪姫', '塔の上のラプンツェル'],
      answer: 2,
      difficulty: 'EASY'
    },
    {
      question: '「あこがれの世界へ（Part of Your World）」を歌うキャラクターが登場する映画は？',
      options: ['ムーラン', 'リトル・マーメイド', '塔の上のラプンツェル', 'モアナ'],
      answer: 1,
      difficulty: 'NORMAL'
    },
    {
      question: '「食事にして差し上げよう（Be Our Guest）」という有名なシーンが登場する映画は？',
      options: ['シンデレラ', 'アラジン', '美女と野獣', '眠れる森の美女'],
      answer: 2,
      difficulty: 'HARD'
    }
  ],

  '楽曲': [
    {
      question: '「レット・イット・ゴー（Let It Go）」が挿入歌として使われているディズニー映画は？',
      options: ['モアナ', 'アナと雪の女王', 'ブレイブ', 'リトル・マーメイド'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: '「ホール・ニュー・ワールド（A Whole New World）」が挿入歌の映画は？',
      options: ['ムーラン', 'アラジン', 'シンデレラ', '眠れる森の美女'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: '「美女と野獣（Beauty and the Beast）」という楽曲を歌うのはどのキャラクター？',
      options: ['ルミエール', 'コグスワース', 'ミセス・ポット', 'ベル'],
      answer: 2,
      difficulty: 'NORMAL'
    },
    {
      question: '「アンダー・ザ・シー（Under the Sea）」が登場する映画は？',
      options: ['モアナ', 'リトル・マーメイド', 'ファインディング・ニモ', '海底二万哩'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: "「ハウ・ファー・アイル・ゴー（How Far I'll Go）」が挿入歌の映画は？",
      options: ['ポカホンタス', 'ムーラン', 'モアナ', 'ブレイブ'],
      answer: 2,
      difficulty: 'NORMAL'
    },
    {
      question: '「サークル・オブ・ライフ（Circle of Life）」はどの映画のオープニング曲？',
      options: ['バンビ', 'ジャングル・ブック', 'ライオン・キング', 'ターザン'],
      answer: 2,
      difficulty: 'EASY'
    },
    {
      question: '「スーパーカリフラジリスティックエクスピアリドーシャス」はどの映画の楽曲？',
      options: ['メリー・ポピンズ', 'ポリアンナ', 'ピーター・パン', 'シンデレラ'],
      answer: 0,
      difficulty: 'NORMAL'
    },
    {
      question: '「ユア・ウェルカム（You\'re Welcome）」を歌うのはどのキャラクター？',
      options: ['モアナ', 'テ・フィティ', 'マウイ', 'タラ'],
      answer: 2,
      difficulty: 'NORMAL'
    },
    {
      question: '「リメンバー・ミー（Remember Me）」のメインテーマを歌う主人公の名前は？',
      options: ['エミリオ', 'ミゲル', 'ヘクター', 'エルネスト'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: '「色とりどりの世界（Colors of the Wind）」はどのディズニー映画の楽曲？',
      options: ['モアナ', 'ブレイブ', 'ポカホンタス', 'ムーラン'],
      answer: 2,
      difficulty: 'NORMAL'
    }
  ],

  '公開年': [
    {
      question: '「白雪姫」が公開されたのは西暦何年？',
      options: ['1935年', '1937年', '1939年', '1941年'],
      answer: 1,
      difficulty: 'HARD'
    },
    {
      question: '「アナと雪の女王」が公開されたのは西暦何年？',
      options: ['2011年', '2012年', '2013年', '2014年'],
      answer: 2,
      difficulty: 'NORMAL'
    },
    {
      question: '「トイ・ストーリー」が公開されたのは西暦何年？',
      options: ['1993年', '1994年', '1995年', '1996年'],
      answer: 2,
      difficulty: 'HARD'
    },
    {
      question: '「ライオン・キング」（オリジナルアニメ）が公開されたのは西暦何年？',
      options: ['1992年', '1993年', '1994年', '1995年'],
      answer: 2,
      difficulty: 'HARD'
    },
    {
      question: '「リトル・マーメイド」が公開されたのは西暦何年？',
      options: ['1987年', '1989年', '1991年', '1993年'],
      answer: 1,
      difficulty: 'NORMAL'
    },
    {
      question: '「モアナ」が公開されたのは西暦何年？',
      options: ['2015年', '2016年', '2017年', '2018年'],
      answer: 1,
      difficulty: 'EASY'
    },
    {
      question: '「ズートピア」が公開されたのは西暦何年？',
      options: ['2015年', '2016年', '2017年', '2018年'],
      answer: 1,
      difficulty: 'NORMAL'
    },
    {
      question: '「アラジン」（アニメーション版）が公開されたのは西暦何年？',
      options: ['1990年', '1991年', '1992年', '1993年'],
      answer: 2,
      difficulty: 'HARD'
    },
    {
      question: '「インクレディブル・ファミリー」が公開されたのは西暦何年？',
      options: ['2016年', '2017年', '2018年', '2019年'],
      answer: 2,
      difficulty: 'EASY'
    },
    {
      question: '「美女と野獣」（アニメーション版）が公開されたのは西暦何年？',
      options: ['1989年', '1991年', '1993年', '1995年'],
      answer: 1,
      difficulty: 'NORMAL'
    }
  ]
};
