export const LESSONS = [
  {
    id: 1,
    type: 'dialogue',
    title: 'Premières rencontres',
    subtitle: 'Salutations et politesse de base',
    guide: {
      goal: 'Saluer, demander comment ça va et prendre congé naturellement.',
      formula: '[Nom / Adjectif] + desu (+ ka ?)',
      breakdown: '« Desu » clôt la phrase. « Ka » pose une question ; « mata » relie à un moment futur (« mata ashita » = à demain).'
    },
    culture: {
      title: 'L’art de l’ejigi (salutation inclinée)',
      text: 'Au Japon, on s’incline plutôt que de serrer la main : 15° entre collègues, 30° pour un client. Plus l’angle est profond, plus le respect est grand.'
    },
    lines: [
      {
        speaker: 'A',
        jp: 'こんにちは。お元気ですか。',
        kana: 'こんにちは。おげんきですか。',
        romaji: 'Konnichiwa. O-genki desu ka.',
        literal: 'Bonjour. Honorable-santé est [?] ?',
        fr: 'Bonjour. Comment allez-vous ?',
        notes: ['« Ka » en fin de phrase remplace le point d’interrogation.']
      },
      {
        speaker: 'B',
        jp: 'はい、おかげさまで元気です。そちらは？',
        kana: 'はい、おかげさまでげんきです。そちらは？',
        romaji: 'Hai, okagesama de genki desu. Sochira wa?',
        literal: 'Oui, grâce-à-vous en-bonne-santé est. Et-de-votre-côté [thème] ?',
        fr: 'Oui, ça va bien, merci. Et vous ?',
        notes: ['Renvoyer la question avec « sochira wa ? » (et de votre côté ?) rend l’échange plus naturel.']
      },
      {
        speaker: 'A',
        jp: '私も元気です。ありがとうございます。',
        kana: 'わたしもげんきです。ありがとうございます。',
        romaji: 'Watashi mo genki desu. Arigatō gozaimasu.',
        literal: 'Moi aussi en-bonne-santé est. Merci beaucoup.',
        fr: 'Moi aussi, je vais bien. Merci beaucoup.',
        notes: ['« Watashi mo » signifie « moi aussi » — on retrouve la même structure qu’avec « genki desu ».']
      },
      {
        speaker: 'B',
        jp: 'すみません、そろそろ行きます。また明日。',
        kana: 'すみません、そろそろいきます。またあした。',
        romaji: 'Sumimasen, sorosoro ikimasu. Mata ashita.',
        literal: 'Excusez-moi, bientôt je-pars. Encore demain.',
        fr: 'Excusez-moi, je dois y aller. À demain.',
        notes: ['« Mata » (encore / de nouveau) s’associe à un repère de temps : « mata ashita » (à demain).']
      },
      {
        speaker: 'A',
        jp: 'はい、また明日。さようなら。',
        kana: 'はい、またあした。さようなら。',
        romaji: 'Hai, mata ashita. Sayōnara.',
        literal: 'Oui, encore demain. Au revoir.',
        fr: 'Oui, à demain. Au revoir.',
        notes: []
      }
    ],
    exercises: {
      version: [
        { jp: 'そちらは元気ですか。', fr: 'Et de votre côté, ça va ?' },
        { jp: 'また明日。', fr: 'À demain.' }
      ],
      theme: [
        { prompt: 'Oui, je vais bien.', answer: 'はい、元気です', hint: 'Hai, genki desu' },
        { prompt: 'Merci beaucoup.', answer: 'ありがとうございます', hint: 'Arigatō gozaimasu' }
      ]
    },
    vocab: [
      { jp: '元気', kana: 'げんき', romaji: 'genki', fr: 'en bonne santé' },
      { jp: '明日', kana: 'あした', romaji: 'ashita', fr: 'demain' },
      { jp: 'そちら', kana: 'そちら', romaji: 'sochira', fr: 'de votre côté / par là' }
    ]
  },
  {
    id: 2,
    type: 'dialogue',
    title: 'Au café',
    subtitle: 'Commander poliment avec « o kudasai »',
    guide: {
      goal: 'Commander et réagir à ce qu’on goûte, en gardant « desu » et « ne » de la Leçon 1.',
      formula: '[Nom 1] to [Nom 2] + o + kudasai',
      breakdown: '« To » relie deux noms (« et ») ; « o » marque l’objet avant « kudasai » (donnez-moi).',
      recap: 'Reprise Leçon 1 : o-genki desu ka, hai ... desu, arigatō gozaimasu'
    },
    culture: {
      title: 'La culture du thé matcha et des kissaten',
      text: 'Apporté de Chine au XIIe siècle par les moines zen, le matcha est au cœur de la cérémonie du thé (sadō). Les cafés traditionnels (kissaten) perpétuent ce soin du service.'
    },
    lines: [
      {
        speaker: 'A',
        jp: 'いらっしゃいませ。お元気ですか。ご注文は？',
        kana: 'いらっしゃいませ。おげんきですか。ごちゅうもんは？',
        romaji: 'Irasshaimase. O-genki desu ka. Go-chūmon wa?',
        literal: 'Bienvenue. Honorable-santé est [?] ? Commande [thème] ?',
        fr: 'Bienvenue. Ça va ? Que désirez-vous commander ?',
        notes: ['Reprise directe de « o-genki desu ka » dans un accueil de café.']
      },
      {
        speaker: 'B',
        jp: 'はい、元気です。コーヒーと抹茶をください。',
        kana: 'はい、げんきです。コーヒーとまっちゃをください。',
        romaji: 'Hai, genki desu. Kōhī to matcha o kudasai.',
        literal: 'Oui, en-bonne-santé est. Café et matcha [COD] donnez-moi.',
        fr: 'Oui, ça va bien. Un café et un matcha, s’il vous plaît.',
        notes: ['« To » = et ; « o » (écrit を) marque ce qu’on demande avec « kudasai ».']
      },
      {
        speaker: 'A',
        jp: 'かしこまりました。少々お待ちください。',
        kana: 'かしこまりました。しょうしょうおまちください。',
        romaji: 'Kashikomarimashita. Shōshō o-machi kudasai.',
        literal: 'Bien compris. Un-peu attente veuillez.',
        fr: 'Très bien. Patientez un instant, s’il vous plaît.',
        notes: []
      },
      {
        speaker: 'A',
        jp: 'お待たせしました。こちら、コーヒーと抹茶です。',
        kana: 'おまたせしました。こちら、コーヒーとまっちゃです。',
        romaji: 'O-matase shimashita. Kochira, kōhī to matcha desu.',
        literal: 'Je-vous-ai-fait-attendre. Voici, café et matcha est.',
        fr: 'Désolé de vous avoir fait attendre. Voici le café et le matcha.',
        notes: ['« Kochira » indique poliment ce qu’on tend ou présente (« voici »).']
      },
      {
        speaker: 'B',
        jp: 'ありがとうございます。わあ、美味しいですね！',
        kana: 'ありがとうございます。わあ、おいしいですね！',
        romaji: 'Arigatō gozaimasu. Wā, oishii desu ne!',
        literal: 'Merci beaucoup. Oh, délicieux est n’est-ce-pas !',
        fr: 'Merci beaucoup. Oh, c’est délicieux, n’est-ce pas ?',
        notes: ['La particule finale « ne » cherche l’accord de l’autre (« n’est-ce pas ? »).']
      }
    ],
    exercises: {
      version: [
        { jp: 'コーヒーと抹茶をください。', fr: 'Un café et un matcha, s’il vous plaît.' },
        { jp: '美味しいですね。', fr: 'C’est délicieux, n’est-ce pas ?' }
      ],
      theme: [
        { prompt: 'Un thé matcha, s’il vous plaît.', answer: '抹茶をください', hint: 'Matcha o kudasai' },
        { prompt: 'Merci beaucoup.', answer: 'ありがとうございます', hint: 'Arigatō gozaimasu' }
      ]
    },
    vocab: [
      { jp: '抹茶', kana: 'まっちゃ', romaji: 'matcha', fr: 'thé vert matcha' },
      { jp: '美味しい', kana: 'おいしい', romaji: 'oishii', fr: 'délicieux' },
      { jp: 'こちら', kana: 'こちら', romaji: 'kochira', fr: 'voici / par ici' }
    ]
  },
  {
    id: 3,
    type: 'dialogue',
    title: 'Se présenter',
    subtitle: 'La particule de thème « wa »',
    guide: {
      goal: 'Présenter son identité, son pays et son métier en réutilisant « desu », « ka » et « mo ».',
      formula: '[Thème] + wa + [Information] + desu',
      breakdown: '« Wa » (écrit は) pose le thème (« quant à moi... »). On retrouve « mo » (aussi) et « kochira » des leçons 1 et 2.',
      recap: 'Reprises Leçons 1-2 : sumimasen, mo (aussi), kochira'
    },
    lines: [
      {
        speaker: 'B',
        jp: 'すみません、はじめまして。私はリュックです。',
        kana: 'すみません、はじめまして。わたしはリュックです。',
        romaji: 'Sumimasen, hajimemashite. Watashi wa Ryukku desu.',
        literal: 'Excusez-moi, première-fois. Moi [thème] Luc est.',
        fr: 'Excusez-moi, enchanté. Je suis Luc.',
        notes: ['« Wa » (écrit は) annonce le thème : « quant à moi, c’est Luc ».']
      },
      {
        speaker: 'A',
        jp: 'はじめまして。私は由美です。よろしくお願いします。',
        kana: 'はじめまして。わたしはゆみです。よろしくおねがいします。',
        romaji: 'Hajimemashite. Watashi wa Yumi desu. Yoroshiku onegaishimasu.',
        literal: 'Enchanté. Moi [thème] Yumi est. Favorablement je-vous-en-prie.',
        fr: 'Enchanté. Je suis Yumi. Ravi de faire votre connaissance.',
        notes: ['« Yoroshiku onegaishimasu » accompagne les présentations pour marquer la bonne entente.']
      },
      {
        speaker: 'B',
        jp: 'こちらこそ。由美さんは学生ですか。',
        kana: 'こちらこそ。ゆみさんはがくせいですか。',
        romaji: 'Kochira koso. Yumi-san wa gakusei desu ka.',
        literal: 'De-mon-côté précisément. Yumi-Mme [thème] étudiante est [?] ?',
        fr: 'C’est moi qui suis ravi. Yumi, êtes-vous étudiante ?',
        notes: ['« -san » s’ajoute au nom de l’autre, jamais au sien.']
      },
      {
        speaker: 'A',
        jp: 'いいえ、私はエンジニアです。リュックさんもエンジニアですか。',
        kana: 'いいえ、わたしはエンジニアです。リュックさんもエンジニアですか。',
        romaji: 'Iie, watashi wa enjinia desu. Ryukku-san mo enjinia desu ka.',
        literal: 'Non, moi [thème] ingénieure est. Luc-M. aussi ingénieur est [?] ?',
        fr: 'Non, je suis ingénieure. Et vous aussi, Luc, vous êtes ingénieur ?',
        notes: ['« Ryukku-san mo » (« Luc aussi ») réemploie « mo » vu en Leçon 1.']
      },
      {
        speaker: 'B',
        jp: 'いいえ、私は学生です。カナダ人です。',
        kana: 'いいえ、わたしはがくせいです。カナダじんです。',
        romaji: 'Iie, watashi wa gakusei desu. Kanada-jin desu.',
        literal: 'Non, moi [thème] étudiant est. Canadien est.',
        fr: 'Non, je suis étudiant. Je suis Canadien.',
        notes: ['« -jin » ajouté à un pays forme la nationalité (Kanada-jin = Canadien).']
      }
    ],
    exercises: {
      version: [
        { jp: '私はカナダ人です。', fr: 'Je suis Canadien.' },
        { jp: 'リュックさんもエンジニアですか。', fr: 'Luc aussi est ingénieur ?' }
      ],
      theme: [
        { prompt: 'Enchanté.', answer: 'はじめまして', hint: 'Hajimemashite' },
        { prompt: 'Non, je suis ingénieur.', answer: 'いいえ、エンジニアです', hint: 'Iie, enjinia desu' }
      ]
    },
    vocab: [
      { jp: '私', kana: 'わたし', romaji: 'watashi', fr: 'je, moi' },
      { jp: '日本人', kana: 'にほんじん', romaji: 'Nihon-jin', fr: 'Japonais(e)' },
      { jp: '学生', kana: 'がくせい', romaji: 'gakusei', fr: 'étudiant(e)' }
    ]
  },
  {
    id: 4,
    type: 'dialogue',
    title: 'Demander son chemin',
    subtitle: 'Où se trouve la gare ? (« doko »)',
    guide: {
      goal: 'Demander et indiquer un chemin en combinant « wa », « no », « o » et « kudasai ».',
      formula: '[Lieu] + wa + doko desu ka / [Lieu] + o + [Verbe -te] + kudasai',
      breakdown: 'On retrouve « sumimasen » (Leçon 1), « o + kudasai » (Leçon 2) et « wa » (Leçon 3). « No » relie deux noms (« coin DE la supérette »).',
      recap: 'Reprises Leçons 1-3 : sumimasen, o ... kudasai, wa, desu ne'
    },
    culture: {
      title: 'Les konbini, piliers des quartiers japonais',
      text: 'Ouverts 24h/24 (7-Eleven, Lawson, FamilyMart), les konbini font office de supérette, guichet, billetterie et point de repère familier dans la rue.'
    },
    lines: [
      {
        speaker: 'B',
        jp: 'すみません、駅はどこですか。',
        kana: 'すみません、えきはどこですか。',
        romaji: 'Sumimasen, eki wa doko desu ka.',
        literal: 'Excusez-moi, gare [thème] où est [?] ?',
        fr: 'Excusez-moi, où se trouve la gare ?',
        notes: ['« Doko » = où. On reprend « sumimasen » (Leçon 1) et « wa ... desu ka » (Leçon 3).']
      },
      {
        speaker: 'A',
        jp: '駅ですか。あそこですよ。',
        kana: 'えきですか。あそこですよ。',
        romaji: 'Eki desu ka. Asoko desu yo.',
        literal: 'Gare est [?] ? Là-bas est [insistance].',
        fr: 'La gare ? C’est là-bas !',
        notes: ['« Asoko » = là-bas. La particule « yo » rassure ou précise l’information.']
      },
      {
        speaker: 'B',
        jp: 'ああ、あそこですね。どう行きますか。',
        kana: 'ああ、あそこですね。どういきますか。',
        romaji: 'Ā, asoko desu ne. Dō ikimasu ka.',
        literal: 'Ah, là-bas est n’est-ce-pas. Comment allez-vous [?] ?',
        fr: 'Ah, c’est là-bas, n’est-ce pas ? Comment y va-t-on ?',
        notes: ['Reprise de « desu ne » (Leçon 2) et « ikimasu » (Leçon 1).']
      },
      {
        speaker: 'A',
        jp: 'まずまっすぐ行って、コンビニの角を左に曲がってください。',
        kana: 'まずまっすぐいって、コンビニのかどをひだりにまがってください。',
        romaji: 'Mazu massugu itte, konbini no kado o hidari ni magatte kudasai.',
        literal: 'D’abord tout-droit en-allant, supérette de coin [COD] gauche vers tournez s’il-vous-plaît.',
        fr: 'D’abord allez tout droit, puis tournez à gauche au coin de la supérette.',
        notes: ['« No » relie « konbini » et « kado » (« le coin de la supérette ») ; « o ... kudasai » (Leçon 2) demande l’action.']
      },
      {
        speaker: 'B',
        jp: '分かりました。どうもありがとうございます。',
        kana: 'わかりました。どうもありがとうございます。',
        romaji: 'Wakarimashita. Dōmo arigatō gozaimasu.',
        literal: 'J’ai compris. Vraiment merci beaucoup.',
        fr: 'J’ai compris. Merci beaucoup.',
        notes: ['« Wakarimashita » signifie « j’ai compris ».']
      }
    ],
    exercises: {
      version: [
        { jp: '駅はどこですか。', fr: 'Où est la gare ?' },
        { jp: 'コンビニの角を左に曲がってください。', fr: 'Tournez à gauche au coin de la supérette.' }
      ],
      theme: [
        { prompt: 'C’est là-bas.', answer: 'あそこです', hint: 'Asoko desu' },
        { prompt: 'J’ai compris.', answer: '分かりました', hint: 'Wakarimashita' }
      ]
    },
    vocab: [
      { jp: '駅', kana: 'えき', romaji: 'eki', fr: 'gare' },
      { jp: '左', kana: 'ひだり', romaji: 'hidari', fr: 'gauche' },
      { jp: '角', kana: 'かど', romaji: 'kado', fr: 'coin (de rue)' }
    ]
  },
  {
    id: 5,
    type: 'dialogue',
    title: 'Acheter un billet',
    subtitle: 'Chiffres et compteurs (« ikura », « mai »)',
    guide: {
      goal: 'Acheter des billets en précisant la destination et la quantité, avec calme.',
      formula: '[Lieu] + made + [Objet] + o + [Chiffre + Compteur] + kudasai',
      breakdown: 'On réutilise « o ... kudasai » (Leçon 2) et « wa ... desu ne » (Leçons 1-2). « Made » indique « jusqu’à ».',
      recap: 'Reprises Leçons 1-4 : sumimasen, o ... kudasai, desu ne, wa'
    },
    lines: [
      {
        speaker: 'B',
        jp: 'すみません、東京まで切符を二枚ください。',
        kana: 'すみません、とうきょうまできっぷをにまいください。',
        romaji: 'Sumimasen, Tōkyō made kippu o ni-mai kudasai.',
        literal: 'Excusez-moi, Tokyo jusqu’à billet [COD] deux-feuilles donnez-moi.',
        fr: 'Excusez-moi, deux billets pour Tokyo, s’il vous plaît.',
        notes: ['« Made » = jusqu’à. « -mai » compte les objets plats (billets, feuilles).']
      },
      {
        speaker: 'A',
        jp: '東京ですね。はい、二枚ですね。',
        kana: 'とうきょうですね。はい、にまいですね。',
        romaji: 'Tōkyō desu ne. Hai, ni-mai desu ne.',
        literal: 'Tokyo est n’est-ce-pas. Oui, deux-feuilles est n’est-ce-pas.',
        fr: 'Pour Tokyo, donc. Oui, deux billets, n’est-ce pas ?',
        notes: ['L’employé confirme avec « desu ne » (Leçon 2).']
      },
      {
        speaker: 'B',
        jp: 'はい、そうです。全部でいくらですか。',
        kana: 'はい、そうです。ぜんぶでいくらですか。',
        romaji: 'Hai, sō desu. Zenbu de ikura desu ka.',
        literal: 'Oui, ainsi est. Tout en combien est [?] ?',
        fr: 'Oui, c’est cela. Cela fait combien en tout ?',
        notes: ['« Sō desu » = c’est cela / oui. « Ikura » = combien (prix).']
      },
      {
        speaker: 'A',
        jp: '全部で四百円です。',
        kana: 'ぜんぶでよんひゃくえんです。',
        romaji: 'Zenbu de yon-hyaku-en desu.',
        literal: 'Tout en quatre-cents-yens est.',
        fr: 'Cela fait quatre cents yens en tout.',
        notes: ['Yon-hyaku-en = 400 yens.']
      },
      {
        speaker: 'B',
        jp: 'はい、千円です。お釣りは六百円ですね。',
        kana: 'はい、せんえんです。おつりはろっぴゃくえんですね。',
        romaji: 'Hai, sen-en desu. O-tsuri wa roppyaku-en desu ne.',
        literal: 'Oui, mille-yens est. Monnaie [thème] six-cents-yens est n’est-ce-pas.',
        fr: 'Voici mille yens. La monnaie est de six cents yens, n’est-ce pas ?',
        notes: ['Roku + hyaku devient « roppyaku » (600) ; « wa » marque « la monnaie » (Leçon 3).']
      }
    ],
    exercises: {
      version: [
        { jp: '東京まで切符を二枚ください。', fr: 'Deux billets pour Tokyo, s’il vous plaît.' },
        { jp: '全部でいくらですか。', fr: 'Cela coûte combien en tout ?' }
      ],
      theme: [
        { prompt: 'Jusqu’à Tokyo.', answer: '東京まで', hint: 'Tōkyō made' },
        { prompt: 'Mille yens.', answer: '千円', hint: 'Sen-en' }
      ]
    },
    vocab: [
      { jp: '切符', kana: 'きっぷ', romaji: 'kippu', fr: 'billet, ticket' },
      { jp: 'お釣り', kana: 'おつり', romaji: 'o-tsuri', fr: 'monnaie rendue' },
      { jp: '全部', kana: 'ぜんぶ', romaji: 'zenbu', fr: 'le tout, en tout' }
    ]
  },
  {
    id: 6,
    type: 'dialogue',
    title: 'Dans une boutique',
    subtitle: 'Démonstratifs « kore, sore, are »',
    guide: {
      goal: 'Comparer des articles selon leur distance et commenter leur prix.',
      formula: '[Kore / Sore / Are] + wa + [Prix / Adjectif] + desu',
      breakdown: '« Kore » (près de moi), « sore » (près de toi), « are » (loin des deux). On réemploie « ikura », « ne » et « yo ».',
      recap: 'Reprises Leçons 1-5 : ikura desu ka, desu ne, desu yo'
    },
    culture: {
      title: 'Le yen (円) et l’absence de pourboire',
      text: 'Instauré en 1871 à l’ère Meiji (le kanji 円 signifie « rond »), le yen n’a pas de centimes d’usage courant. Le service étant inclus partout, on ne laisse jamais de pourboire.'
    },
    lines: [
      {
        speaker: 'B',
        jp: 'すみません、これはいくらですか。',
        kana: 'すみません、これはいくらですか。',
        romaji: 'Sumimasen, kore wa ikura desu ka.',
        literal: 'Excusez-moi, ceci [thème] combien est [?] ?',
        fr: 'Excusez-moi, combien coûte ceci ?',
        notes: ['« Kore » désigne l’objet proche de celui qui parle ; « ikura » a été vu en Leçon 5.']
      },
      {
        speaker: 'A',
        jp: 'それは三千円です。',
        kana: 'それはさんぜんえんです。',
        romaji: 'Sore wa san-zen-en desu.',
        literal: 'Cela [thème] trois-mille-yens est.',
        fr: 'Cela coûte trois mille yens.',
        notes: ['« Sore » désigne ce qui est proche de l’interlocuteur.']
      },
      {
        speaker: 'B',
        jp: 'ああ、三千円ですか。ちょっと高いですね。',
        kana: 'ああ、さんぜんえんですか。ちょっとたかいですね。',
        romaji: 'Ā, san-zen-en desu ka. Chotto takai desu ne.',
        literal: 'Ah, trois-mille-yens est [?] ? Un-peu cher est n’est-ce-pas.',
        fr: 'Ah, trois mille yens ? C’est un peu cher, n’est-ce pas ?',
        notes: ['Reprise en écho du prix avant de donner son avis avec « ne » (Leçon 2).']
      },
      {
        speaker: 'A',
        jp: 'では、あれはどうですか。',
        kana: 'では、あれはどうですか。',
        romaji: 'De wa, are wa dō desu ka.',
        literal: 'Alors, cela-là-bas [thème] comment est [?] ?',
        fr: 'Alors, que diriez-vous de celui-là, là-bas ?',
        notes: ['« Are » désigne ce qui est éloigné des deux personnes ; « dō desu ka » demande un avis (« comment est... ? »).']
      },
      {
        speaker: 'A',
        jp: 'あれは千五百円です。とても安いですよ！',
        kana: 'あれはせんごひゃくえんです。とてもやすいですよ！',
        romaji: 'Are wa sen-go-hyaku-en desu. Totemo yasui desu yo!',
        literal: 'Cela-là-bas [thème] mille-cinq-cents-yens est. Très bon-marché est [insistance] !',
        fr: 'Celui-là coûte mille cinq cents yens. Il est très bon marché !',
        notes: ['« Yo » souligne le bon prix (comme en Leçon 4).']
      }
    ],
    exercises: {
      version: [
        { jp: 'これはいくらですか。', fr: 'Combien coûte ceci ?' },
        { jp: 'とても安いですよ。', fr: 'C’est très bon marché !' }
      ],
      theme: [
        { prompt: 'C’est un peu cher.', answer: 'ちょっと高いです', hint: 'Chotto takai desu' },
        { prompt: 'Celui-là (là-bas).', answer: 'あれ', hint: 'Are' }
      ]
    },
    vocab: [
      { jp: '高い', kana: 'たかい', romaji: 'takai', fr: 'cher, haut' },
      { jp: '安い', kana: 'やすい', romaji: 'yasui', fr: 'bon marché' },
      { jp: 'これ / それ / あれ', kana: 'これ / それ / あれ', romaji: 'kore / sore / are', fr: 'ceci / cela / cela là-bas' }
    ]
  },
  {
    id: 7,
    type: 'review',
    title: 'Révision & Synthèse 1',
    subtitle: 'Particules essentielles et démonstratifs ko-so-a-do',
    guide: {
      goal: 'Faire le point sur la structure des phrases des Leçons 1 à 6 avant d’aborder les verbes en « -masu » à la Leçon 8.',
      formula: '[Thème] wa + [Complément] o/no/to + [Nom / Adjectif + desu]',
      breakdown: 'Chaque particule se colle après le mot qu’elle précise et indique son rôle dans la phrase.'
    },
    sections: [
      {
        heading: '1. Les particules de base (wa, ka, o, no, to, mo)',
        explanation:
          'Les particules se placent toujours APRÈS le mot qu’elles déterminent : thème (wa), question (ka), COD (o), lien « de » (no), « et » (to) et « aussi » (mo).',
        examples: [
          { jp: '私は学生です。', romaji: 'Watashi wa gakusei desu.', fr: 'Je suis étudiant. (wa = thème)' },
          { jp: 'コーヒーと抹茶をください。', romaji: 'Kōhī to matcha o kudasai.', fr: 'Un café et un matcha, s’il vous plaît. (to / o)' },
          { jp: 'コンビニの角です。', romaji: 'Konbini no kado desu.', fr: 'C’est le coin de la supérette. (no = de)' }
        ]
      },
      {
        heading: '2. Le système Ko-So-A-Do',
        explanation:
          'Les démonstratifs suivent la distance : Ko- (proche de moi), So- (proche de toi), A- (loin des deux), Do- (question).',
        examples: [
          { jp: 'これ / それ / あれ / どれ', romaji: 'kore / sore / are / dore', fr: 'ceci / cela / cela là-bas / lequel' },
          { jp: 'ここ / そこ / あそこ / どこ', romaji: 'koko / soko / asoko / doko', fr: 'ici / là / là-bas / où' }
        ]
      }
    ],
    exercises: {
      version: [
        { jp: 'コンビニの角', fr: 'Le coin de la supérette' },
        { jp: 'あれはいくらですか。', fr: 'Combien coûte celui-là ?' }
      ],
      theme: [
        { prompt: 'Où est la gare ?', answer: '駅はどこですか', hint: 'Eki wa doko desu ka' },
        { prompt: 'Je suis Canadien.', answer: '私はカナダ人です', hint: 'Watashi wa Kanada-jin desu' }
      ]
    },
    vocab: [
      { jp: '近く', kana: 'ちかく', romaji: 'chikaku', fr: 'proximité, près de' },
      { jp: 'どれ', kana: 'どれ', romaji: 'dore', fr: 'lequel' }
    ]
  },
  {
    id: 8,
    type: 'dialogue',
    title: 'L’heure et le quotidien',
    subtitle: 'Dire l’heure et utiliser les verbes en « -masu »',
    guide: {
      goal: 'Demander l’heure et décrire sa routine quotidienne avec des verbes polis en « -masu ».',
      formula: '[Heure] + ni + [Objet] + o + [Verbe -masu]',
      breakdown: '« Ni » fixe le moment précis (« à 7h ») ; le verbe en « -masu » vient en fin de phrase. On retrouve « sumimasen », « o » et « mo ».',
      recap: 'Reprises Leçons 1-3 : sumimasen, o (COD), watashi mo, kōhī'
    },
    lines: [
      {
        speaker: 'B',
        jp: 'すみません、今何時ですか。',
        kana: 'すみません、いまなんじですか。',
        romaji: 'Sumimasen, ima nan-ji desu ka.',
        literal: 'Excusez-moi, maintenant quelle-heure est [?] ?',
        fr: 'Excusez-moi, quelle heure est-il maintenant ?',
        notes: ['« Ima » = maintenant ; « nan-ji » = quelle heure.']
      },
      {
        speaker: 'A',
        jp: '今ですか。午前八時半です。',
        kana: 'いまですか。ごぜんはちじはんです。',
        romaji: 'Ima desu ka. Gozen hachi-ji han desu.',
        literal: 'Maintenant est [?] ? Matin huit-heures demie est.',
        fr: 'Maintenant ? Il est huit heures et demie du matin.',
        notes: ['« Han » = et demie. Gozen = matin, Gogo = après-midi.']
      },
      {
        speaker: 'B',
        jp: '早いですね。毎日何時に起きますか。',
        kana: 'はやいですね。まいにちなんじにおきますか。',
        romaji: 'Hayai desu ne. Mainichi nan-ji ni okimasu ka.',
        literal: 'Tôt/rapide est n’est-ce-pas. Chaque-jour quelle-heure à vous-levez [?] ?',
        fr: 'C’est tôt, n’est-ce pas ? Vous vous levez à quelle heure tous les jours ?',
        notes: ['« Ni » marque l’heure à laquelle se produit l’action (« à... »).']
      },
      {
        speaker: 'A',
        jp: '七時に起きます。それから朝ご飯を食べます。',
        kana: 'しちじにおきます。それからあさごはんをたべます。',
        romaji: 'Shichi-ji ni okimasu. Sorekara asa-gohan o tabemasu.',
        literal: 'Sept-heures à je-me-lève. Ensuite petit-déjeuner [COD] je-mange.',
        fr: 'Je me lève à sept heures. Ensuite, je prends mon petit-déjeuner.',
        notes: ['On retrouve la particule « o » (Leçon 2) devant le verbe « tabemasu » (manger).']
      },
      {
        speaker: 'B',
        jp: '私も七時に起きます。コーヒーも飲みます。',
        kana: 'わたしもななじにおきます。コーヒーものみます。',
        romaji: 'Watashi mo shichi-ji ni okimasu. Kōhī mo nomimasu.',
        literal: 'Moi aussi sept-heures à je-me-lève. Café aussi je-bois.',
        fr: 'Moi aussi, je me lève à sept heures. Je bois aussi un café.',
        notes: ['« Watashi mo » (Leçon 3) et « kōhī » (Leçon 2) s’intègrent à la routine.']
      }
    ],
    exercises: {
      version: [
        { jp: '今何時ですか。', fr: 'Quelle heure est-il maintenant ?' },
        { jp: 'それから朝ご飯を食べます。', fr: 'Ensuite, je prends le petit-déjeuner.' }
      ],
      theme: [
        { prompt: 'Je me lève à sept heures.', answer: '七時に起きます', hint: 'Shichi-ji ni okimasu' },
        { prompt: 'Il est huit heures et demie.', answer: '八時半です', hint: 'Hachi-ji han desu' }
      ]
    },
    vocab: [
      { jp: '今', kana: 'いま', romaji: 'ima', fr: 'maintenant' },
      { jp: '起きます', kana: 'おきます', romaji: 'okimasu', fr: 'se lever' },
      { jp: '飲みます', kana: 'のみます', romaji: 'nomimasu', fr: 'boire' }
    ]
  },
  {
    id: 9,
    type: 'dialogue',
    title: 'À l’izakaya',
    subtitle: 'Exprimer ses envies (« -tai desu ») et choisir',
    guide: {
      goal: 'Dire ce qu’on a envie de manger et choisir sa boisson, en réutilisant « to » et « wa ».',
      formula: '[Chose désirée] + ga + [Radical verbe]-tai desu',
      breakdown: 'Remplacez « -masu » par « -tai desu » (tabemasu → tabetai desu = vouloir manger). Pour choisir : « [Option] ni shimasu ».',
      recap: 'Reprises Leçons 1-3 : to (et), wa, sochira wa ?, watashi mo'
    },
    culture: {
      title: 'L’izakaya et le rituel du Kanpai',
      text: 'L’izakaya est un bistrot convivial où l’on partage de petits plats (yakitori, edamame). On attend que tout le monde soit servi avant de lever son verre avec « Kanpai ! ».'
    },
    lines: [
      {
        speaker: 'A',
        jp: 'お疲れさまです。今日、何を食べたいですか。',
        kana: 'おつかれさまです。きょう、なにをたべたいですか。',
        romaji: 'Otsukaresama desu. Kyō, nani o tabetai desu ka.',
        literal: 'Bon-travail est. Aujourd’hui, quoi [COD] voulez-manger est [?] ?',
        fr: 'Bon courage pour cette journée. Aujourd’hui, qu’avez-vous envie de manger ?',
        notes: ['« Otsukaresama desu » salue naturellement la fin d’une journée ou d’un effort.']
      },
      {
        speaker: 'B',
        jp: 'そうですね。焼き鳥と枝豆が食べたいです。',
        kana: 'そうですね。やきとりとえだまめがたべたいです。',
        romaji: 'Sō desu ne. Yakitori to edamame ga tabetai desu.',
        literal: 'Ainsi est n’est-ce-pas. Yakitori et edamame [sujet] veux-manger est.',
        fr: 'Voyons… J’ai envie de manger des yakitori et des edamame.',
        notes: ['« To » relie les deux plats (Leçon 2) ; avec « -tai », l’objet prend souvent « ga » ou « o ».']
      },
      {
        speaker: 'A',
        jp: 'いいですね。飲み物はどうしますか。',
        kana: 'いいですね。のみものはどうしますか。',
        romaji: 'Ii desu ne. Nomimono wa dō shimasu ka.',
        literal: 'Bien est n’est-ce-pas. Boisson [thème] comment faites-vous [?] ?',
        fr: 'C’est une bonne idée. Et comme boisson, que prenez-vous ?',
        notes: ['« Nomimono wa » reprend le thème avec « wa » (Leçon 3).']
      },
      {
        speaker: 'B',
        jp: '私は生ビールにします。そちらは？',
        kana: 'わたしはなまビールにします。そちらは？',
        romaji: 'Watashi wa nama-bīru ni shimasu. Sochira wa?',
        literal: 'Moi [thème] bière-pression à je-fais. Et-de-votre-côté [thème] ?',
        fr: 'Je vais prendre une bière pression. Et vous ?',
        notes: ['« X ni shimasu » exprime un choix (« je prends X ») ; « sochira wa ? » relance la conversation (Leçon 1).']
      },
      {
        speaker: 'A',
        jp: '私もビールにします。では、乾杯！',
        kana: 'わたしもビールにします。では、かんぱい！',
        romaji: 'Watashi mo bīru ni shimasu. De wa, kanpai!',
        literal: 'Moi aussi bière à je-fais. Alors, santé !',
        fr: 'Moi aussi, je prends une bière. Alors, santé !',
        notes: ['« Watashi mo » (Leçon 3) + « ni shimasu » : un enchaînement souple avant le toast.']
      }
    ],
    exercises: {
      version: [
        { jp: '焼き鳥と枝豆が食べたいです。', fr: 'J’ai envie de manger des yakitori et des edamame.' },
        { jp: '私は生ビールにします。', fr: 'Je vais prendre une bière pression.' }
      ],
      theme: [
        { prompt: 'Santé ! (Toast)', answer: '乾杯', hint: 'Kanpai' },
        { prompt: 'Que voulez-vous manger ?', answer: '何を食べたいですか', hint: 'Nani o tabetai desu ka' }
      ]
    },
    vocab: [
      { jp: '飲み物', kana: 'のみもの', romaji: 'nomimono', fr: 'boisson' },
      { jp: '乾杯', kana: 'かんぱい', romaji: 'kanpai', fr: 'santé ! (toast)' },
      { jp: '今日', kana: 'きょう', romaji: 'kyō', fr: 'aujourd’hui' }
    ]
  },
  {
    id: 10,
    type: 'dialogue',
    title: 'La météo et le week-end',
    subtitle: 'Le passé des adjectifs et des noms',
    guide: {
      goal: 'Parler de la météo et d’un week-end au passé en réutilisant « desu », « ne » et « mo ».',
      formula: 'Nom/Adj-na + deshita  |  Adj-i (-i → -katta) + desu',
      breakdown: 'Les noms et adjectifs en -na font leur passé avec « deshita » ; les adjectifs en -i remplacent -i par « -katta desu ».',
      recap: 'Reprises Leçons 3, 4, 9 : no, watashi mo, forme en -tai'
    },
    lines: [
      {
        speaker: 'A',
        jp: '昨日はいい天気でしたね。',
        kana: 'きのうはいいてんきでしたね。',
        romaji: 'Kinō wa ii tenki deshita ne.',
        literal: 'Hier [thème] bon temps était n’est-ce-pas.',
        fr: 'Il faisait beau hier, n’est-ce pas ?',
        notes: ['« Deshita » est le passé poli de « desu » (« était »).']
      },
      {
        speaker: 'B',
        jp: '本当ですね。でも今日はちょっと寒いです。',
        kana: 'ほんとうですね。でもきょうはちょっとさむいです。',
        romaji: 'Hontō desu ne. Demo kyō wa chotto samui desu.',
        literal: 'Vrai est n’est-ce-pas. Mais aujourd’hui [thème] un-peu froid est.',
        fr: 'C’est vrai. Mais aujourd’hui, il fait un peu froid.',
        notes: ['« Samui » est un adjectif en -i au présent (« samui desu »).']
      },
      {
        speaker: 'A',
        jp: 'ところで、週末の旅行はどうでしたか。',
        kana: 'ところで、しゅうまつのりょこうはどうでしたか。',
        romaji: 'Tokoro de, shūmatsu no ryokō wa dō deshita ka.',
        literal: 'À-propos, week-end de voyage [thème] comment était [?] ?',
        fr: 'Au fait, comment s’est passé votre voyage ce week-end ?',
        notes: ['« Tokoro de » amène un nouveau sujet en douceur (« au fait... ») ; « no » relie « week-end » et « voyage » (Leçon 4).']
      },
      {
        speaker: 'B',
        jp: 'とても楽しかったですよ！京都は綺麗でした。',
        kana: 'とてもたのしかったですよ！きょうとはきれいでした。',
        romaji: 'Totemo tanoshikatta desu yo! Kyōto wa kirei deshita.',
        literal: 'Très amusant-était est [insistance] ! Kyoto [thème] jolie était.',
        fr: 'C’était vraiment chouette ! Kyoto était magnifique.',
        notes: ['Tanoshii → tanoshikatta desu (adjectif en -i) ; kirei → kirei deshita (adjectif en -na).']
      },
      {
        speaker: 'A',
        jp: 'いいですね。私も京都に行きたいです。',
        kana: 'いいですね。わたしもきょうとにいきたいです。',
        romaji: 'Ii desu ne. Watashi mo Kyōto ni ikitai desu.',
        literal: 'Bien est n’est-ce-pas. Moi aussi Kyoto vers veux-aller est.',
        fr: 'C’est chouette. Moi aussi, j’ai envie d’aller à Kyoto.',
        notes: ['Reprise de « watashi mo » (Leçon 3) et de la forme « -tai » (Leçon 9) avec « ikitai » (vouloir aller).']
      }
    ],
    exercises: {
      version: [
        { jp: '昨日はいい天気でした。', fr: 'Il faisait beau hier.' },
        { jp: 'とても楽しかったです。', fr: 'C’était très amusant.' }
      ],
      theme: [
        { prompt: 'Aujourd’hui il fait froid.', answer: '今日は寒いです', hint: 'Kyō wa samui desu' },
        { prompt: 'Kyoto était jolie.', answer: '京都は綺麗でした', hint: 'Kyōto wa kirei deshita' }
      ]
    },
    vocab: [
      { jp: '天気', kana: 'てんき', romaji: 'tenki', fr: 'temps (météo)' },
      { jp: '楽しい', kana: 'たのしい', romaji: 'tanoshii', fr: 'amusant, agréable' },
      { jp: '昨日', kana: 'きのう', romaji: 'kinō', fr: 'hier' }
    ]
  },
  {
    id: 11,
    type: 'dialogue',
    title: 'Dans le Shinkansen',
    subtitle: 'Moyens de transport (« de ») et durée (« kara... made »)',
    guide: {
      goal: 'Expliquer un trajet, un moyen de transport et une durée, en retrouvant « made » et « ikimasu ».',
      formula: '[Départ] kara [Arrivée] made + [Moyen] de + ikimasu',
      breakdown: '« Kara » (depuis) et « made » (jusqu’à, vu en Leçon 5) encadrent le trajet ; « de » marque le moyen utilisé.',
      recap: 'Reprises Leçons 5, 8, 10 : made, han (et demie), suite du voyage à Kyoto'
    },
    culture: {
      title: 'Le Shinkansen, pionnier de la grande vitesse (1964)',
      text: 'Inauguré pour les Jeux olympiques de Tokyo de 1964 entre Tokyo et Osaka, le Shinkansen est réputé pour sa régularité et son confort.'
    },
    lines: [
      {
        speaker: 'A',
        jp: '京都の次は、どうやって大阪まで行きますか。',
        kana: 'きょうとのつぎは、どうやっておおさかまでいきますか。',
        romaji: 'Kyōto no tsugi wa, dō yatte Ōsaka made ikimasu ka.',
        literal: 'Kyoto de suivant [thème], comment en-faisant Osaka jusqu’à allez-vous [?] ?',
        fr: 'Après Kyoto, comment allez-vous jusqu’à Osaka ?',
        notes: ['Relie l’étape de Kyoto (Leçon 10) à la suite du voyage avec « made » (Leçon 5).']
      },
      {
        speaker: 'B',
        jp: '新幹線で行きます。速くて快適ですよ。',
        kana: 'しんかんせんでいきます。はやくてかいてきですよ。',
        romaji: 'Shinkansen de ikimasu. Hayakute kaiteki desu yo.',
        literal: 'Shinkansen par je-vais. Rapide-et confortable est [insistance].',
        fr: 'J’y vais en Shinkansen. C’est rapide et confortable !',
        notes: ['« De » indique le moyen de transport ; hayai → hayakute pour relier à un autre adjectif.']
      },
      {
        speaker: 'A',
        jp: 'なるほど。東京から大阪までどのくらいかかりますか。',
        kana: 'なるほど。とうきょうからおおさかまでどのくらいかかりますか。',
        romaji: 'Naruhodo. Tōkyō kara Ōsaka made dono kurai kakarimasu ka.',
        literal: 'Je-vois. Tokyo depuis Osaka jusqu’à combien-de-temps cela-prend [?] ?',
        fr: 'Je vois. Combien de temps faut-il de Tokyo à Osaka ?',
        notes: ['« Naruhodo » marque qu’on saisit l’explication ; « kara ... made » = de ... à.']
      },
      {
        speaker: 'B',
        jp: '約二時間半かかります。',
        kana: 'やくにじかんはんかかります。',
        romaji: 'Yaku ni-jikan han kakarimasu.',
        literal: 'Environ deux-heures-durée demie cela-prend.',
        fr: 'Cela prend environ deux heures et demie.',
        notes: ['« Han » (et demie) a déjà été vu pour l’heure en Leçon 8.']
      },
      {
        speaker: 'A',
        jp: '早いですね！私も乗ってみたいです。',
        kana: 'はやいですね！わたしもなってみたいです。',
        romaji: 'Hayai desu ne! Watashi mo notte mitai desu.',
        literal: 'Rapide est n’est-ce-pas ! Moi aussi monter veux-essayer est.',
        fr: 'C’est rapide, n’est-ce pas ? J’aimerais bien essayer aussi.',
        notes: ['Reprise de « hayai desu ne » et de « watashi mo » avec une nuance d’envie.']
      }
    ],
    exercises: {
      version: [
        { jp: '新幹線で行きます。', fr: 'J’y vais en Shinkansen.' },
        { jp: '二時間半かかります。', fr: 'Cela prend deux heures et demie.' }
      ],
      theme: [
        { prompt: 'De Tokyo à Osaka.', answer: '東京から大阪まで', hint: 'Tōkyō kara Ōsaka made' },
        { prompt: 'C’est rapide.', answer: '速いです', hint: 'Hayai desu' }
      ]
    },
    vocab: [
      { jp: '新幹線', kana: 'しんかんせん', romaji: 'shinkansen', fr: 'train à grande vitesse' },
      { jp: '速い', kana: 'はやい', romaji: 'hayai', fr: 'rapide' },
      { jp: 'から / まで', kana: 'から / まで', romaji: 'kara / made', fr: 'depuis / jusqu’à' }
    ]
  },
  {
    id: 12,
    type: 'dialogue',
    title: 'Proposer une sortie',
    subtitle: 'Inviter poliment (« -masen ka ») et proposer (« -mashō »)',
    guide: {
      goal: 'Proposer une sortie, s’accorder sur un lieu et une heure sans brusquer l’autre.',
      formula: '[Action] + masen ka ?  →  [Action] + mashō !',
      breakdown: '« -masen ka » invite avec douceur (« ne feriez-vous pas... ? ») ; « -mashō » propose une action commune (« faisons-le ! »).',
      recap: 'Reprises Leçons 4 & 8 : nan-ji ni (à quelle heure), doko (où), nomimasu'
    },
    culture: {
      title: 'Hachikō, symbole de fidélité à Shibuya',
      text: 'Dans les années 1920, le chien akita Hachikō attendait chaque soir son maître à la gare de Shibuya, même après sa disparition. Sa statue est l’un des points de rendez-vous les plus connus de Tokyo.'
    },
    lines: [
      {
        speaker: 'B',
        jp: '今度の土曜日、一緒に映画を見ませんか。',
        kana: 'こんどのどようび、いっしょにえいがをみませんか。',
        romaji: 'Kondo no doyōbi, issho ni eiga o mimasen ka.',
        literal: 'Prochain de samedi, ensemble film [COD] ne-regardez-vous-pas [?] ?',
        fr: 'Samedi prochain, ça te dit d’aller voir un film ensemble ?',
        notes: ['« -masen ka » est la forme courante et prévenante pour inviter.']
      },
      {
        speaker: 'A',
        jp: 'いいですね！ぜひ行きましょう。',
        kana: 'いいですね！ぜひいきましょう。',
        romaji: 'Ii desu ne! Zehi ikimashō.',
        literal: 'Bien est n’est-ce-pas ! Avec-plaisir allons-y.',
        fr: 'Bonne idée ! Allons-y avec plaisir.',
        notes: ['« -mashō » propose d’agir ensemble (« allons-y »).']
      },
      {
        speaker: 'B',
        jp: '映画のあとで、お茶も飲みませんか。',
        kana: 'えいがのあとで、おちゃものみませんか。',
        romaji: 'Eiga no ato de, o-cha mo nomimasen ka.',
        literal: 'Film de après en, thé aussi ne-buvez-vous-pas [?] ?',
        fr: 'Après le film, on boit aussi un thé ?',
        notes: ['« Mo » (aussi) et « nomimasu » (boire, Leçon 8) s’enchaînent naturellement après le cinéma.']
      },
      {
        speaker: 'A',
        jp: '賛成です。何時にどこで会いましょうか。',
        kana: 'さんせいです。なんじにどこであいましょうか。',
        romaji: 'Sansei desu. Nan-ji ni doko de aimashō ka.',
        literal: 'D’accord est. Quelle-heure à où en rencontrons-nous [?] ?',
        fr: 'D’accord. À quelle heure et où se retrouve-t-on ?',
        notes: ['« Nan-ji ni » (Leçon 8) + « doko de » (Leçon 4) : repère horaire et lieu de rencontre.']
      },
      {
        speaker: 'B',
        jp: '三時に渋谷駅のハチ公前で会いましょう。',
        kana: 'さんじにしぶやえきのハチこうまえであいましょう。',
        romaji: 'San-ji ni Shibuya-eki no Hachikō-mae de aimashō.',
        literal: 'Trois-heures à Shibuya-gare de Hachiko-devant en retrouvons-nous.',
        fr: 'Retrouvons-nous à 15 h devant Hachikō, à la gare de Shibuya.',
        notes: ['« No » relie « Shibuya-eki » et « Hachikō-mae » (Leçon 4).']
      }
    ],
    exercises: {
      version: [
        { jp: '一緒に映画を見ませんか。', fr: 'Veux-tu voir un film ensemble ?' },
        { jp: 'ぜひ行きましょう。', fr: 'Allons-y avec plaisir.' }
      ],
      theme: [
        { prompt: 'Bonne idée !', answer: 'いいですね', hint: 'Ii desu ne' },
        { prompt: 'Retrouvons-nous à trois heures.', answer: '三時に会いましょう', hint: 'San-ji ni aimashō' }
      ]
    },
    vocab: [
      { jp: '映画', kana: 'えいが', romaji: 'eiga', fr: 'film, cinéma' },
      { jp: '一緒', kana: 'いっしょ', romaji: 'issho', fr: 'ensemble' },
      { jp: '会いましょう', kana: 'あいましょう', romaji: 'aimashō', fr: 'retrouvons-nous' }
    ]
  },
  {
    id: 13,
    type: 'dialogue',
    title: 'Goûts et passions',
    subtitle: 'Exprimer ce qu’on aime (« ga suki desu »)',
    guide: {
      goal: 'Échanger sur ses goûts et ses points forts avec nuance, en réemployant « demo » et « mo ».',
      formula: '[Passion / Talent] + ga + [suki / tokui / jōzu] + desu',
      breakdown: '« Suki » (aimé) et « tokui » (point fort) s’emploient comme des adjectifs : l’élément aimé est suivi de « ga ».',
      recap: 'Reprises Leçons 10 & 12 : deshita, demo, issho ni, -mashō'
    },
    lines: [
      {
        speaker: 'A',
        jp: '映画の音楽も素敵でしたね。どんな音楽が好きですか。',
        kana: 'えいがのおんがくもすてきでしたね。どんなおんがくがすきですか。',
        romaji: 'Eiga no ongaku mo suteki deshita ne. Donna ongaku ga suki desu ka.',
        literal: 'Film de musique aussi chouette était n’est-ce-pas. Quel-genre musique [sujet] aimée est [?] ?',
        fr: 'La musique du film aussi était chouette, n’est-ce pas ? Quel genre de musique aimes-tu ?',
        notes: ['Fait le lien avec le film de la Leçon 12 et le passé en « deshita » de la Leçon 10.']
      },
      {
        speaker: 'B',
        jp: 'ジャズと日本のロックが大好きです。',
        kana: 'ジャズとにほんのロックがだいすきです。',
        romaji: 'Jazu to Nihon no rokku ga daisuki desu.',
        literal: 'Jazz et Japon de rock [sujet] très-aimé est.',
        fr: 'J’adore le jazz et le rock japonais.',
        notes: ['« Daisuki » = adorer ; « Nihon no » (Leçon 4) qualifie le rock.']
      },
      {
        speaker: 'A',
        jp: 'いいですね。スポーツもしますか。',
        kana: 'いいですね。スポーツもしますか。',
        romaji: 'Ii desu ne. Supōtsu mo shimasu ka.',
        literal: 'Bien est n’est-ce-pas. Sport aussi faites-vous [?] ?',
        fr: 'C’est chouette. Tu fais aussi du sport ?',
        notes: ['« Mo » = aussi (Leçon 1 / Leçon 8).']
      },
      {
        speaker: 'B',
        jp: 'はい、テニスが得意です。でも水泳はあまり上手じゃありません。',
        kana: 'はい、テニスがとくいです。でもすいえいはあまりじょうずじゃありません。',
        romaji: 'Hai, tenisu ga tokui desu. Demo suiei wa amari jōzu ja arimasen.',
        literal: 'Oui, tennis [sujet] point-fort est. Mais natation [thème] pas-très doué n’est-pas.',
        fr: 'Oui, je suis bon au tennis. Mais en natation, je ne suis pas très doué.',
        notes: ['« Demo » (mais) a été vu en Leçon 10 ; « amari + négation » nuance (« pas très »).']
      },
      {
        speaker: 'A',
        jp: 'テニスいいですね！今度一緒にしましょう。',
        kana: 'テニスいいですね！こんどいっしょにしましょう。',
        romaji: 'Tenisu ii desu ne! Kondo issho ni shimashō.',
        literal: 'Tennis bien est n’est-ce-pas ! Prochaine-fois ensemble faisons.',
        fr: 'Le tennis, c’est chouette ! Faisons-en ensemble la prochaine fois.',
        notes: ['« Issho ni » (ensemble) et « -mashō » (proposons) reprennent la Leçon 12.']
      }
    ],
    exercises: {
      version: [
        { jp: 'どんな音楽が好きですか。', fr: 'Quel genre de musique aimes-tu ?' },
        { jp: 'あまり上手じゃありません。', fr: 'Je ne suis pas très doué.' }
      ],
      theme: [
        { prompt: 'J’adore le jazz.', answer: 'ジャズが大好きです', hint: 'Jazu ga daisuki desu' },
        { prompt: 'Tu fais aussi du sport ?', answer: 'スポーツもしますか', hint: 'Supōtsu mo shimasu ka' }
      ]
    },
    vocab: [
      { jp: '音楽', kana: 'おんがく', romaji: 'ongaku', fr: 'musique' },
      { jp: '好き', kana: 'すき', romaji: 'suki', fr: 'aimé, apprécié' },
      { jp: '得意', kana: 'とくい', romaji: 'tokui', fr: 'point fort, doué pour' }
    ]
  },
  {
    id: 14,
    type: 'review',
    title: 'Révision & Synthèse 2',
    subtitle: 'Verbes en -masu, passé des adjectifs et nuances',
    guide: {
      goal: 'Réunir les formes verbales, le passé et les particules de lieu vues des Leçons 8 à 13.',
      formula: '[Temps] ni + [Lieu d’action] de + [Objet] o + [Radical verbe + terminaison]',
      breakdown: 'Un seul radical verbal permet de varier les temps et nuances : présent/futur (-masu), négation (-masen), passé (-mashita), envie (-tai), invitation (-mashō).'
    },
    sections: [
      {
        heading: '1. Les formes verbales polies (-masu)',
        explanation:
          'À partir du verbe poli, vous pouvez exprimer la négation, le passé, l’envie ou l’invitation.',
        examples: [
          { jp: '行きます / 行きません', romaji: 'ikimasu / ikimasen', fr: 'je vais / je ne vais pas' },
          { jp: '行きました / 行きたいです', romaji: 'ikimashita / ikitai desu', fr: 'je suis allé / je veux aller' },
          { jp: '行きませんか / 行きましょう', romaji: 'ikimasen ka / ikimashō', fr: 'on y va ? / allons-y !' }
        ]
      },
      {
        heading: '2. Lieu d’action (de) vs Moment / Destination (ni)',
        explanation:
          '« Ni » marque l’heure précise ou la direction/arrivée ; « de » marque le lieu où l’on agit ou le moyen utilisé.',
        examples: [
          { jp: '七時に起きます。', romaji: 'Shichi-ji ni okimasu.', fr: 'Je me lève à 7 heures.' },
          { jp: '渋谷駅で会いましょう。', romaji: 'Shibuya-eki de aimashō.', fr: 'Retrouvons-nous à la gare de Shibuya.' }
        ]
      }
    ],
    exercises: {
      version: [
        { jp: '新幹線で行きました。', fr: 'J’y suis allé en Shinkansen.' },
        { jp: '映画を見ませんか。', fr: 'Veux-tu voir un film ?' }
      ],
      theme: [
        { prompt: 'C’était très amusant.', answer: 'とても楽しかったです', hint: 'Totemo tanoshikatta desu' },
        { prompt: 'Je vais prendre un café.', answer: 'コーヒーにします', hint: 'Kōhī ni shimasu' }
      ]
    },
    vocab: [
      { jp: '週末', kana: 'しゅうまつ', romaji: 'shūmatsu', fr: 'week-end' },
      { jp: '旅行', kana: 'りょこう', romaji: 'ryokō', fr: 'voyage' }
    ]
  }
];
