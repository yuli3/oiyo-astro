import type { ElementKey, LocalizedFoundationCard } from './types';

export const ELEMENT_FOUNDATION_CARDS: Record<ElementKey, LocalizedFoundationCard> = {
  wood: {
    ko: {
      hook: '닫힌 문을 밀고 새 싹을 틔우는 성장의 힘이에요.',
      contexts: {
        work: '새 프로젝트를 열거나 막힌 판에 첫 방향을 그릴 때 힘이 살아나요.',
        relationship: '서로 가능성을 응원하고 함께 커 가는 관계에서 마음이 편안해져요.',
        rest: '창문을 열고 걷거나, 새로운 취미의 첫 페이지를 펼칠 때 에너지가 차올라요.',
      },
      balance: {
        signal: '시작한 일은 많은데 마무리되지 않은 목록이 자꾸 늘어나요.',
        shadow: '속도에만 집중하면 주변의 피로나 내 체력 신호를 놓치기 쉬워요.',
        reset: '지금 벌려 둔 일 중 이번 주에 꼭 끝낼 한 가지만 고른다면 무엇일까요?',
      },
      microActions: [
        '미뤄 둔 아이디어 하나를 10분짜리 초안으로만 써 보세요.',
        '오늘 바깥 공기 5분만 마시며 나무나 하늘을 잠깐 올려다보세요.',
        '새로 시작하고 싶은 일 하나와 잠시 내려놓을 일 하나를 같이 적어 보세요.',
        '가까운 사람에게 "요즘 해 보고 싶은 거 있어?"라고 먼저 물어보세요.',
        '책상 위 오래된 메모 하나를 정리해 빈 자리를 만들어 보세요.',
        '내 속도가 조금 빠른 것 같을 때 물 한 잔 마시고 한 박자 쉬어 가세요.',
      ],
      epistemic: {
        traditional: '동양 오행에서는 봄, 동쪽, 시작과 뻗어 나감을 목(木)의 기운으로 읽어 왔어요.',
        modern: '현대 관점에서는 개방성·주도성·성장 지향 행동 패턴을 돌아보는 비유로 활용할 수 있어요.',
      },
    },
    en: {
      hook: 'The growing force that pushes open new doors and sends out fresh shoots.',
      contexts: {
        work: 'You come alive when launching a new project or sketching the first direction.',
        relationship: 'You feel most at ease in bonds where both people cheer each other’s growth.',
        rest: 'A walk outdoors or opening page one of a new hobby quickly recharges you.',
      },
      balance: {
        signal: 'Your list of started projects keeps growing faster than finished ones.',
        shadow: 'Moving purely on momentum makes it easy to miss fatigue in yourself or others.',
        reset: 'Which single open loop deserves your full finish this week?',
      },
      microActions: [
        'Turn one parked idea into a rough 10-minute draft today.',
        'Step outside for five minutes and look up at trees or the sky.',
        'Write down one thing to start and one thing to pause.',
        'Ask someone close, "What are you excited to try lately?"',
        'Clear one old note from your desk to leave breathing room.',
        'Drink a glass of water and slow your pace by one beat.',
      ],
      epistemic: {
        traditional: 'In Five Elements tradition, Wood symbolizes spring, east, beginnings, and outward growth.',
        modern: 'In a modern lens, it works as a metaphor for openness, initiative, and growth habits.',
      },
    },
    ja: {
      hook: '閉じた扉を開いて新しい芽を伸ばす、成長の力です。',
      contexts: {
        work: '新しい企画を立ち上げたり、最初の方向性を描くときに力が出ます。',
        relationship: 'お互いの可能性を応援し合い、一緒に育てる関係で安心できます。',
        rest: '外を少し歩いたり、新しい趣味の最初の一歩を試すと元気になります。',
      },
      balance: {
        signal: '始めたことは多いのに、終わっていないリストが増えてきます。',
        shadow: '勢いだけで進むと、自分の疲れや周りのペースを見落としがちです。',
        reset: '広げていることのうち、今週きちんと仕上げるひとつは何ですか？',
      },
      microActions: [
        '温めていたアイデアを10分だけ下書きにしてみましょう。',
        '5分だけ外に出て、木や空をゆっくり眺めてみてください。',
        '新しく始めることをひとつ、休ませることをひとつ書いてみましょう。',
        '身近な人に「最近やってみたいことある？」と聞いてみてください。',
        '机の古いメモを一枚片づけて余白を作ってみましょう。',
        '少し急ぎすぎていると感じたら、水を一口飲んで深呼吸しましょう。',
      ],
      epistemic: {
        traditional: '五行では春・東・始まりと広がりを「木」の気として読み解いてきました。',
        modern: '現代的には、開放性や主体性、成長志向の習慣を振り返る比喩として使えます。',
      },
    },
    zh: {
      hook: '推开新门、抽芽向上的生长之力。',
      contexts: {
        work: '发起新项目、为混沌局面画出第一条方向线时最有动力。',
        relationship: '在彼此支持、共同成长的关系里最感到踏实。',
        rest: '出门散步，或翻开一个新爱好的第一页，很快就能恢复能量。',
      },
      balance: {
        signal: '开头的事项越来越多，收尾的清单却停在原地。',
        shadow: '只顾着往前冲时，容易忽略自己和身边人的疲惫信号。',
        reset: '在已经铺开的事里，本周最值得先完成哪一件？',
      },
      microActions: [
        '花10分钟把搁置的想法写成粗糙初稿。',
        '到户外待5分钟，抬头看看树木或天空。',
        '写下一件想开始的事，和一件暂时放下的事。',
        '问问身边的人：“你最近有什么想尝试的吗？”',
        '整理书桌上一张旧便签，留出一点呼吸空间。',
        '感觉节奏太快时，喝口水让自己慢一拍。',
      ],
      epistemic: {
        traditional: '在五行传统中，木象征春天、东方、开端与向外伸展。',
        modern: '在现代视角下，它适合作为开放性、主动性与成长习惯的比喻。',
      },
    },
    es: {
      hook: 'La fuerza que abre puertas nuevas y hace brotar proyectos frescos.',
      contexts: {
        work: 'Brillas cuando arrancas una idea desde cero o trazas el primer rumbo.',
        relationship: 'Te sientes en casa en vínculos donde todos se animan a crecer.',
        rest: 'Un paseo al aire libre o empezar un pasatiempo nuevo te recarga enseguida.',
      },
      balance: {
        signal: 'Se acumulan más proyectos abiertos que cosas terminadas.',
        shadow: 'Si solo miras el impulso, cuesta notar el cansancio propio o ajeno.',
        reset: '¿Qué única tarea abierta merece cerrarse esta semana?',
      },
      microActions: [
        'Convierte hoy una idea guardada en un borrador de 10 minutos.',
        'Sal cinco minutos y mira el cielo o los árboles.',
        'Anota una cosa que quieras empezar y otra que decidas pausar.',
        'Pregúntale a alguien cercano: "¿Qué te apetece probar últimamente?"',
        'Quita una nota vieja de tu mesa para ganar espacio.',
        'Bebe un vaso de agua y baja una marcha el ritmo.',
      ],
      epistemic: {
        traditional: 'En los Cinco Elementos, la Madera simboliza primavera, inicio y expansión.',
        modern: 'Desde una mirada actual, sirve como metáfora de apertura, iniciativa y crecimiento.',
      },
    },
    fr: {
      hook: 'La force qui pousse des portes neuves et fait éclore les départs.',
      contexts: {
        work: 'Vous prenez de l’élan quand il s’agit de lancer un projet ou fixer le cap.',
        relationship: 'Vous êtes à l’aise dans les liens où chacun encourage l’évolution de l’autre.',
        rest: 'Une marche dehors ou la première page d’un loisir neuf vous ressource vite.',
      },
      balance: {
        signal: 'Les projets commencés s’accumulent plus vite que ceux que vous bouclez.',
        shadow: 'Porté par l’élan, on oublie facilement la fatigue, chez soi comme chez les autres.',
        reset: 'Quel seul projet ouvert mérite vraiment d’être terminé cette semaine ?',
      },
      microActions: [
        'Transformez une idée en attente en brouillon de 10 minutes.',
        'Sortez cinq minutes lever les yeux vers les arbres ou le ciel.',
        'Notez une chose à lancer et une autre à mettre en pause.',
        'Demandez à un proche : « Qu’est-ce que tu as envie d’essayer en ce moment ? »',
        'Rangez une vieille note sur votre bureau pour créer de l’air.',
        'Buvez un verre d’eau et ralentissez d’un cran.',
      ],
      epistemic: {
        traditional: 'Dans les Cinq Éléments, le Bois évoque le printemps, l’élan et la croissance.',
        modern: 'Aujourd’hui, il sert de métaphore à l’ouverture, l’initiative et l’envie d’apprendre.',
      },
    },
  },
  fire: {
    ko: {
      hook: '숨겨 둔 마음을 환하게 드러내고 분위기를 데우는 빛의 힘이에요.',
      contexts: {
        work: '발표, 스토리텔링, 사람들을 모으는 일에서 존재감이 또렷하게 빛나요.',
        relationship: '솔직한 표현과 따뜻한 유머로 어색한 공기를 금세 풀어 내요.',
        rest: '좋아하는 음악을 틀거나 햇볕을 쬐며 짧게 몰입할 때 기운이 되살아나요.',
      },
      balance: {
        signal: '열정이 식을 때 피로가 한꺼번에 몰려오며 예민해져요.',
        shadow: '뜨거움이 앞서면 말의 온도가 높아져 의도보다 세게 들릴 수 있어요.',
        reset: '지금 이 에너지를 오래 타게 하려면 무엇을 잠깐 낮춰 두면 좋을까요?',
      },
      microActions: [
        '고마웠던 사람 한 명에게 구체적인 칭찬 한 문장을 보내 보세요.',
        '중요한 답장을 보내기 전에 10초만 숨을 고르고 말투를 다듬어 보세요.',
        '오늘 하루 중 가장 밝았던 순간 하나를 사진이나 한 줄로 남겨 보세요.',
        '15분만 화면을 끄고 눈을 감아 열기를 식혀 보세요.',
        '혼자 끙끙대던 생각을 목소리로 짧게 녹음해 들어 보세요.',
        '흥분이 올라올 때 어깨 힘을 빼고 천천히 세 번 내쉬어 보세요.',
      ],
      epistemic: {
        traditional: '동양 오행에서는 여름, 남쪽, 밝음과 확산의 기운을 화(火)로 읽어 왔어요.',
        modern: '현대 관점에서는 표현력·열정·정서적 에너지를 조절하는 비유로 활용할 수 있어요.',
      },
    },
    en: {
      hook: 'The bright, warm force that brings hidden ideas into light and lifts the room.',
      contexts: {
        work: 'You shine in storytelling, presenting, and rallying people around a shared spark.',
        relationship: 'Honest warmth and humor help you melt awkwardness quickly.',
        rest: 'Sunlight, favorite music, or a short burst of joyful play recharges you.',
      },
      balance: {
        signal: 'Exhaustion hits all at once right after an intense burst of energy.',
        shadow: 'In the heat of the moment, words can land sharper than you meant.',
        reset: 'What could you turn down slightly so this spark burns longer?',
      },
      microActions: [
        'Send one specific thank-you sentence to someone you appreciate.',
        'Pause 10 seconds to soften tone before hitting send on a heated reply.',
        'Capture one bright moment from today in a photo or single line.',
        'Step away from screens for 15 minutes to let your mind cool down.',
        'Record a quick voice note to hear your own thoughts aloud.',
        'Drop your shoulders and exhale slowly three times when excited.',
      ],
      epistemic: {
        traditional: 'In Five Elements tradition, Fire stands for summer, south, brightness, and outward radiance.',
        modern: 'Today it serves as a metaphor for expression, enthusiasm, and emotional pacing.',
      },
    },
    ja: {
      hook: '胸の奥の想いを明るく照らし、場の空気を温める光の力です。',
      contexts: {
        work: '発信やプレゼン、人の気持ちを集める場面で存在感が輝きます。',
        relationship: '素直な言葉と温かなユーモアで、ぎこちなさをすっとほぐします。',
        rest: '陽の光を浴びたり好きな音楽を流して、短く楽しむと元気が戻ります。',
      },
      balance: {
        signal: '勢いが切れた瞬間に、どっと疲れやイライラが押し寄せます。',
        shadow: '熱くなりすぎると、意図より言葉が強く届いてしまうことがあります。',
        reset: 'この熱を長く保つために、少し火力を落としたいところはどこですか？',
      },
      microActions: [
        '感謝している人に、具体的なひと言褒めを送ってみましょう。',
        '勢いのまま返信する前に10秒だけ整えてから送りましょう。',
        '今日いちばん明るかった瞬間を写真か一行で残してみてください。',
        '15分だけ画面を閉じて、目を休めてみましょう。',
        '頭の中の考えを短い音声メモにして聞き返してみてください。',
        '昂ぶりを感じたら肩の力を抜いて、3回ゆっくり息を吐きましょう。',
      ],
      epistemic: {
        traditional: '五行では夏・南・明るさと広がりの気を「火」として読んできました。',
        modern: '現代的には表現力や情熱、感情エネルギーの調整を映す比喩として使えます。',
      },
    },
    zh: {
      hook: '照亮心意、迅速点热气氛的光亮之力。',
      contexts: {
        work: '在表达、演讲与凝聚人心的场合里特别出彩。',
        relationship: '真诚的表达和幽默感，能很快化解尴尬的距离。',
        rest: '晒晒太阳、听首喜欢的歌，短时间放松就能找回状态。',
      },
      balance: {
        signal: '一阵高能冲刺后，疲惫和烦躁会突然一起涌上来。',
        shadow: '情绪偏热时，语气容易比本意更重一些。',
        reset: '为了让这份热情燃烧得更久，哪件事可以稍微调小一点火力？',
      },
      microActions: [
        '给一位你想感谢的人发一句具体的肯定。',
        '回复情绪较强的信息前先停10秒润色语气。',
        '用一张照片或一句话记下今天最亮的瞬间。',
        '离开屏幕15分钟，让眼睛和脑子降降温。',
        '把脑海里打转的想法录成一条短语音听一听。',
        '感到亢奋时放松肩膀，慢慢呼气三次。',
      ],
      epistemic: {
        traditional: '五行传统中，火象征夏天、南方、光明与向外散发。',
        modern: '在现代视角下，它适合用来观察表达欲、热情与情绪节奏。',
      },
    },
    es: {
      hook: 'La fuerza cálida y luminosa que enciende ideas y anima el ambiente.',
      contexts: {
        work: 'Destacas contando historias, presentando y uniendo personas alrededor de una idea.',
        relationship: 'Tu franqueza y humor disuelven rápido la incomodidad.',
        rest: 'Un poco de sol, buena música o un rato ligero te devuelve el ánimo.',
      },
      balance: {
        signal: 'Tras un pico intenso de energía, el cansancio cae de golpe.',
        shadow: 'Con el impulso caliente, las palabras pueden sonar más fuertes de lo pensado.',
        reset: '¿Qué puedes bajar un punto para que esta chispa dure más?',
      },
      microActions: [
        'Envía hoy una frase de agradecimiento concreto a alguien.',
        'Cuenta hasta 10 antes de responder un mensaje intenso.',
        'Guarda el mejor momento del día en una foto o una línea.',
        'Apaga pantallas 15 minutos para refrescar la mente.',
        'Graba una nota de voz breve para escuchar tus propias ideas.',
        'Suelta los hombros y exhala despacio tres veces.',
      ],
      epistemic: {
        traditional: 'En los Cinco Elementos, el Fuego representa verano, luz y expansión.',
        modern: 'Hoy funciona como metáfora de expresión, entusiasmo y ritmo emocional.',
      },
    },
    fr: {
      hook: 'La force vive et lumineuse qui révèle les idées et réchauffe l’atmosphère.',
      contexts: {
        work: 'Vous brillez quand il faut raconter, présenter et fédérer autour d’une envie.',
        relationship: 'Votre chaleur et votre humour détendent vite l’ambiance.',
        rest: 'Un rayon de soleil, votre musique préférée ou un jeu bref vous redonnent de l’élan.',
      },
      balance: {
        signal: 'Après un pic d’énergie intense, la fatigue tombe d’un seul coup.',
        shadow: 'Dans le feu de l’action, les mots peuvent dépasser votre intention.',
        reset: 'Que pourriez-vous baisser d’un cran pour faire durer cette énergie ?',
      },
      microActions: [
        'Envoyez un merci précis à une personne qui compte.',
        'Prenez 10 secondes pour adoucir un message avant de l’envoyer.',
        'Notez ou photographiez le moment le plus lumineux du jour.',
        'Coupez les écrans 15 minutes pour faire redescendre la pression.',
        'Enregistrez un court mémo vocal pour mettre vos pensées au clair.',
        'Relâchez les épaules et expirez lentement trois fois.',
      ],
      epistemic: {
        traditional: 'Dans les Cinq Éléments, le Feu évoque l’été, la clarté et le rayonnement.',
        modern: 'C’est aujourd’hui une métaphore de l’expression, de l’enthousiasme et du rythme émotionnel.',
      },
    },
  },
  earth: {
    ko: {
      hook: '흔들리는 것들을 묵묵히 받아 안아 자리를 잡게 하는 대지의 힘이에요.',
      contexts: {
        work: '기초를 다지고, 서로 다른 의견을 조율해 안정적인 운영을 만들 때 강해요.',
        relationship: '꾸준한 태도와 믿음직한 약속으로 주변에 안전한 울타리가 돼요.',
        rest: '익숙한 공간에서 따뜻한 음식을 먹으며 정돈된 하루를 보낼 때 회복돼요.',
      },
      balance: {
        signal: '남의 부탁까지 떠안다 보니 정작 내 일정과 마음이 묵직해져요.',
        shadow: '안정을 지키려다 필요한 변화마저 너무 늦게 받아들일 수 있어요.',
        reset: '지금 내가 지키려는 것이 진짜 중요한 기반인지, 아니면 익숙한 관성인지 살펴볼까요?',
      },
      microActions: [
        '오늘 내 일정을 방해하는 작은 짐 하나를 가볍게 내려놓아 보세요.',
        '따뜻한 차나 국물로 천천히 한 끼를 챙겨 드셔 보세요.',
        '늘 하던 방식에서 아주 작은 순서 하나만 바꿔 실험해 보세요.',
        '고마움을 표현하지 못한 가족이나 동료에게 짧은 안부를 전해 보세요.',
        '지갑이나 가방 속 불필요한 영수증 세 장만 정리해 보세요.',
        '어려운 부탁에는 "생각해 보고 답할게요"라고 한 번 여유를 두세요.',
      ],
      epistemic: {
        traditional: '동양 오행에서는 계절의 전환점, 중앙, 품음과 신뢰를 토(土)로 읽어 왔어요.',
        modern: '현대 관점에서는 안정 지향·성실성·중재 성향을 돌아보는 비유로 활용할 수 있어요.',
      },
    },
    en: {
      hook: 'The steady ground that holds things together and turns motion into lasting trust.',
      contexts: {
        work: 'You excel at building solid foundations and bridging competing viewpoints.',
        relationship: 'Consistency and kept promises make you a calm shelter for others.',
        rest: 'Familiar surroundings, a warm meal, and tidy routines ground you fast.',
      },
      balance: {
        signal: 'Saying yes to everyone leaves your own schedule feeling heavy.',
        shadow: 'Valuing stability can sometimes delay a change that is overdue.',
        reset: 'Is what you are protecting a true foundation, or simply a familiar habit?',
      },
      microActions: [
        'Set down one small obligation that isn’t truly yours today.',
        'Eat one slow, warm meal without multitasking.',
        'Swap just one small step in your usual routine to stay flexible.',
        'Send a quick check-in to someone whose steadiness you appreciate.',
        'Clear three old receipts or papers from your bag.',
        'Use "Let me check and get back to you" before saying yes automatically.',
      ],
      epistemic: {
        traditional: 'In Five Elements tradition, Earth represents the center, seasonal shifts, and reliability.',
        modern: 'Modern readers can view it as a lens on groundedness, stewardship, and mediation.',
      },
    },
    ja: {
      hook: '揺れるものを受け止め、確かな居場所を整える大地の力です。',
      contexts: {
        work: '土台を固めたり、異なる意見をつないで安定させる場面で頼りにされます。',
        relationship: '変わらない姿勢と約束を守る誠実さで、周囲に安心感を与えます。',
        rest: '落ち着いた空間で温かいごはんをゆっくり食べると心が整います。',
      },
      balance: {
        signal: '人の頼みごとを抱え込みすぎて、自分の予定が重くなってきます。',
        shadow: '安定を守るあまり、必要な変化まで後回しにしてしまうことがあります。',
        reset: '今守ろうとしているのは大切な土台ですか、それとも慣れた習慣ですか？',
      },
      microActions: [
        '今日、自分が背負わなくていい小さな荷物をひとつ手放しましょう。',
        '温かい飲み物や食事を、スマホを置いてゆっくり味わってみましょう。',
        'いつもの手順の順番をひとつだけ変えて試してみてください。',
        '信頼している家族や同僚に短いひと言を送ってみましょう。',
        '財布やバッグの不要なレシートを3枚だけ整理しましょう。',
        'すぐ引き受ける前に「少し確認してから返事します」と間を取りましょう。',
      ],
      epistemic: {
        traditional: '五行では季節の変わり目・中央・包容力と信頼を「土」として読んできました。',
        modern: '現代的には安定志向や誠実さ、調整役としての傾向を映す比喩として使えます。',
      },
    },
    zh: {
      hook: '稳稳承接一切、让事物扎下根来的大地之力。',
      contexts: {
        work: '擅长打牢基础、协调不同意见，让团队运转得更踏实。',
        relationship: '守信与稳定感，让你自然成为身边人安心的依靠。',
        rest: '待在熟悉的空间里吃一顿热乎饭，就能很快稳住心神。',
      },
      balance: {
        signal: '揽下太多别人的事情后，自己的节奏开始变得沉重。',
        shadow: '太想保住稳定时，容易推迟本来该发生的改变。',
        reset: '你现在想守住的，是真正重要的根基，还是单纯的习惯？',
      },
      microActions: [
        '今天轻轻放下一件其实不属于你的小负担。',
        '专心吃一顿温热的饭，不边吃边刷手机。',
        '把日常流程里的一个小顺序换一换，保持弹性。',
        '给一位你信任的人发句简单问候。',
        '清理包里或钱包里多余的三张小票。',
        '面对新请求时先说“我确认一下再回复你”。',
      ],
      epistemic: {
        traditional: '五行传统中，土代表中央、换季过渡、包容与信守。',
        modern: '在现代视角下，它适合作为踏实度、责任感与协调力的比喻。',
      },
    },
    es: {
      hook: 'La base firme que sostiene los cambios y convierte el esfuerzo en confianza.',
      contexts: {
        work: 'Sobresales levantando cimientos sólidos y acercando posturas distintas.',
        relationship: 'Tu constancia y palabra cumplida te vuelven un refugio seguro.',
        rest: 'Un lugar familiar, comida caliente y orden sencillo te devuelven calma.',
      },
      balance: {
        signal: 'Cargar con favores ajenos empieza a pesar en tu propia semana.',
        shadow: 'Proteger la estabilidad puede retrasar un cambio necesario.',
        reset: '¿Defiendes una base real o simplemente una costumbre cómoda?',
      },
      microActions: [
        'Suelta hoy una pequeña carga que no te corresponde.',
        'Disfruta una comida caliente sin pantallas cerca.',
        'Cambia un paso pequeño de tu rutina habitual.',
        'Escribe un saludo breve a alguien en quien confías.',
        'Saca tres recibos viejos del bolso o la cartera.',
        'Antes de decir sí, prueba con «lo reviso y te cuento».',
      ],
      epistemic: {
        traditional: 'En los Cinco Elementos, la Tierra simboliza el centro, la acogida y la confianza.',
        modern: 'Hoy sirve como metáfora de constancia, cuidado y mediación.',
      },
    },
    fr: {
      hook: 'La base stable qui accueille le mouvement et le transforme en confiance durable.',
      contexts: {
        work: 'Vous excellez pour bâtir des fondations solides et rapprocher les points de vue.',
        relationship: 'Votre régularité fait de vous un repère rassurant pour les autres.',
        rest: 'Un lieu familier, un repas chaud et un rythme simple vous ancrent rapidement.',
      },
      balance: {
        signal: 'À force d’accepter les demandes des autres, votre propre emploi du temps s’alourdit.',
        shadow: 'Vouloir préserver la stabilité peut retarder un changement utile.',
        reset: 'Protégez-vous un vrai socle ou seulement une vieille habitude ?',
      },
      microActions: [
        'Posez aujourd’hui une petite charge qui ne vous revient pas.',
        'Prenez un repas chaud au calme, loin des écrans.',
        'Modifiez un tout petit détail de votre routine.',
        'Envoyez un mot simple à une personne de confiance.',
        'Retirez trois vieux tickets de votre sac.',
        'Répondez « je vérifie et je te redis » avant de dire oui.',
      ],
      epistemic: {
        traditional: 'Dans les Cinq Éléments, la Terre incarne le centre, l’accueil et la fiabilité.',
        modern: 'C’est une métaphore moderne de constance, de soin et de médiation.',
      },
    },
  },
  metal: {
    ko: {
      hook: '군더더기를 덜어 내 핵심만 또렷하게 남기는 결단의 힘이에요.',
      contexts: {
        work: '우선순위를 가르거나 품질 기준을 다듬고, 깔끔하게 마감할 때 빛나요.',
        relationship: '명확한 약속과 정직한 피드백으로 신뢰를 쌓는 데 강점이 있어요.',
        rest: '정리된 공간에서 조용히 음악을 듣거나 산책을 하며 머리를 비울 때 편해져요.',
      },
      balance: {
        signal: '기준이 날카로워지며 작은 흠에도 마음이 쉽게 불편해져요.',
        shadow: '완벽을 바라다가 나 자신과 가까운 사람에게 너무 엄격해질 수 있어요.',
        reset: '80점이어도 충분히 괜찮은 부분은 어디일까요?',
      },
      microActions: [
        '오늘 할 일 목록에서 덜어 내도 되는 항목 하나에 줄을 그어 보세요.',
        '고치려는 말 앞에 공감 한 문장만 먼저 붙여 보세요.',
        '책상 한 모서리만 5분 동안 말끔하게 정리해 보세요.',
        '오래 고민한 사소한 선택 하나를 오늘 안에 확정해 보세요.',
        '스스로에게 "오늘 이만큼이면 충분해"라고 한 번 말해 주세요.',
        '알림 하나를 꺼서 집중의 경계를 지켜 보세요.',
      ],
      epistemic: {
        traditional: '동양 오행에서는 가을, 서쪽, 수렴과 결단의 기운을 금(金)으로 읽어 왔어요.',
        modern: '현대 관점에서는 분석력·품질 기준·경계 설정 습관을 비추는 은유로 활용할 수 있어요.',
      },
    },
    en: {
      hook: 'The refining force that trims away noise and leaves only what is essential.',
      contexts: {
        work: 'You shine when setting priorities, raising quality, and delivering crisp finishes.',
        relationship: 'Clear promises and honest feedback help you build deep respect.',
        rest: 'A tidy room, quiet music, or a brisk solo walk resets your mind.',
      },
      balance: {
        signal: 'Your standards sharpen until even tiny flaws feel distracting.',
        shadow: 'Chasing perfection can turn strict toward yourself and loved ones.',
        reset: 'Where would 80% actually be more than good enough today?',
      },
      microActions: [
        'Cross one unnecessary item off today’s to-do list.',
        'Add one sentence of empathy before offering a correction.',
        'Tidy just one corner of your desk for five minutes.',
        'Close one small decision you’ve been deferring today.',
        'Tell yourself once, "This is enough for today."',
        'Mute one non-essential notification to protect focus.',
      ],
      epistemic: {
        traditional: 'In Five Elements tradition, Metal symbolizes autumn, clarity, discernment, and resolve.',
        modern: 'Today it serves as a lens on rigor, editing skill, and healthy boundaries.',
      },
    },
    ja: {
      hook: '余分なものをそぎ落とし、本質だけをはっきり残す決断の力です。',
      contexts: {
        work: '優先順位の整理や品質の見直し、気持ちよい締めくくりが得意です。',
        relationship: '明確な約束と誠実なフィードバックで信頼を築きます。',
        rest: '片づいた部屋で静かに音楽を聴いたり、ひとり散歩すると頭がすっきりします。',
      },
      balance: {
        signal: '基準が鋭くなり、小さなミスでも気になりやすくなります。',
        shadow: '完璧を求めるほど、自分にも身近な人にも厳しくなりがちです。',
        reset: '今日、80点でも十分にいいと思えるところはどこですか？',
      },
      microActions: [
        '今日のタスクから削っても大丈夫な項目をひとつ消してみましょう。',
        '指摘を伝える前に、共感のひと言を添えてみてください。',
        '机の一角だけを5分だけすっきり整えてみましょう。',
        '迷っていた小さな選択を今日中にひとつ決めてしまいましょう。',
        '自分に「今日はこれで十分」と声をかけてみてください。',
        '通知をひとつオフにして、集中の境界線を守りましょう。',
      ],
      epistemic: {
        traditional: '五行では秋・西・収束と決断の気を「金」として読んできました。',
        modern: '現代的には分析力や品質基準、境界線の引き方を映す比喩として使えます。',
      },
    },
    zh: {
      hook: '删繁就简、只留下核心本质的决断之力。',
      contexts: {
        work: '擅长梳理优先级、把控质量标准并利落地完成收尾。',
        relationship: '清晰的约定和坦诚的反馈，让你容易赢得长久信任。',
        rest: '在整洁的空间里听安静的音乐或散步，脑海很快就能清澈下来。',
      },
      balance: {
        signal: '标准越拉越紧，一点小瑕疵都让人不太舒服。',
        shadow: '追求完美时，容易对自己和亲近的人都太严格。',
        reset: '今天有哪些事，其实做到80分就已经很不错了？',
      },
      microActions: [
        '从今天的清单里划掉一项其实可以不做的事。',
        '提出建议前，先补上一句表示理解的话。',
        '花5分钟只整理书桌的一个小角落。',
        '今天把一个拖了很久的小决定定下来。',
        '对自己说一次：“今天做到这里已经很好了。”',
        '关掉一个不必要的通知，守住专注边界。',
      ],
      epistemic: {
        traditional: '五行传统中，金象征秋天、西方、收敛与果断。',
        modern: '在现代视角下，它适合用来观察分析力、标准感与边界意识。',
      },
    },
    es: {
      hook: 'La fuerza que quita el ruido y deja solo lo esencial.',
      contexts: {
        work: 'Brillas priorizando, cuidando la calidad y cerrando con precisión.',
        relationship: 'Las promesas claras y la honestidad te ayudan a ganar respeto.',
        rest: 'Un espacio despejado, música tranquila o un paseo solo aclaran tu mente.',
      },
      balance: {
        signal: 'Tu estándar se afila hasta que los detalles mínimos molestan.',
        shadow: 'Buscar la perfección puede volverte duro contigo y con otros.',
        reset: '¿En qué parte un 80% sería hoy más que suficiente?',
      },
      microActions: [
        'Tacha hoy una tarea que realmente no haga falta.',
        'Antes de corregir algo, añade una frase de empatía.',
        'Ordena solo una esquina de tu escritorio en cinco minutos.',
        'Cierra hoy una decisión pequeña que llevabas posponiendo.',
        'Dite una vez: «Por hoy es suficiente».',
        'Silencia una notificación para proteger tu foco.',
      ],
      epistemic: {
        traditional: 'En los Cinco Elementos, el Metal evoca otoño, claridad y determinación.',
        modern: 'Hoy sirve como metáfora de criterio, síntesis y límites saludables.',
      },
    },
    fr: {
      hook: 'La force qui retire le superflu pour ne garder que l’essentiel.',
      contexts: {
        work: 'Vous excellez pour trier les priorités, élever la qualité et finir proprement.',
        relationship: 'Vos engagements clairs et votre franchise bâtissent la confiance.',
        rest: 'Un espace rangé, une musique calme ou une marche seul vous éclaircissent l’esprit.',
      },
      balance: {
        signal: 'Votre exigence devient tranchante au point que le moindre défaut gêne.',
        shadow: 'Chercher la perfection rend parfois trop sévère envers soi ou les proches.',
        reset: 'Où 80 % seraient-ils déjà largement suffisants aujourd’hui ?',
      },
      microActions: [
        'Rayez une tâche inutile de votre liste du jour.',
        'Ajoutez une phrase d’empathie avant une remarque critique.',
        'Rangez juste un coin de bureau en cinq minutes.',
        'Tranchez aujourd’hui une petite décision en suspens.',
        'Dites-vous une fois : « C’est suffisant pour aujourd’hui. »',
        'Coupez une notification superflue pour protéger votre attention.',
      ],
      epistemic: {
        traditional: 'Dans les Cinq Éléments, le Métal évoque l’automne, la clarté et la décision.',
        modern: 'C’est une métaphore moderne de rigueur, de tri et de limites saines.',
      },
    },
  },
  water: {
    ko: {
      hook: '막힌 곳을 우회해 깊이 스며들고 지혜를 품는 흐름의 힘이에요.',
      contexts: {
        work: '복잡한 맥락을 읽고, 조사·기획·전략처럼 긴 호흡이 필요한 일에서 강해요.',
        relationship: '상대의 말 사이 빈칸까지 잘 듣고 부드럽게 공감해 줘요.',
        rest: '물소리·조용한 독서·아무 약속 없는 저녁처럼 혼자 스며드는 시간에 충전돼요.',
      },
      balance: {
        signal: '생각이 깊어질수록 망설임이 길어져 첫발을 떼기 어려워져요.',
        shadow: '속마음을 잘 안 꺼내면 가까운 사람도 지금 상태를 놓치기 쉬워요.',
        reset: '완벽한 확신이 없어도 오늘 실험해 볼 작은 한 걸음은 무엇일까요?',
      },
      microActions: [
        '머릿속 걱정 하나를 종이에 3줄로만 적어 바깥으로 꺼내 보세요.',
        '잠들기 10분 전에는 조용히 물을 한 모금 마시며 하루를 닫아 보세요.',
        '아직 답이 안 난 질문 하나를 "일주일 뒤에 다시 보기"로 표시해 두세요.',
        '가까운 사람에게 "요즘 조금 지쳤어"처럼 짧은 기분을 나눠 보세요.',
        '목욕이나 샤워할 때 어깨부터 발끝까지 천천히 긴장을 풀어 보세요.',
        '5분 동안 아무 목표 없이 좋아하는 음악이나 빗소리를 들어 보세요.',
      ],
      epistemic: {
        traditional: '동양 오행에서는 겨울, 북쪽, 저장과 깊은 지혜를 수(水)로 읽어 왔어요.',
        modern: '현대 관점에서는 성찰력·적응성·감정 회복 리듬을 비추는 은유로 활용할 수 있어요.',
      },
    },
    en: {
      hook: 'The flowing force that bends around obstacles, stores depth, and restores calm.',
      contexts: {
        work: 'You excel at reading nuance and handling deep work like research or strategy.',
        relationship: 'You hear what sits between the lines and respond with gentle empathy.',
        rest: 'Quiet reading, water sounds, or an unscheduled evening restores you deeply.',
      },
      balance: {
        signal: 'Deep reflection starts looping into hesitation before action.',
        shadow: 'Keeping feelings tucked away makes it hard for loved ones to know how you are.',
        reset: 'What small step could you try today without needing full certainty?',
      },
      microActions: [
        'Write down one looping worry in three short lines on paper.',
        'Drink a quiet sip of water 10 minutes before sleep.',
        'Park one unanswered question with a note to revisit next week.',
        'Share a simple mood check-in with someone you trust.',
        'Take a warm shower and relax your jaw and shoulders slowly.',
        'Spend five minutes listening to calm music or rain with no goal.',
      ],
      epistemic: {
        traditional: 'In Five Elements tradition, Water symbolizes winter, stillness, storage, and deep wisdom.',
        modern: 'Today it serves as a metaphor for reflection, adaptability, and recovery.',
      },
    },
    ja: {
      hook: '障害をやわらかくかわし、深い知恵を蓄えて流れる水の力です。',
      contexts: {
        work: '複雑な文脈を読み、調査や企画・戦略などじっくり進める仕事で力を発揮します。',
        relationship: '言葉の行間まで丁寧に聴き、穏やかに寄り添うことができます。',
        rest: '静かな読書や水辺の音、予定のない夜などひとりの時間で深く回復します。',
      },
      balance: {
        signal: '考えが深まりすぎて、最初の行動がなかなか踏み出せなくなります。',
        shadow: '本音をしまい込みすぎると、身近な人も様子に気づきにくくなります。',
        reset: '完璧な確信がなくても、今日試せる小さな一歩は何ですか？',
      },
      microActions: [
        '気になっていることを紙に3行だけ書いて外に出してみましょう。',
        '寝る10分前に水をひと口飲んで一日を区切りましょう。',
        '答えが出ない問いに「来週もう一度見る」とメモしておきましょう。',
        '信頼できる人に「少し疲れてる」など短い気分を伝えてみてください。',
        'お風呂やシャワーで肩の力をゆっくり抜いてみましょう。',
        '5分だけ目的を決めず、静かな音楽や雨音を聴いてみてください。',
      ],
      epistemic: {
        traditional: '五行では冬・北・蓄積と深い知恵の気を「水」として読んできました。',
        modern: '現代的には内省力や適応力、回復のリズムを映す比喩として使えます。',
      },
    },
    zh: {
      hook: '绕开阻碍、深沉积蓄智慧的流动之力。',
      contexts: {
        work: '擅长读懂复杂语境，在研究、策划、战略等长线工作里很出色。',
        relationship: '能听出话语间的留白，温柔地给予理解与回应。',
        rest: '安静阅读、听水声或一个没有安排的夜晚，最能让你深度充电。',
      },
      balance: {
        signal: '想得越深，越容易在起步前反复犹豫。',
        shadow: '把想法藏得太深时，身边的人很难察觉你此刻的状态。',
        reset: '就算没有十足把握，今天也能试哪一小步？',
      },
      microActions: [
        '把脑海里绕圈的担心用三句话写在纸上。',
        '睡前10分钟喝一口温水，给今天画上句号。',
        '给暂时无解的问题贴个“下周再看”的小标记。',
        '向信任的人分享一句简单感受，比如“最近有点累”。',
        '洗澡时有意识地放松下巴和肩膀。',
        '花5分钟不带目的听听轻音乐或雨声。',
      ],
      epistemic: {
        traditional: '五行传统中，水象征冬天、北方、蓄藏与深层智慧。',
        modern: '在现代视角下，它适合作为反思力、适应力与恢复节奏的比喻。',
      },
    },
    es: {
      hook: 'La fuerza que rodea obstáculos, guarda profundidad y devuelve calma.',
      contexts: {
        work: 'Destacas leyendo matices y en tareas profundas como análisis o estrategia.',
        relationship: 'Escuchas lo que hay entre líneas y acompañas con suavidad.',
        rest: 'Leer en calma, escuchar lluvia o tener una tarde libre te recarga hondo.',
      },
      balance: {
        signal: 'Darle demasiadas vueltas convierte la reflexión en duda.',
        shadow: 'Guardar todo dentro dificulta que los tuyos sepan cómo estás.',
        reset: '¿Qué paso pequeño puedes probar hoy sin tener todas las certezas?',
      },
      microActions: [
        'Escribe en tres líneas una preocupación que te ronde.',
        'Toma un sorbo de agua tranquila 10 minutos antes de dormir.',
        'Anota «revisar la próxima semana» en una duda sin respuesta.',
        'Cuenta cómo te sientes hoy en una frase corta a alguien cercano.',
        'En la ducha, suelta despacio hombros y mandíbula.',
        'Escucha música suave o lluvia cinco minutos sin buscar nada.',
      ],
      epistemic: {
        traditional: 'En los Cinco Elementos, el Agua representa invierno, quietud y sabiduría.',
        modern: 'Hoy funciona como metáfora de reflexión, adaptación y recuperación.',
      },
    },
    fr: {
      hook: 'La force fluide qui contourne les obstacles, garde la profondeur et apaise.',
      contexts: {
        work: 'Vous excellez pour lire les nuances et mener des projets de fond ou d’analyse.',
        relationship: 'Vous entendez ce qui se cache entre les mots avec beaucoup de douceur.',
        rest: 'Lire au calme, écouter la pluie ou une soirée libre vous ressource en profondeur.',
      },
      balance: {
        signal: 'À force de réfléchir, l’hésitation retarde le premier pas.',
        shadow: 'Garder ses ressentis enfouis empêche parfois vos proches de vous comprendre.',
        reset: 'Quel petit pas pouvez-vous tenter aujourd’hui sans certitude totale ?',
      },
      microActions: [
        'Écrivez en trois lignes une inquiétude qui tourne en boucle.',
        'Buvez une gorgée d’eau au calme 10 minutes avant de dormir.',
        'Notez « à revoir la semaine prochaine » sur une question ouverte.',
        'Partagez votre humeur du jour en une phrase simple avec un proche.',
        'Sous la douche, détendez doucement la mâchoire et les épaules.',
        'Écoutez une musique douce ou la pluie cinq minutes sans objectif.',
      ],
      epistemic: {
        traditional: 'Dans les Cinq Éléments, l’Eau évoque l’hiver, la réserve et la sagesse.',
        modern: 'C’est une métaphore moderne de recul, d’adaptation et de récupération.',
      },
    },
  },
};
