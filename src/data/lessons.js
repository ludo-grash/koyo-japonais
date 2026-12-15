export const LESSONS = [
  {
    id: 1,
    type: 'dialogue',
    title: 'Premières rencontres',
    subtitle: 'Salutations et politesse de base',
    guide: {
      goal: 'Saluer, demander comment ça va et remercier sans utiliser de pronoms personnels (« je », « vous »).',
      formula: '[Nom / Adjectif] + desu (+ ka ?)',
      breakdown: 'En japonais, « desu » (être) se place toujours à la fin. Ajouter « ka » transforme l’affirmation en question.'
    },
    culture: {
      title: 'L’art de l’ejigi (salutation inclinée)',
      text: 'Au Japon, on ne se serre pas la main : on incline le buste (15° entre collègues, 30° pour un client). Plus l’inclinaison est profonde, plus le respect est grand.'
    },
    lines: [
      {
        jp: 'こんにちは。お元気ですか。',
        kana: 'こんにちは。おげんきですか。',
        romaji: 'Konnichiwa. O-genki desu ka.',
        literal: 'Bonjour. Honorable-santé est [?] ?',
        fr: 'Bonjour. Comment allez-vous ?',
        notes: [
          'La particule interrogative « ka » en fin de phrase remplace le point d’interrogation.',
          'Le préfixe « o- » marque la politesse envers l’interlocuteur.'
        ]
      },
      {
        jp: 'はい、元気です。ありがとうございます。',
        kana: 'はい、げんきです。ありがとうございます。',
        romaji: 'Hai, genki desu. Arigatō gozaimasu.',
        literal: 'Oui, santé est. Merci beaucoup.',
        fr: 'Oui, je vais bien. Merci beaucoup.',
        notes: ['« Desu » (prononcé dess) est la copule polie équivalente à « être ».']
      },
      {
        jp: 'すみません、また明日。',
        kana: 'すみません、またあした。',
        romaji: 'Sumimasen, mata ashita.',
        literal: 'Excusez-moi, encore demain.',
        fr: 'Excusez-moi, à demain.',
        notes: ['« Sumimasen » signifie à la fois « excusez-moi », « pardon » et parfois « merci ».']
      },
      {
        jp: 'さようなら。',
        kana: 'さようなら。',
        romaji: 'Sayōnara.',
        literal: 'Au revoir.',
        fr: 'Au revoir.',
        notes: []
      }
    ],
    exercises: {
      version: [
        { jp: 'お元気ですか。', fr: 'Comment allez-vous ?' },
        { jp: 'また明日。', fr: 'À demain.' }
      ],
      theme: [
        { prompt: 'Oui, je vais bien.', answer: 'はい、元気です', hint: 'Hai, genki desu' },
        { prompt: 'Merci beaucoup.', answer: 'ありがとうございます', hint: 'Arigatō gozaimasu' }
      ]
    },
    vocab: [
      { jp: '元気', kana: 'げんき', romaji: 'genki', fr: 'en bonne santé' },
      { jp: '明日', kana: 'あした', romaji: 'ashita', fr: 'demain' }
    ]
  },
  {
    id: 2,
    type: 'dialogue',
    title: 'Au café',
    subtitle: 'Commander poliment avec « o kudasai »',
    guide: {
      goal: 'Commander des articles et exprimer une impression spontanée.',
      formula: '[Nom 1] to [Nom 2] + o + kudasai',
      breakdown: 'Le verbe « kudasai » (donnez-moi) vient tout à la fin. La particule « o » (を) s’accroche juste après l’objet commandé.'
    },
    culture: {
      title: 'La culture du thé matcha et des kissaten',
      text: 'Introduit de Chine au XIIe siècle par les moines zen, le matcha est le cœur de la cérémonie du thé (sadō). Les cafés japonais (kissaten) perpétuent ce soin extrême du service.'
    },
    lines: [
      {
        jp: 'いらっしゃいませ。ご注文は？',
        kana: 'いらっしゃいませ。ごちゅうもんは？',
        romaji: 'Irasshaimase. Go-chūmon wa?',
        literal: 'Bienvenue. Honorable-commande quant-à ?',
        fr: 'Bienvenue. Que désirez-vous commander ?',
        notes: ['« Irasshaimase » est la formule rituelle d’accueil dans tous les commerces au Japon.']
      },
      {
        jp: 'コーヒーと抹茶をください。',
        kana: 'コーヒーとまっちゃをください。',
        romaji: 'Kōhī to matcha o kudasai.',
        literal: 'Café et matcha [COD] donnez-moi.',
        fr: 'Un café et un thé matcha, s’il vous plaît.',
        notes: [
          '« To » relie deux noms (« et »).',
          '« O » (écrit を) marque le complément d’objet direct avant « kudasai ».'
        ]
      },
      {
        jp: 'かしこまりました。少々お待ちください。',
        kana: 'かしこまりました。しょうしょうおまちください。',
        romaji: 'Kashikomarimashita. Shōshō o-machi kudasai.',
        literal: 'C’est compris avec respect. Un-peu attente veuillez.',
        fr: 'Très bien. Veuillez patienter un instant.',
        notes: []
      },
      {
        jp: 'わあ、美味しいですね。',
        kana: 'わあ、おいしいですね。',
        romaji: 'Wā, oishii desu ne.',
        literal: 'Oh, délicieux est n’est-ce-pas.',
        fr: 'Oh, c’est délicieux, n’est-ce pas ?',
        notes: ['La particule finale « ne » cherche l’approbation de l’interlocuteur (« n’est-ce pas ? »).']
      }
    ],
    exercises: {
      version: [
        { jp: 'コーヒーをください。', fr: 'Un café, s’il vous plaît.' },
        { jp: '美味しいですね。', fr: 'C’est délicieux, n’est-ce pas ?' }
      ],
      theme: [
        { prompt: 'Un thé matcha, s’il vous plaît.', answer: '抹茶をください', hint: 'Matcha o kudasai' },
        { prompt: 'Café et matcha.', answer: 'コーヒーと抹茶', hint: 'Kōhī to matcha' }
      ]
    },
    vocab: [
      { jp: '抹茶', kana: 'まっちゃ', romaji: 'matcha', fr: 'thé vert matcha' },
      { jp: '美味しい', kana: 'おいしい', romaji: 'oishii', fr: 'délicieux' }
    ]
  },
  {
    id: 3,
    type: 'dialogue',
    title: 'Se présenter',
    subtitle: 'La particule de thème « wa »',
    guide: {
      goal: 'Donner son nom, sa nationalité et sa profession.',
      formula: '[Thème] + wa + [Information] + desu',
      breakdown: 'La particule « wa » (écrite は) agit comme un projecteur : « Quant à [Thème], voici l’info ».'
    },
    lines: [
      {
        jp: 'はじめまして。私はリュックです。',
        kana: 'はじめまして。わたしはリュックです。',
        romaji: 'Hajimemashite. Watashi wa Ryukku desu.',
        literal: 'Enchanté. Moi [thème] Luc est.',
        fr: 'Enchanté. Je suis Luc.',
        notes: ['« Wa » (écrit は) annonce le thème de la phrase : « Quant à moi, je suis Luc ».']
      },
      {
        jp: 'カナダ人です。よろしくお願いします。',
        kana: 'カナダじんです。よろしくおねがいします。',
        romaji: 'Kanada-jin desu. Yoroshiku onegaishimasu.',
        literal: 'Canada-personne est. Favorablement je-vous-en-prie.',
        fr: 'Je suis Canadien. Ravi de faire votre connaissance.',
        notes: ['Le suffixe « -jin » ajouté à un pays indique la nationalité (Nihon-jin = Japonais).']
      },
      {
        jp: 'こちらこそ。私は由美です。',
        kana: 'こちらこそ。わたしはゆみです。',
        romaji: 'Kochira koso. Watashi wa Yumi desu.',
        literal: 'De-ce-côté précisément. Moi [thème] Yumi est.',
        fr: 'C’est moi qui suis ravie. Je m’appelle Yumi.',
        notes: ['« Kochira koso » signifie « c’est moi qui vous remercie / pareillement ».']
      },
      {
        jp: 'リュックさんは学生ですか。',
        kana: 'リュックさんはがくせいですか。',
        romaji: 'Ryukku-san wa gakusei desu ka.',
        literal: 'Luc-M. [thème] étudiant est [?] ?',
        fr: 'Luc, êtes-vous étudiant ?',
        notes: ['« -san » est le titre de politesse universel, jamais utilisé pour soi-même.']
      },
      {
        jp: 'いいえ、エンジニアです。',
        kana: 'いいえ、エンジニアです。',
        romaji: 'Iie, enjinia desu.',
        literal: 'Non, ingénieur est.',
        fr: 'Non, je suis ingénieur.',
        notes: []
      }
    ],
    exercises: {
      version: [
        { jp: '私はカナダ人です。', fr: 'Je suis Canadien.' },
        { jp: '学生ですか。', fr: 'Êtes-vous étudiant ?' }
      ],
      theme: [
        { prompt: 'Enchanté.', answer: 'はじめまして', hint: 'Hajimemashite' },
        { prompt: 'Non, je suis ingénieur.', answer: 'いいえ、エンジニアです', hint: 'Iie, enjinia desu' }
      ]
    },
    vocab: [
      { jp: '私', kana: 'わたし', romaji: 'watashi', fr: 'je, moi' },
      { jp: '学生', kana: 'がくせい', romaji: 'gakusei', fr: 'étudiant' }
    ]
  },
  {
    id: 4,
    type: 'dialogue',
    title: 'Demander son chemin',
    subtitle: 'Où se trouve la gare ? (« doko »)',
    guide: {
      goal: 'Localiser un lieu et donner des indications simples.',
      formula: '[Lieu] + wa + doko desu ka / [Verbe -te] + kudasai',
      breakdown: 'En japonais, l’ordre de précision va toujours du plus général au plus précis : « Supérette DE coin » (konbini no kado).'
    },
    culture: {
      title: 'Les konbini, piliers des quartiers japonais',
      text: 'Ouverts 24h/24 (7-Eleven, Lawson, FamilyMart), les konbini servent à la fois de supérette, guichet bancaire, billetterie et point de repère géographique.'
    },
    lines: [
      {
        jp: 'すみません、駅はどこですか。',
        kana: 'すみません、えきはどこですか。',
        romaji: 'Sumimasen, eki wa doko desu ka.',
        literal: 'Excusez-moi, gare [thème] où est [?] ?',
        fr: 'Excusez-moi, où se trouve la gare ?',
        notes: ['« Doko » signifie « où ». La structure « X wa doko desu ka » permet de tout localiser.']
      },
      {
        jp: '駅ですか。あそこです。まっすぐ行ってください。',
        kana: 'えきですか。あそこです。まっすぐいってください。',
        romaji: 'Eki desu ka. Asoko desu. Massugu itte kudasai.',
        literal: 'Gare est [?] ? Là-bas est. Tout-droit allez s’il-vous-plaît.',
        fr: 'La gare ? C’est là-bas. Allez tout droit, s’il vous plaît.',
        notes: ['« Verbe en -te + kudasai » exprime une demande polie (« veuillez faire... »).']
      },
      {
        jp: 'そして、コンビニの角を左に曲がってください。',
        kana: 'そして、コンビニのかどをひだりにまがってください。',
        romaji: 'Soshite, konbini no kado o hidari ni magatte kudasai.',
        literal: 'Et-puis, supérette de coin [COD] gauche vers tournez s’il-vous-plaît.',
        fr: 'Ensuite, tournez à gauche au coin de la supérette.',
        notes: ['La particule « no » relie deux noms pour marquer la possession ou la précision (« le coin de la supérette »).']
      },
      {
        jp: '分かりました。どうもありがとうございます。',
        kana: 'わかりました。どうもありがとうございます。',
        romaji: 'Wakarimashita. Dōmo arigatō gozaimasu.',
        literal: 'J’ai compris. Vraiment merci beaucoup.',
        fr: 'J’ai compris. Merci infiniment.',
        notes: ['« Wakarimashita » (passé de wakarimasu) signifie littéralement « j’ai compris ».']
      }
    ],
    exercises: {
      version: [
        { jp: '駅はどこですか。', fr: 'Où est la gare ?' },
        { jp: 'まっすぐ行ってください。', fr: 'Allez tout droit, s’il vous plaît.' }
      ],
      theme: [
        { prompt: 'C’est là-bas.', answer: 'あそこです', hint: 'Asoko desu' },
        { prompt: 'J’ai compris.', answer: '分かりました', hint: 'Wakarimashita' }
      ]
    },
    vocab: [
      { jp: '駅', kana: 'えき', romaji: 'eki', fr: 'gare' },
      { jp: '左', kana: 'ひだり', romaji: 'hidari', fr: 'gauche' }
    ]
  },
  {
    id: 5,
    type: 'dialogue',
    title: 'Acheter un billet',
    subtitle: 'Chiffres et compteurs (« ikura », « mai »)',
    guide: {
      goal: 'Acheter un nombre précis d’objets et comprendre les prix en yens.',
      formula: '[Objet] + o + [Chiffre + Compteur] + kudasai',
      breakdown: 'On ne dit jamais « deux billets » directement : on place le compteur (-mai pour les choses plates) après la particule « o ».'
    },
    lines: [
      {
        jp: '東京まで切符を二枚ください。',
        kana: 'とうきょうまできっぷをにまいください。',
        romaji: 'Tōkyō made kippu o ni-mai kudasai.',
        literal: 'Tokyo jusqu’à billet [COD] deux-feuilles donnez-moi.',
        fr: 'Deux billets pour Tokyo, s’il vous plaît.',
        notes: [
          '« Made » indique la destination limite (« jusqu’à »).',
          'Le compteur « -mai » sert à compter les objets plats (billets, feuilles, assiettes).'
        ]
      },
      {
        jp: 'はい、全部で四百円です。',
        kana: 'はい、ぜんぶでよんひゃくえんです。',
        romaji: 'Hai, zenbu de yon-hyaku-en desu.',
        literal: 'Oui, total en quatre-cents-yens est.',
        fr: 'Oui, cela fait quatre cents yens en tout.',
        notes: ['Hyaku = 100 ; yon-hyaku = 400.']
      },
      {
        jp: 'はい、千円です。お釣りは六百円ですね。',
        kana: 'はい、せんえんです。おつりはろっぴゃくえんですね。',
        romaji: 'Hai, sen-en desu. O-tsuri wa roppyaku-en desu ne.',
        literal: 'Oui, mille-yens est. Monnaie [thème] six-cents-yens est n’est-ce-pas.',
        fr: 'Voici mille yens. La monnaie est de six cents yens, n’est-ce pas ?',
        notes: ['Notez la modification phonétique : roku + hyaku devient « roppyaku » (600).']
      }
    ],
    exercises: {
      version: [
        { jp: '切符を二枚ください。', fr: 'Deux billets, s’il vous plaît.' },
        { jp: '全部で四百円です。', fr: 'Cela fait 400 yens en tout.' }
      ],
      theme: [
        { prompt: 'Jusqu’à Tokyo.', answer: '東京まで', hint: 'Tōkyō made' },
        { prompt: 'Mille yens.', answer: '千円', hint: 'Sen-en' }
      ]
    },
    vocab: [
      { jp: '切符', kana: 'きっぷ', romaji: 'kippu', fr: 'billet, ticket' },
      { jp: 'お釣り', kana: 'おつり', romaji: 'o-tsuri', fr: 'monnaie rendue' }
    ]
  },
  {
    id: 6,
    type: 'dialogue',
    title: 'Dans une boutique',
    subtitle: 'Démonstratifs « kore, sore, are »',
    guide: {
      goal: 'Désigner un objet selon sa distance et demander son prix.',
      formula: '[Kore / Sore / Are] + wa + [Prix / Adjectif] + desu',
      breakdown: 'Trois niveaux de distance : « kore » (dans ma main), « sore » (près de toi), « are » (loin de nous deux).'
    },
    culture: {
      title: 'Le yen (円) et l’absence de pourboire',
      text: 'Créé en 1871 lors de l’ère Meiji (son kanji 円 signifie « rond »), le yen n’a pas de centimes courants. Au Japon, le service est toujours inclus : laisser un pourboire est mal vu.'
    },
    lines: [
      {
        jp: 'すみません、これはいくらですか。',
        kana: 'すみません、これはいくらですか。',
        romaji: 'Sumimasen, kore wa ikura desu ka.',
        literal: 'Excusez-moi, ceci [thème] combien est [?] ?',
        fr: 'Excusez-moi, combien coûte ceci ?',
        notes: ['« Kore » désigne un objet proche de celui qui parle ; « ikura » signifie « combien (prix) ».']
      },
      {
        jp: 'それは三千円です。',
        kana: 'それはさんぜんえんです。',
        romaji: 'Sore wa san-zen-en desu.',
        literal: 'Cela [thème] trois-mille-yens est.',
        fr: 'Cela coûte trois mille yens.',
        notes: ['« Sore » désigne l’objet proche de l’interlocuteur.']
      },
      {
        jp: 'ちょっと高いですね。あれは？',
        kana: 'ちょっとたかいですね。あれは？',
        romaji: 'Chotto takai desu ne. Are wa?',
        literal: 'Un-peu cher est n’est-ce-pas. Cela-là-bas [thème] ?',
        fr: 'C’est un peu cher. Et celui-là, là-bas ?',
        notes: ['« Are » désigne un objet éloigné des deux interlocuteurs.']
      },
      {
        jp: 'あれは千五百円です。とても安いですよ。',
        kana: 'あれはせんごひゃくえんです。とてもやすいですよ。',
        romaji: 'Are wa sen-go-hyaku-en desu. Totemo yasui desu yo.',
        literal: 'Cela-là-bas [thème] mille-cinq-cents-yens est. Très bon-marché est [insistance].',
        fr: 'Celui-là coûte mille cinq cents yens. Il est très bon marché !',
        notes: ['La particule finale « yo » apporte une nuance d’affirmation ou d’information nouvelle.']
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
      { jp: '安い', kana: 'やすい', romaji: 'yasui', fr: 'bon marché' }
    ]
  },
  {
    id: 7,
    type: 'review',
    title: 'Révision & Synthèse 1',
    subtitle: 'Particules essentielles et démonstratifs ko-so-a-do',
    guide: {
      goal: 'Consolider l’architecture de base de la phrase japonaise avant de lancer la 2ème Vague à la Leçon 8.',
      formula: '[Thème] wa + [Complément] o/no/to + [Verbe / Adjectif + desu]',
      breakdown: 'Toutes les particules sont des postpositions : elles se collent à la fin du mot qu’elles éclairent.'
    },
    sections: [
      {
        heading: '1. Les particules de base (wa, ka, o, no, to)',
        explanation:
          'En japonais, les particules se placent toujours APRÈS le mot qu’elles déterminent. Elles indiquent sa fonction grammaticale dans la phrase.',
        examples: [
          { jp: '私は学生です。', romaji: 'Watashi wa gakusei desu.', fr: 'Je suis étudiant. (wa = thème)' },
          { jp: 'コーヒーをください。', romaji: 'Kōhī o kudasai.', fr: 'Un café, s’il vous plaît. (o = COD)' },
          { jp: '駅の近くです。', romaji: 'Eki no chikaku desu.', fr: 'C’est près de la gare. (no = de)' }
        ]
      },
      {
        heading: '2. Le système Ko-So-A-Do',
        explanation:
          'Les démonstratifs s’organisent selon la distance : Ko- (proche de moi), So- (proche de toi), A- (loin des deux), Do- (question).',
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
      goal: 'Indiquer l’heure et situer une action quotidienne dans le temps.',
      formula: '[Heure] + ni + [Objet] + o + [Verbe -masu]',
      breakdown: 'La particule « ni » fixe le repère temporel précis (« à 7h »), tandis que le verbe en « -masu » clôt la phrase.'
    },
    lines: [
      {
        jp: 'すみません、今何時ですか。',
        kana: 'すみません、いまなんじですか。',
        romaji: 'Sumimasen, ima nan-ji desu ka.',
        literal: 'Excusez-moi, maintenant quelle-heure est [?] ?',
        fr: 'Excusez-moi, quelle heure est-il maintenant ?',
        notes: ['« Nan-ji » signifie « quelle heure ». Le compteur « -ji » indique les heures.']
      },
      {
        jp: '午前八時半です。',
        kana: 'ごぜんはちじはんです。',
        romaji: 'Gozen hachi-ji han desu.',
        literal: 'Matin huit-heures demie est.',
        fr: 'Il est huit heures et demie du matin.',
        notes: ['« Han » signifie « et demie ». Gozen = matin (AM), Gogo = après-midi (PM).']
      },
      {
        jp: '毎日何時に起きますか。',
        kana: 'まいにちなんじにおきますか。',
        romaji: 'Mainichi nan-ji ni okimasu ka.',
        literal: 'Chaque-jour quelle-heure à vous-levez [?] ?',
        fr: 'À quelle heure vous levez-vous tous les jours ?',
        notes: ['La particule « ni » indique le moment précis où se déroule l’action (« à 7h »).']
      },
      {
        jp: '七時に起きます。それから朝ご飯を食べます。',
        kana: 'しちじにおきます。それからあさごはんをたべます。',
        romaji: 'Shichi-ji ni okimasu. Sorekara asa-gohan o tabemasu.',
        literal: 'Sept-heures à je-me-lève. Ensuite petit-déjeuner [COD] je-mange.',
        fr: 'Je me lève à sept heures. Ensuite, je prends mon petit-déjeuner.',
        notes: ['Les verbes en « -masu » expriment aussi bien le présent habituel que le futur.']
      }
    ],
    exercises: {
      version: [
        { jp: '今何時ですか。', fr: 'Quelle heure est-il maintenant ?' },
        { jp: '朝ご飯を食べます。', fr: 'Je prends le petit-déjeuner.' }
      ],
      theme: [
        { prompt: 'Je me lève à sept heures.', answer: '七時に起きます', hint: 'Shichi-ji ni okimasu' },
        { prompt: 'Il est huit heures et demie.', answer: '八時半です', hint: 'Hachi-ji han desu' }
      ]
    },
    vocab: [
      { jp: '今', kana: 'いま', romaji: 'ima', fr: 'maintenant' },
      { jp: '起きます', kana: 'おきます', romaji: 'okimasu', fr: 'se lever' }
    ]
  },
  {
    id: 9,
    type: 'dialogue',
    title: 'À l’izakaya',
    subtitle: 'Exprimer ses envies (« -tai desu ») et choisir',
    guide: {
      goal: 'Dire ce qu’on a envie de manger/faire et arrêter son choix.',
      formula: '[Chose désirée] + ga + [Radical verbe]-tai desu',
      breakdown: 'Remplacez « -masu » par « -tai desu » (tabemasu → tabetai desu = vouloir manger). Pour choisir : « [Option] ni shimasu ».'
    },
    culture: {
      title: 'L’izakaya et le rituel du Kanpai',
      text: 'L’izakaya est le bistrot convivial japonais où l’on partage de petits plats (yakitori, edamame). On attend toujours que tout le monde soit servi avant de lever son verre en disant « Kanpai ! ».'
    },
    lines: [
      {
        jp: '何を食べたいですか。',
        kana: 'なにをたべたいですか。',
        romaji: 'Nani o tabetai desu ka.',
        literal: 'Quoi [COD] voulez-manger est [?] ?',
        fr: 'Que voulez-vous manger ?',
        notes: ['En remplaçant « -masu » par « -tai desu », on exprime le désir (« je veux... »).']
      },
      {
        jp: '焼き鳥と枝豆が食べたいです。',
        kana: 'やきとりとえだまめがたべたいです。',
        romaji: 'Yakitori to edamame ga tabetai desu.',
        literal: 'Yakitori et edamame [sujet] veux-manger est.',
        fr: 'J’ai envie de manger des yakitori et des edamame.',
        notes: ['Avec la forme en « -tai », l’objet désiré prend souvent la particule « ga » plutôt que « o ».']
      },
      {
        jp: '飲み物はどうしますか。',
        kana: 'のみものはどうしますか。',
        romaji: 'Nomimono wa dō shimasu ka.',
        literal: 'Boisson [thème] comment faites-vous [?] ?',
        fr: 'Que prenez-vous comme boisson ?',
        notes: []
      },
      {
        jp: '私は生ビールにします。乾杯！',
        kana: 'わたしはなまビールにします。かんぱい！',
        romaji: 'Watashi wa nama-bīru ni shimasu. Kanpai!',
        literal: 'Moi [thème] bière-pression à je-fais. Santé !',
        fr: 'Je vais prendre une bière pression. Santé !',
        notes: ['« X ni shimasu » est l’expression idiomatique pour arrêter son choix (« je prends X »).']
      }
    ],
    exercises: {
      version: [
        { jp: '何を食べたいですか。', fr: 'Que voulez-vous manger ?' },
        { jp: '生ビールにします。', fr: 'Je vais prendre une bière pression.' }
      ],
      theme: [
        { prompt: 'Santé ! (Tchin !)', answer: '乾杯', hint: 'Kanpai' },
        { prompt: 'Je veux manger des yakitori.', answer: '焼き鳥が食べたいです', hint: 'Yakitori ga tabetai desu' }
      ]
    },
    vocab: [
      { jp: '飲み物', kana: 'のみもの', romaji: 'nomimono', fr: 'boisson' },
      { jp: '乾杯', kana: 'かんぱい', romaji: 'kanpai', fr: 'santé ! (toast)' }
    ]
  },
  {
    id: 10,
    type: 'dialogue',
    title: 'La météo et le week-end',
    subtitle: 'Le passé des adjectifs et des noms',
    guide: {
      goal: 'Raconter comment était le temps ou un voyage au passé.',
      formula: 'Nom/Adj-na + deshita  |  Adj-i (-i → -katta) + desu',
      breakdown: 'Deux familles d’adjectifs : les adjectifs en -i changent leur terminaison au passé (tanoshii → tanoshikatta desu), tandis que les noms et adjectifs en -na utilisent « deshita ».'
    },
    lines: [
      {
        jp: '昨日はいい天気でしたね。',
        kana: 'きのうはいいてんきでしたね。',
        romaji: 'Kinō wa ii tenki deshita ne.',
        literal: 'Hier [thème] bon temps était n’est-ce-pas.',
        fr: 'Il faisait beau hier, n’est-ce pas ?',
        notes: ['« Deshita » est le passé poli de « desu » (« était »).']
      },
      {
        jp: 'はい、でも今日はちょっと寒いです。',
        kana: 'はい、でもきょうはちょっとさむいです。',
        romaji: 'Hai, demo kyō wa chotto samui desu.',
        literal: 'Oui, mais aujourd’hui [thème] un-peu froid est.',
        fr: 'Oui, mais aujourd’hui il fait un peu froid.',
        notes: ['« Demo » en début de proposition signifie « mais, cependant ».']
      },
      {
        jp: '週末の旅行はどうでしたか。',
        kana: 'しゅうまつのりょこうはどうでしたか。',
        romaji: 'Shūmatsu no ryokō wa dō deshita ka.',
        literal: 'Week-end de voyage [thème] comment était [?] ?',
        fr: 'Comment était votre voyage ce week-end ?',
        notes: []
      },
      {
        jp: 'とても楽しかったです！京都は綺麗でした。',
        kana: 'とてもたのしかったです！きょうとはきれいでした。',
        romaji: 'Totemo tanoshikatta desu! Kyōto wa kirei deshita.',
        literal: 'Très amusant-était est ! Kyoto [thème] jolie était.',
        fr: 'C’était très amusant ! Kyoto était magnifique.',
        notes: [
          'Les adjectifs en -i forment leur passé en remplaçant -i par « -katta desu » (tanoshii -> tanoshikatta desu).',
          '« Kirei » est un adjectif en -na : son passé est donc « kirei deshita ».'
        ]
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
      { jp: '楽しい', kana: 'たのしい', romaji: 'tanoshii', fr: 'amusant, agréable' }
    ]
  },
  {
    id: 11,
    type: 'dialogue',
    title: 'Dans le Shinkansen',
    subtitle: 'Moyens de transport (« de ») et durée (« kara... made »)',
    guide: {
      goal: 'Indiquer un moyen de transport, un trajet et sa durée.',
      formula: '[Départ] kara [Arrivée] made + [Moyen] de + ikimasu',
      breakdown: '« Kara » (depuis) et « made » (jusqu’à) encadrent l’itinéraire ; « de » marque l’outil ou le transport utilisé.'
    },
    culture: {
      title: 'Le Shinkansen, pionnier de la grande vitesse (1964)',
      text: 'Inauguré pour les Jeux olympiques de Tokyo de 1964 entre Tokyo et Osaka, le Shinkansen est célèbre pour sa ponctualité à la seconde près et son confort silencieux.'
    },
    lines: [
      {
        jp: 'どうやって大阪まで行きますか。',
        kana: 'どうやっておおさかまでいきますか。',
        romaji: 'Dō yatte Ōsaka made ikimasu ka.',
        literal: 'Comment en-faisant Osaka jusqu’à allez-vous [?] ?',
        fr: 'Comment allez-vous jusqu’à Osaka ?',
        notes: ['« Dō yatte » signifie « comment / par quel moyen ».']
      },
      {
        jp: '新幹線で行きます。速くて快適です。',
        kana: 'しんかんせんでいきます。はやくてかいてきです。',
        romaji: 'Shinkansen de ikimasu. Hayakute kaiteki desu.',
        literal: 'Shinkansen par je-vais. Rapide-et confortable est.',
        fr: 'J’y vais en Shinkansen. C’est rapide et confortable.',
        notes: [
          'La particule « de » indique le moyen utilisé (train, bus, baguette, langue).',
          'Pour relier deux adjectifs en -i, on remplace -i par « -kute » (hayai -> hayakute).'
        ]
      },
      {
        jp: '東京から大阪までどのくらいかかりますか。',
        kana: 'とうきょうからおおさかまでどのくらいかかりますか。',
        romaji: 'Tōkyō kara Ōsaka made dono kurai kakarimasu ka.',
        literal: 'Tokyo depuis Osaka jusqu’à combien-de-temps cela-prend [?] ?',
        fr: 'Combien de temps faut-il de Tokyo à Osaka ?',
        notes: ['« Kara » indique le point de départ (« depuis / de ») ; « kakarimasu » exprime la durée ou le coût nécessaire.']
      },
      {
        jp: '約二時間半かかります。',
        kana: 'やくにじかんはんかかります。',
        romaji: 'Yaku ni-jikan han kakarimasu.',
        literal: 'Environ deux-heures-durée demie cela-prend.',
        fr: 'Cela prend environ deux heures et demie.',
        notes: ['Attention : « ni-ji » = 2 heures (heure précise), « ni-jikan » = 2 heures (durée).']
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
      { jp: '速い', kana: 'はやい', romaji: 'hayai', fr: 'rapide' }
    ]
  },
  {
    id: 12,
    type: 'dialogue',
    title: 'Proposer une sortie',
    subtitle: 'Inviter poliment (« -masen ka ») et proposer (« -mashō »)',
    guide: {
      goal: 'Lancer une invitation sans mettre l’autre dans l’embarras et fixer un rendez-vous.',
      formula: '[Action] + masen ka ?  →  [Action] + mashō !',
      breakdown: 'Utiliser la question négative (« ne feriez-vous pas... ? ») laisse poliment la porte ouverte à un refus. « -mashō » scelle l’accord (« faisons-le ! »).'
    },
    culture: {
      title: 'Hachikō, symbole de fidélité à Shibuya',
      text: 'Dans les années 1920, le chien akita Hachikō attendait chaque soir son maître à la gare de Shibuya, continuant pendant 9 ans après le décès de celui-ci. Sa statue est aujourd’hui le point de rendez-vous le plus célèbre de Tokyo.'
    },
    lines: [
      {
        jp: '土曜日、一緒に映画を見ませんか。',
        kana: 'どようび、いっしょにえいがをみませんか。',
        romaji: 'Doyōbi, issho ni eiga o mimasen ka.',
        literal: 'Samedi, ensemble film [COD] ne-regardez-vous-pas [?] ?',
        fr: 'Samedi, ça te dit d’aller voir un film ensemble ?',
        notes: ['La forme négative interrogative « -masen ka » est la façon la plus polie et naturelle d’inviter quelqu’un.']
      },
      {
        jp: 'いいですね！ぜひ行きましょう。',
        kana: 'いいですね！ぜひいきましょう。',
        romaji: 'Ii desu ne! Zehi ikimashō.',
        literal: 'Bien est n’est-ce-pas ! Avec-plaisir allons-y.',
        fr: 'Bonne idée ! Allons-y avec plaisir.',
        notes: ['La terminaison « -mashō » exprime la proposition ou l’entraînement (« allons-y ! », « faisons cela »).']
      },
      {
        jp: '何時にどこで会いましょうか。',
        kana: 'なんじにどこであいましょうか。',
        romaji: 'Nan-ji ni doko de aimashō ka.',
        literal: 'Quelle-heure à où en nous-rencontrons [?] ?',
        fr: 'À quelle heure et où se retrouve-t-on ?',
        notes: ['La particule « de » marque ici le lieu où se déroule une action (« se retrouver à... »).']
      },
      {
        jp: '三時に渋谷駅のハチ公前で会いましょう。',
        kana: 'さんじにしぶやえきのハチこうまえであいましょう。',
        romaji: 'San-ji ni Shibuya-eki no Hachikō-mae de aimashō.',
        literal: 'Trois-heures à Shibuya-gare de Hachiko-devant en retrouvons-nous.',
        fr: 'Retrouvons-nous à 15 h devant la statue de Hachikō à la gare de Shibuya.',
        notes: []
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
      { jp: '一緒', kana: 'いっしょ', romaji: 'issho', fr: 'ensemble' }
    ]
  },
  {
    id: 13,
    type: 'dialogue',
    title: 'Goûts et passions',
    subtitle: 'Exprimer ce qu’on aime (« ga suki desu »)',
    guide: {
      goal: 'Parler de ses préférences et de ses points forts avec nuance.',
      formula: '[Passion / Talent] + ga + [suki / tokui / jōzu] + desu',
      breakdown: 'En japonais, « aimer » (suki) et « être doué » (jōzu) sont des adjectifs : ce que vous aimez est grammaticalement le sujet marqué par « ga ».'
    },
    lines: [
      {
        jp: 'どんな音楽が好きですか。',
        kana: 'どんなおんがくがすきですか。',
        romaji: 'Donna ongaku ga suki desu ka.',
        literal: 'Quel-genre-de musique [sujet] appréciée est [?] ?',
        fr: 'Quel genre de musique aimez-vous ?',
        notes: ['« Suki » est un adjectif signifiant « apprécié / aimé ». L’objet aimé est donc suivi de la particule sujet « ga ».']
      },
      {
        jp: 'ジャズと日本のロックが大好きです。',
        kana: 'ジャズとにほんのロックがだいすきです。',
        romaji: 'Jazu to Nihon no rokku ga daisuki desu.',
        literal: 'Jazz et Japon de rock [sujet] très-aimé est.',
        fr: 'J’adore le jazz et le rock japonais.',
        notes: ['« Daisuki » renforce « suki » (« adorer / aimer beaucoup »).']
      },
      {
        jp: 'スポーツもしますか。',
        kana: 'スポーツもしますか。',
        romaji: 'Supōtsu mo shimasu ka.',
        literal: 'Sport aussi faites-vous [?] ?',
        fr: 'Faites-vous aussi du sport ?',
        notes: ['La particule « mo » remplace « wa » ou « o » pour signifier « aussi, également ».']
      },
      {
        jp: 'はい、テニスが得意です。でも水泳はあまり上手じゃありません。',
        kana: 'はい、テニスがとくいです。でもすいえいはあまりじょうずじゃありません。',
        romaji: 'Hai, tenisu ga tokui desu. Demo suiei wa amari jōzu ja arimasen.',
        literal: 'Oui, tennis [sujet] point-fort est. Mais natation [thème] pas-très doué n’est-pas.',
        fr: 'Oui, je suis fort au tennis. Mais je ne suis pas très doué en natation.',
        notes: ['« Amari + négation (-ja arimasen / -masen) » signifie « pas tellement / pas très ».']
      }
    ],
    exercises: {
      version: [
        { jp: 'どんな音楽が好きですか。', fr: 'Quel genre de musique aimez-vous ?' },
        { jp: 'あまり上手じゃありません。', fr: 'Je ne suis pas très doué.' }
      ],
      theme: [
        { prompt: 'J’adore le jazz.', answer: 'ジャズが大好きです', hint: 'Jazu ga daisuki desu' },
        { prompt: 'Faites-vous aussi du sport ?', answer: 'スポーツもしますか', hint: 'Supōtsu mo shimasu ka' }
      ]
    },
    vocab: [
      { jp: '音楽', kana: 'おんがく', romaji: 'ongaku', fr: 'musique' },
      { jp: '好き', kana: 'すき', romaji: 'suki', fr: 'aimé, apprécié' }
    ]
  },
  {
    id: 14,
    type: 'review',
    title: 'Révision & Synthèse 2',
    subtitle: 'Verbes en -masu, passé des adjectifs et nuances',
    guide: {
      goal: 'Maîtriser les conjugaisons polies de base et distinguer les particules de lieu « ni » et « de ».',
      formula: '[Temps] ni + [Lieu d’action] de + [Objet] o + [Radical verbe + terminaison]',
      breakdown: 'Un seul radical verbal (ex. iki-) suffit pour former le présent, le passé, la négation, l’envie et l’invitation.'
    },
    sections: [
      {
        heading: '1. Les formes verbales polies (-masu)',
        explanation:
          'À partir du radical du verbe en -masu, vous pouvez exprimer le présent/futur, la négation, le passé, l’envie et l’invitation.',
        examples: [
          { jp: '行きます / 行きません', romaji: 'ikimasu / ikimasen', fr: 'je vais / je ne vais pas' },
          { jp: '行きました / 行きたいです', romaji: 'ikimashita / ikitai desu', fr: 'je suis allé / je veux aller' },
          { jp: '行きませんか / 行きましょう', romaji: 'ikimasen ka / ikimashō', fr: 'et si on y allait ? / allons-y !' }
        ]
      },
      {
        heading: '2. Lieu d’action (de) vs Destination / Temps (ni)',
        explanation:
          'Ne confondez pas « ni » (point d’arrivée ou moment précis) et « de » (lieu où se déroule l’action ou moyen de transport).',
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
