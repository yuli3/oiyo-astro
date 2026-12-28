import type { LocalizedFoundationCard, ZodiacKey } from './types';

export const ZODIAC_FOUNDATION_CARDS: Record<ZodiacKey, LocalizedFoundationCard> = {
  aries: {
    ko: {
      hook: '망설임보다 첫걸음이 먼저 나가는 불꽃 같은 추진력의 기질이에요.',
      contexts: {
        work: '새 판을 열거나 빠른 의사결정이 필요한 순간에 존재감이 뚜렷해요.',
        relationship: '좋고 싫음이 분명하고, 좋아하는 마음도 숨기지 않고 표현해요.',
        rest: '몸을 시원하게 움직이고 짧은 승부나 새로운 도전을 할 때 개운해져요.',
      },
      balance: {
        signal: '시작은 빠른데 중간 과정이 지루하게 느껴져 마음이 급해져요.',
        shadow: '직진이 앞서면 주변의 준비 속도를 놓치기 쉬워요.',
        reset: '오늘 끝까지 매듭짓기 위해 속도만 한 칸 낮춘다면 어디일까요?',
      },
      microActions: [
        '미뤄 둔 첫 단계를 10분 타이머로 바로 열어 보세요.',
        '중요한 답장 전에는 10초만 숨을 고르고 말의 온도를 확인해 보세요.',
        '가볍게 땀이 나는 산책이나 스트레칭으로 열기를 털어 내 보세요.',
        '오늘 회의에서 상대의 말 끝까지 듣고 난 뒤 내 의견을 꺼내 보세요.',
        '벌려 둔 일 중 딱 하나만 "완료" 표시까지 데려가 보세요.',
        '내 페이스가 빠를 때 "지금 같이 가기 괜찮을까?" 한 번 떠올려 보세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 양자리를 불의 원소이자 시작을 여는 활동궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 주도성·즉흥성과 지구력 사이의 균형을 돌아보는 비유로 볼 수 있어요.',
      },
    },
    en: {
      hook: 'A spark-first temperament where the first step comes before hesitation.',
      contexts: {
        work: 'You shine when kicking off fresh initiatives or making quick calls.',
        relationship: 'You are clear about how you feel and generous with direct warmth.',
        rest: 'Active movement, short challenges, or fresh scenery clear your head fast.',
      },
      balance: {
        signal: 'Strong starts lose steam once the middle stretch feels repetitive.',
        shadow: 'Charging straight ahead makes it easy to outrun teammates’ pacing.',
        reset: 'Where would dialing down one gear help you finish strong today?',
      },
      microActions: [
        'Open one stalled first step with a 10-minute timer.',
        'Count 10 seconds before replying to check your tone.',
        'Shake off restlessness with a brisk walk or quick stretch.',
        'Let someone finish their full thought before jumping in.',
        'Carry just one open task all the way to done.',
        'Ask yourself once today, "Is my pace comfortable for others too?"',
      ],
      epistemic: {
        traditional: 'In Western astrology, Aries is a cardinal Fire sign symbolizing bold starts.',
        modern: 'Today it works as a metaphor for initiative balanced with pacing.',
      },
    },
    ja: {
      hook: '迷うより先に一歩が踏み出す、火花のような推進力の気質です。',
      contexts: {
        work: '新しい企画を立ち上げたり、素早い決断が求められるときに輝きます。',
        relationship: '好き嫌いがはっきりしていて、温かい気持ちも素直に表現します。',
        rest: 'しっかり体を動かしたり、ちょっとした新しい挑戦をするとすっきりします。',
      },
      balance: {
        signal: '出だしは早いのに、途中の地道な工程が退屈に感じやすくなります。',
        shadow: 'まっすぐ進むほど、周りの準備スピードを見落としがちです。',
        reset: '今日きれいに仕上げるために、一段だけ速度を落とす場所はどこですか？',
      },
      microActions: [
        '止まっていた最初の一歩を10分タイマーで開いてみましょう。',
        '大事な返信の前に10秒だけ呼吸して口調を整えてみてください。',
        '軽く汗ばむ散歩やストレッチで熱をすっきり逃がしましょう。',
        '相手の話を最後まで聞いてから自分の意見を伝えてみてください。',
        '広げた仕事のうち、ひとつだけ「完了」まで運びましょう。',
        '「今のペース、周りも大丈夫かな？」と一度だけ振り返ってみましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では牡羊座を火のエレメント、始まりを開く活動宮として読んできました。',
        modern: '現代的には主体性や行動力と持続ペースのバランスを映す比喩として使えます。',
      },
    },
    zh: {
      hook: '还没犹豫太多，第一步就已经迈出去的火花型行动力。',
      contexts: {
        work: '在开启新局面、需要果断拍板的瞬间特别有存在感。',
        relationship: '好恶分明，喜欢和在意也会坦率表达出来。',
        rest: '痛快运动一下或尝试点小挑战，精神很快就会清爽。',
      },
      balance: {
        signal: '开头很快，但到了中段重复环节容易觉得乏味急躁。',
        shadow: '一路直冲时，容易忽略身边人的准备节奏。',
        reset: '为了把今天的事稳稳收尾，哪一步值得稍微降一档速度？',
      },
      microActions: [
        '打开10分钟计时器，先把搁置的第一步动起来。',
        '重要回复前先停10秒，检查一下语气温度。',
        '通过快走或拉伸释放多余的冲劲和紧绷。',
        '听完对方完整的一句话，再说出自己的想法。',
        '挑一件进行中的事，一路做到真正“完成”。',
        '问自己一句：“我现在的节奏，大家跟得舒服吗？”',
      ],
      epistemic: {
        traditional: '西洋占星中，白羊座属火象开创星座，象征果敢的起点。',
        modern: '现代视角下，它适合用来观察主动性、冲劲与节奏控制。',
      },
    },
    es: {
      hook: 'Un temperamento chispa donde el primer paso llega antes que la duda.',
      contexts: {
        work: 'Brillas abriendo caminos nuevos o tomando decisiones ágiles.',
        relationship: 'Expresas con claridad y calor lo que sientes.',
        rest: 'Mover el cuerpo o cambiar de reto te despeja enseguida.',
      },
      balance: {
        signal: 'Arrancas fuerte, pero el tramo medio repetitivo impacienta.',
        shadow: 'Ir directo puede dejarte por delante del ritmo de los demás.',
        reset: '¿Dónde bajarías una marcha hoy para terminar bien?',
      },
      microActions: [
        'Abre un paso pendiente con un reloj de 10 minutos.',
        'Respira 10 segundos antes de responder un mensaje importante.',
        'Suelta inquietud con un paseo rápido o estiramientos.',
        'Deja terminar a la otra persona antes de opinar.',
        'Lleva una sola tarea abierta hasta el final.',
        'Pregúntate si tu ritmo también le sienta bien al grupo.',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Aries es un signo de Fuego cardinal ligado al inicio.',
        modern: 'Hoy sirve como metáfora de iniciativa equilibrada con ritmo.',
      },
    },
    fr: {
      hook: 'Un tempérament étincelle où le premier pas devance l’hésitation.',
      contexts: {
        work: 'Vous excellez pour lancer du neuf ou trancher rapidement.',
        relationship: 'Vous exprimez vos envies avec franchise et chaleur.',
        rest: 'Bouger franchement ou relever un petit défi vous éclaircit vite.',
      },
      balance: {
        signal: 'Les départs sont vifs, mais le milieu répétitif impatientent.',
        shadow: 'Foncer droit devant fait parfois oublier le rythme des autres.',
        reset: 'Où ralentiriez-vous d’un cran pour mieux finir aujourd’hui ?',
      },
      microActions: [
        'Lancez un premier pas bloqué avec un minuteur de 10 minutes.',
        'Respirez 10 secondes avant une réponse importante.',
        'Relâchez la tension avec une marche vive ou des étirements.',
        'Laissez l’autre finir sa phrase avant d’intervenir.',
        'Menez une seule tâche ouverte jusqu’au bout.',
        'Demandez-vous si votre allure convient aussi aux autres.',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, le Bélier est un signe de Feu cardinal.',
        modern: 'C’est une métaphore moderne d’initiative équilibrée par la constance.',
      },
    },
  },
  taurus: {
    ko: {
      hook: '천천히 뿌리를 내려 단단하고 편안한 결과를 만드는 기질이에요.',
      contexts: {
        work: '꾸준함이 필요한 실무, 품질 관리, 장기 프로젝트에서 믿음이 쌓여요.',
        relationship: '말보다 변함없는 태도와 든든한 챙김으로 마음을 전해요.',
        rest: '좋은 음식, 부드러운 촉감, 조용하고 편안한 공간이 최고의 충전이에요.',
      },
      balance: {
        signal: '익숙한 방식을 지키려다 작은 변화에도 마음이 굳어져요.',
        shadow: '참고 견디다 한꺼번에 서운함이 터질 수 있어요.',
        reset: '오늘 익숙함을 깨지 않는 선에서 시험해 볼 작은 변화는 무엇일까요?',
      },
      microActions: [
        '오늘 한 끼는 화면을 끄고 맛과 향에 집중해 드셔 보세요.',
        '늘 하던 루틴에서 순서 하나만 살짝 바꿔 보세요.',
        '쌓인 서운함이 있다면 작을 때 한 문장으로 먼저 전해 보세요.',
        '몸이 편한 의자나 조명 하나를 가볍게 정돈해 보세요.',
        '급하지 않은 소비 결정은 하루만 미뤄 보세요.',
        '좋아하는 향기나 음악으로 5분간 감각을 쉬게 해 주세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 황소자리를 흙의 원소이자 안정을 지키는 고정궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 꾸준함·감각적 안정과 변화 수용력의 균형을 보는 비유예요.',
      },
    },
    en: {
      hook: 'A grounded pace that puts down deep roots and builds lasting comfort.',
      contexts: {
        work: 'You earn trust through reliability, craft, and patient follow-through.',
        relationship: 'Steady presence and practical care say more than loud promises.',
        rest: 'Good food, soft textures, and a calm familiar space recharge you deeply.',
      },
      balance: {
        signal: 'Clinging to the familiar makes even tiny shifts feel irritating.',
        shadow: 'Holding patience too long can turn quiet frustration sudden.',
        reset: 'What tiny change feels safe enough to experiment with today?',
      },
      microActions: [
        'Eat one meal screen-free, noticing flavor and texture.',
        'Swap just one small order in your usual routine.',
        'Name a small annoyance gently before it piles up.',
        'Adjust one comfort detail—light, chair, or water—near your desk.',
        'Pause one non-urgent purchase for 24 hours.',
        'Rest your senses for five minutes with calm music or scent.',
      ],
      epistemic: {
        traditional: 'In Western astrology, Taurus is a fixed Earth sign representing steadiness.',
        modern: 'Today it highlights dependability balanced with flexibility.',
      },
    },
    ja: {
      hook: 'じっくり根を下ろして、確かで心地よい形を育てる気質です。',
      contexts: {
        work: '継続が効く実務や品質管理、長期の仕事で厚い信頼を得ます。',
        relationship: '言葉よりも変わらない態度と現実的な気づかいで愛を伝えます。',
        rest: '美味しいごはんや心地よい空間で五感を満たすと深く回復します。',
      },
      balance: {
        signal: '慣れたやり方を守るあまり、小さな変化にも抵抗が出やすくなります。',
        shadow: '我慢を重ねすぎると、あとから一気に疲れがあふれます。',
        reset: '安心感を保ったまま、今日試せる小さな変化は何ですか？',
      },
      microActions: [
        '今日の一食は画面を閉じて味わいに集中してみましょう。',
        'いつもの順番をひとつだけ軽く入れ替えてみてください。',
        '小さなモヤモヤは溜まる前にひと言で伝えてみましょう。',
        '机周りの照明や座り心地をひとつだけ整えてみてください。',
        '急がない買い物は一日だけ置いてから決めてみましょう。',
        '好きな香りや音楽で5分間、五感を休ませてあげましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では牡牛座を地のエレメント、安定を守る不動宮として読んできました。',
        modern: '現代的には粘り強さや安心感と変化への柔らかさを映す比喩として使えます。',
      },
    },
    zh: {
      hook: '慢慢扎根、把事情做得踏实又舒服的稳健气质。',
      contexts: {
        work: '在需要耐心的实务、品质把控和长线项目里很让人放心。',
        relationship: '比起漂亮话，更用一如既往的行动表达关心。',
        rest: '一顿好吃的饭、舒适的触感和安静空间是最好的充电方式。',
      },
      balance: {
        signal: '太守着熟悉做法时，连一点小调整都让人不太自在。',
        shadow: '一直忍耐消化，容易在某个瞬间突然觉得委屈疲惫。',
        reset: '在不打破安全感的前提下，今天能先试哪一个小改变？',
      },
      microActions: [
        '今天专心吃一顿饭，不看屏幕只感受味道。',
        '把日常小流程的顺序轻轻换一个。',
        '有小不适时趁早用温和的话说出来。',
        '调好书桌旁的一处舒适细节，比如灯光或靠垫。',
        '不急的消费先放一天再决定。',
        '用喜欢的香氛或音乐让感官休息5分钟。',
      ],
      epistemic: {
        traditional: '西洋占星中，金牛座属土象固定星座，象征稳固与积累。',
        modern: '现代视角下，它适合用来观察持续力、感官安顿与变化弹性。',
      },
    },
    es: {
      hook: 'Un paso firme que echa raíces y construye resultados duraderos.',
      contexts: {
        work: 'Ganas confianza con constancia, oficio y seguimiento paciente.',
        relationship: 'Tu presencia estable habla más alto que grandes discursos.',
        rest: 'Buena comida, calma y un espacio cómodo te reparan hondo.',
      },
      balance: {
        signal: 'Aferrarte a lo conocido hace incómodo hasta el cambio más pequeño.',
        shadow: 'Aguantar en silencio demasiado tiempo termina pesando de golpe.',
        reset: '¿Qué pequeño cambio seguro puedes probar hoy?',
      },
      microActions: [
        'Come una vez hoy sin pantallas, disfrutando cada bocado.',
        'Cambia un solo paso de tu rutina habitual.',
        'Expresa una molestia pequeña antes de que crezca.',
        'Mejora un detalle cómodo en tu mesa de trabajo.',
        'Aplaza un día una compra no urgente.',
        'Descansa cinco minutos con un aroma o música tranquila.',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Tauro es un signo de Tierra fijo ligado a la estabilidad.',
        modern: 'Hoy refleja constancia equilibrada con flexibilidad.',
      },
    },
    fr: {
      hook: 'Un rythme posé qui prend racine et bâtit un confort durable.',
      contexts: {
        work: 'Vous inspirez confiance par votre constance et votre sérieux.',
        relationship: 'Votre présence stable et vos gestes concrets rassurent vraiment.',
        rest: 'Un bon repas, des matières douces et un lieu familier vous apaisent.',
      },
      balance: {
        signal: 'Garder ses repères rend parfois même un petit changement pénible.',
        shadow: 'Trop patienter en silence finit par créer une fatigue brusque.',
        reset: 'Quel minuscule changement rassurant pouvez-vous tester aujourd’hui ?',
      },
      microActions: [
        'Savourez un repas sans écran en prêtant attention au goût.',
        'Inversez un petit détail de votre routine.',
        'Dites une petite gêne tôt, avant qu’elle ne s’accumule.',
        'Ajustez un détail confortable autour de votre bureau.',
        'Attendez 24 heures avant un achat non urgent.',
        'Offrez cinq minutes calmes à vos sens avec une musique douce.',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, le Taureau est un signe de Terre fixe.',
        modern: 'C’est une métaphore moderne de fiabilité ouverte au changement.',
      },
    },
  },
  gemini: {
    ko: {
      hook: '서로 다른 생각 사이를 가볍게 오가며 새 연결을 만드는 기질이에요.',
      contexts: {
        work: '기획, 소통, 글쓰기, 트렌드 탐색처럼 정보의 맥락을 엮을 때 강해요.',
        relationship: '재치 있는 대화와 빠른 호기심으로 금세 거리감을 좁혀요.',
        rest: '가벼운 수다, 짧은 산책, 흥미로운 기사나 책 한 챕터로 환기돼요.',
      },
      balance: {
        signal: '관심사가 한꺼번에 열려 집중이 잘게 쪼개져요.',
        shadow: '말이 빨라질수록 깊은 감정을 가볍게 넘겨 버리기 쉬워요.',
        reset: '지금 열린 창 중 오늘 하나만 닫는다면 무엇일까요?',
      },
      microActions: [
        '열어 둔 탭 다섯 개를 닫고 지금 볼 하나만 남겨 보세요.',
        '떠오른 아이디어를 한 줄 메모로 적고 바로 하던 일로 돌아와 보세요.',
        '오늘 한 대화에서는 질문 하나를 더 깊이 이어 가 보세요.',
        '15분 동안 알림을 끄고 한 가지 글이나 작업에만 머물러 보세요.',
        '지금 기분을 농담 말고 솔직한 단어 하나로 적어 보세요.',
        '산책 중 눈에 띄는 재미있는 디테일 하나를 사진으로 남겨 보세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 쌍둥이자리를 바람의 원소이자 유연한 변통궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 호기심·소통력과 집중력 관리의 균형을 비추는 은유예요.',
      },
    },
    en: {
      hook: 'A lively connector that hops lightly between ideas to spark fresh links.',
      contexts: {
        work: 'You shine in writing, brainstorming, media, and bridging contexts quickly.',
        relationship: 'Wit and genuine curiosity melt awkwardness in minutes.',
        rest: 'Light chat, a new neighborhood walk, or a fascinating chapter recharges you.',
      },
      balance: {
        signal: 'Too many open threads scatter your attention into tiny pieces.',
        shadow: 'Quick humor can accidentally gloss over heavier feelings.',
        reset: 'Which single mental tab deserves closing first today?',
      },
      microActions: [
        'Close five extra tabs and keep just one active focus.',
        'Park a bright new idea in one line and return to your task.',
        'Ask one deeper follow-up question in a chat today.',
        'Mute alerts for 15 minutes to stay with a single thread.',
        'Name your real mood honestly without turning it into a joke.',
        'Snap a quick photo of one curious detail on your walk.',
      ],
      epistemic: {
        traditional: 'In Western astrology, Gemini is a mutable Air sign symbolizing exchange.',
        modern: 'Today it highlights curiosity and communication paired with focus.',
      },
    },
    ja: {
      hook: '異なるアイデアの間を軽やかに行き来し、新しいつながりを作る気質です。',
      contexts: {
        work: '企画や発信、情報をつないで整理する仕事で力を発揮します。',
        relationship: '会話のテンポと好奇心で、すぐに距離を縮められます。',
        rest: '気軽なおしゃべりや短い散歩、面白い一章で気分が切り替わります。',
      },
      balance: {
        signal: '気になることが増えすぎて、集中が細かく散らばります。',
        shadow: '軽やかに話すほど、深い気持ちを見過ごしてしまいがちです。',
        reset: '今開いているタブのうち、今日ひとつ閉じるならどれですか？',
      },
      microActions: [
        '不要なタブを5つ閉じて、今使うひとつだけ残しましょう。',
        '浮かんだ発想は一行メモに預けて、今の作業に戻ってみましょう。',
        '今日の会話で、もう一歩深い質問をひとつ投げてみてください。',
        '15分だけ通知を切って、ひとつのことだけに留まりましょう。',
        '今の気分を冗談にせず、素直な言葉ひとつで書いてみてください。',
        '散歩の途中で気になった小さな景色を写真に残しましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では双子座を風のエレメント、柔軟な柔軟宮として読んできました。',
        modern: '現代的には好奇心や発信力と集中力の管理を映す比喩として使えます。',
      },
    },
    zh: {
      hook: '在各种想法之间轻盈穿梭、不断擦出新连接的灵动气质。',
      contexts: {
        work: '擅长策划、写作、沟通和把零散信息串成新角度。',
        relationship: '幽默又好奇，很快就能和人拉近距离。',
        rest: '轻松聊会儿天、短途走走或读一章有趣的书就能换脑子。',
      },
      balance: {
        signal: '兴趣开得太多，注意力被切成了碎片。',
        shadow: '节奏太轻快时，容易把真正的深层情绪一带而过。',
        reset: '今天打开的那么多窗口里，先关掉哪一个最轻松？',
      },
      microActions: [
        '关掉五个多余标签页，只留下眼前要看的一个。',
        '冒出新点子时记一行便签，立刻回到当前任务。',
        '今天的对话里多追问一句更深入的问题。',
        '关通知15分钟，专心留在同一件事里。',
        '不用玩笑遮掩，用一个词写下真实心情。',
        '散步时拍下一个让你觉得有趣的小细节。',
      ],
      epistemic: {
        traditional: '西洋占星中，双子座属风象变动星座，象征交流与连接。',
        modern: '现代视角下，它适合用来观察好奇心、沟通力与专注边界。',
      },
    },
    es: {
      hook: 'Un puente ágil que salta entre ideas para descubrir conexiones nuevas.',
      contexts: {
        work: 'Brillas escribiendo, ideando y conectando contextos rápido.',
        relationship: 'Tu ingenio y curiosidad rompen el hielo con facilidad.',
        rest: 'Una charla ligera, un paseo o un buen capítulo te despejan.',
      },
      balance: {
        signal: 'Demasiados frentes abiertos fragmentan tu atención.',
        shadow: 'El humor rápido puede pasar por alto emociones más hondas.',
        reset: '¿Qué única pestaña mental merece cerrarse hoy?',
      },
      microActions: [
        'Cierra cinco pestañas y deja solo una abierta.',
        'Anota una idea nueva en una línea y vuelve a tu tarea.',
        'Haz una pregunta más profunda en una charla hoy.',
        'Silencia avisos 15 minutos para enfocarte en un solo hilo.',
        'Describe tu ánimo sin bromas, en una palabra real.',
        'Fotografía un detalle curioso durante tu paseo.',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Géminis es un signo de Aire mutable.',
        modern: 'Hoy refleja curiosidad y comunicación unidas al foco.',
      },
    },
    fr: {
      hook: 'Un esprit agile qui relie les idées entre elles pour créer des étincelles.',
      contexts: {
        work: 'Vous excellez en écriture, idéation et mise en perspective rapide.',
        relationship: 'Votre curiosité et votre humour détendent vite l’atmosphère.',
        rest: 'Un échange léger, une courte marche ou un chapitre vous aèrent.',
      },
      balance: {
        signal: 'Trop de pistes ouvertes éparpillent votre attention.',
        shadow: 'La légèreté masque parfois un ressenti plus profond.',
        reset: 'Quel seul onglet mental gagne à être fermé aujourd’hui ?',
      },
      microActions: [
        'Fermez cinq onglets et gardez un seul sujet actif.',
        'Notez une idée neuve en une ligne puis reprenez votre tâche.',
        'Posez une question plus approfondie dans un échange.',
        'Coupez les notifications 15 minutes pour rester concentré.',
        'Nommez votre humeur sincèrement sans détour humoristique.',
        'Prenez en photo un détail curieux croisé dehors.',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, les Gémeaux sont un signe d’Air mutable.',
        modern: 'C’est une métaphore moderne de curiosité cadrée par le focus.',
      },
    },
  },
  cancer: {
    ko: {
      hook: '소중한 사람과 공간을 따뜻하게 품고 지켜 내는 돌봄의 기질이에요.',
      contexts: {
        work: '사람의 감정을 읽는 기획, 교육, 운영, 고객 케어에서 깊은 신뢰를 얻어요.',
        relationship: '가까워질수록 정성스럽고 진심이 가득한 안식처가 되어 줘요.',
        rest: '편안한 집밥, 조용한 밤, 믿는 사람과의 대화가 가장 큰 위로예요.',
      },
      balance: {
        signal: '주변 기분을 그대로 흡수해 내 마음까지 쉽게 출렁여요.',
        shadow: '지키고 싶은 마음이 커지면 먼저 껍데기 안으로 숨게 돼요.',
        reset: '지금 이 감정이 내 것인지, 아니면 남의 기분을 옮겨 온 건지 나눠 볼까요?',
      },
      microActions: [
        '오늘 하루 내 마음을 편하게 해 준 공간이나 순간을 기억해 보세요.',
        '타인의 기분을 내 책임처럼 안고 있는 항목 하나를 내려놓아 보세요.',
        '따뜻한 물이나 차로 몸을 데우며 5분만 쉬어 보세요.',
        '서운한 마음을 삼키기보다 부드러운 한 문장으로 꺼내 보세요.',
        '집 안의 작은 곳 하나를 아늑하게 정돈해 보세요.',
        '믿는 친구나 가족에게 먼저 "잘 지내?"라고 보내 보세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 게자리를 물의 원소이자 감정을 품는 활동궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 공감력·애착 감각과 감정 경계를 살피는 비유예요.',
      },
    },
    en: {
      hook: 'A protective, warm heart that turns people and places into a safe harbor.',
      contexts: {
        work: 'You build loyalty in people-centered work: care, education, and community.',
        relationship: 'Once someone is close, you become a steady, tender refuge.',
        rest: 'Home-cooked warmth, quiet nights, and safe conversation refill you fast.',
      },
      balance: {
        signal: 'Absorbing everyone else’s mood makes your own emotions sway heavily.',
        shadow: 'When hurt, it feels safer to retreat inside your shell quietly.',
        reset: 'Is this feeling mine, or did I absorb it from someone nearby?',
      },
      microActions: [
        'Notice one space or moment that felt genuinely safe today.',
        'Release responsibility for one mood that isn’t yours to fix.',
        'Warm up with tea or soup for five slow minutes.',
        'Voice a small hurt softly instead of locking it away.',
        'Make one tiny corner of home feel cozier today.',
        'Send a simple "How are you holding up?" to someone dear.',
      ],
      epistemic: {
        traditional: 'In Western astrology, Cancer is a cardinal Water sign tied to care and roots.',
        modern: 'Today it highlights empathy balanced with emotional boundaries.',
      },
    },
    ja: {
      hook: '大切な人や居場所を温かく包み、守り抜く思いやりの気質です。',
      contexts: {
        work: '人の気持ちに寄り添う教育・運営・ケアの場面で深い信頼を集めます。',
        relationship: '距離が縮まるほど、安心できる帰る場所のような存在になります。',
        rest: '家の温かい食事や静かな夜、気心の知れた会話がいちばんの癒やしです。',
      },
      balance: {
        signal: '周りの空気をそのまま吸い込んで、気分まで揺れやすくなります。',
        shadow: '傷つきたくない気持ちから、先に殻に閉じこもりがちです。',
        reset: '今の感情は自分のものですか、それとも誰かから受け取ったものですか？',
      },
      microActions: [
        '今日いちばん安心できた場所や瞬間を覚えておきましょう。',
        '自分の責任ではない他人の機嫌をひとつ手放してみましょう。',
        '温かいお茶やスープで5分だけほっとひと息つきましょう。',
        'モヤっとした気持ちは閉じ込めず、やさしい一言で伝えてみましょう。',
        '部屋の一角を心地よく整えてみてください。',
        '大切な人に「最近どう？」と短く送ってみましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では蟹座を水のエレメント、感情を守る活動宮として読んできました。',
        modern: '現代的には共感力や安心感と感情の境界線を映す比喩として使えます。',
      },
    },
    zh: {
      hook: '用温柔守护珍视的人与角落、像港湾一样让人安心的气质。',
      contexts: {
        work: '在重视人情与细心照料的教育、运营和服务里很受信任。',
        relationship: '关系越近，越会成为对方可靠的避风港。',
        rest: '一顿家常热饭、安静的夜晚和懂你的人聊天最治愈。',
      },
      balance: {
        signal: '不知不觉吸收了周围情绪，自己的心也跟着起伏。',
        shadow: '想保护自己时，容易先悄悄缩回壳里。',
        reset: '此刻的情绪真的属于我，还是从别人那里接过来的？',
      },
      microActions: [
        '记下今天让你觉得最安心的一处空间或瞬间。',
        '放下一份本来不归你负责的他人情绪。',
        '喝杯热茶或热汤，安安静静歇5分钟。',
        '有小委屈时用柔和的一句话说出来，不硬憋着。',
        '把家里一个小角落收拾得更温馨一点。',
        '给在乎的人发一句“最近还好吗？”。',
      ],
      epistemic: {
        traditional: '西洋占星中，巨蟹座属水象开创星座，象征归属与守护。',
        modern: '现代视角下，它适合用来观察共情力与情绪边界的平衡。',
      },
    },
    es: {
      hook: 'Un corazón protector que convierte personas y lugares en refugio seguro.',
      contexts: {
        work: 'Generas confianza en educación, cuidado, equipo y comunidad.',
        relationship: 'Con la cercanía te vuelves un hogar cálido y leal.',
        rest: 'Comida casera, noche tranquila y charla segura te reconfortan.',
      },
      balance: {
        signal: 'Absorber el ánimo ajeno hace oscilar demasiado el tuyo.',
        shadow: 'Cuando algo duele, apetece replegarse en silencio.',
        reset: '¿Esta emoción es mía o la absorbí de alguien cerca?',
      },
      microActions: [
        'Reconoce un lugar o momento que te dio calma hoy.',
        'Suelta la carga de arreglar un humor que no es tuyo.',
        'Toma algo caliente cinco minutos sin prisas.',
        'Nombra una pequeña molestia con suavidad.',
        'Haz un rincón de casa un poco más acogedor.',
        'Escribe «¿cómo vas?» a alguien querido.',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Cáncer es un signo de Agua cardinal.',
        modern: 'Hoy refleja empatía equilibrada con límites emocionales.',
      },
    },
    fr: {
      hook: 'Un cœur protecteur qui transforme les proches et les lieux en refuge sûr.',
      contexts: {
        work: 'Vous inspirez confiance dans le soin, la transmission et le collectif.',
        relationship: 'Avec la confiance, vous devenez un repère tendre et fiable.',
        rest: 'Un repas simple, une soirée douce et une écoute sûre vous ressourcent.',
      },
      balance: {
        signal: 'Absorber l’humeur ambiante finit par vous déstabiliser.',
        shadow: 'Par crainte d’être blessé, on se referme vite dans sa coquille.',
        reset: 'Cette émotion m’appartient-elle ou vient-elle de l’entourage ?',
      },
      microActions: [
        'Notez un lieu ou moment où vous vous êtes senti vraiment en paix.',
        'Lâchez la responsabilité de réparer l’humeur d’un autre.',
        'Buvez une boisson chaude cinq minutes au calme.',
        'Exprimez une petite blessure doucement au lieu de la taire.',
        'Rendez un petit coin de chez vous plus chaleureux.',
        'Envoyez un simple « comment vas-tu ? » à un proche.',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, le Cancer est un signe d’Eau cardinal.',
        modern: 'C’est une métaphore moderne d’empathie doublée de limites saines.',
      },
    },
  },
  leo: {
    ko: {
      hook: '무대 가운데서 당당하게 빛나며 주변의 기세까지 끌어올리는 기질이에요.',
      contexts: {
        work: '창작, 리더십, 발표처럼 색깔을 분명히 드러내야 하는 자리에서 강해요.',
        relationship: '마음을 주면 아낌없이 챙기고 따뜻한 응원을 건네는 편이에요.',
        rest: '취향대로 꾸민 즐거운 시간이나 칭찬을 주고받는 모임에서 힘이 차요.',
      },
      balance: {
        signal: '인정받지 못하면 생각보다 마음이 크게 위축될 수 있어요.',
        shadow: '자존심을 세우다 먼저 다가갈 타이밍을 놓치기 쉬워요.',
        reset: '오늘 내가 박수를 받지 않아도 스스로 뿌듯한 일은 무엇일까요?',
      },
      microActions: [
        '오늘 다른 사람 한 명의 장점을 크게 칭찬해 보세요.',
        '겉으로 보여 주는 성과와 무관하게 내가 즐거웠던 순간을 적어 보세요.',
        '중요한 대화에서 먼저 내 실수나 배움을 솔직하게 나눠 보세요.',
        '좋아하는 색깔이나 아이템 하나로 기분을 환하게 바꿔 보세요.',
        '15분간 평가나 비교 없이 좋아하는 창작/취미를 즐겨 보세요.',
        '스스로에게 "잘하고 있어"라고 한 번 분명하게 말해 주세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 사자자리를 불의 원소이자 자기표현의 고정궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 자신감·창의성과 타인에 대한 경청을 조화시키는 비유예요.',
      },
    },
    en: {
      hook: 'Warm, bold presence that lights up the center and lifts the people around it.',
      contexts: {
        work: 'You shine when creative voice, leadership, or visibility matters.',
        relationship: 'When you care, you give generously and cheer loudly.',
        rest: 'Playful creativity, style, and joyful company restore your glow.',
      },
      balance: {
        signal: 'Feeling unnoticed quietly hits harder than people expect.',
        shadow: 'Pride can delay the simple first step toward mending a gap.',
        reset: 'What made you proud today even without anyone applauding?',
      },
      microActions: [
        'Give one generous, specific compliment to someone else today.',
        'Note one joyful moment unrelated to achievement or praise.',
        'Share one small lesson learned openly instead of guarding pride.',
        'Wear or keep one color or item that lifts your mood.',
        'Spend 15 minutes on playful creativity with zero judgment.',
        'Tell yourself plainly, "You’re doing well."',
      ],
      epistemic: {
        traditional: 'In Western astrology, Leo is a fixed Fire sign tied to expression and heart.',
        modern: 'Today it reflects confident expression balanced with humble listening.',
      },
    },
    ja: {
      hook: '堂々とした明るさで周りを温め、場の士気まで高める気質です。',
      contexts: {
        work: '創作やリーダーシップ、発信など個性を出す場面で輝きます。',
        relationship: '大切と思う相手には惜しみなく応援と愛情を注ぎます。',
        rest: '自分らしく楽しむ時間や笑顔の集まりでエネルギーが満ちます。',
      },
      balance: {
        signal: '評価が見えないと、思った以上に気持ちが落ち込みやすくなります。',
        shadow: 'プライドが先立つと、歩み寄るタイミングを逃しがちです。',
        reset: '拍手がなくても今日自分で誇れることは何ですか？',
      },
      microActions: [
        '今日、誰かの良いところをひとつ具体的に褒めてみましょう。',
        '評価に関係なく楽しかった瞬間をひとつ書き留めてください。',
        '少しの失敗や学びを素直に話して肩の力を抜いてみましょう。',
        '気分の上がる色や小物をひとつ取り入れてみてください。',
        '15分だけ比べずに好きな創作や趣味を楽しんでみましょう。',
        '自分に「よくやってるね」とはっきり声をかけてあげましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では獅子座を火のエレメント、自己表現の不動宮として読んできました。',
        modern: '現代的には自信や創造性と、周囲に耳を傾けるバランスを映す比喩です。',
      },
    },
    zh: {
      hook: '像舞台中央的暖光一样，自带感染力并把周围气氛一起点亮。',
      contexts: {
        work: '在创意表达、带队担当和公开展示的场合很有光芒。',
        relationship: '对在乎的人非常大方，愿意真心为你喝彩。',
        rest: '按自己喜欢的方式玩乐、创作或和朋友欢聚最能回血。',
      },
      balance: {
        signal: '没被看见时，失落感其实比表面更明显。',
        shadow: '自尊心太强时，容易错过先递台阶的时机。',
        reset: '即使今天没有人鼓掌，哪件事仍让你为自己骄傲？',
      },
      microActions: [
        '今天真诚具体地夸奖一位身边的人。',
        '记下一个与成就无关、单纯让你快乐的瞬间。',
        '坦率分享一次小失误或收获，放松防备。',
        '挑一个让你心情变好的颜色或小物带在身边。',
        '不作比较地享受15分钟创作或爱好。',
        '对自己清晰地说一句：“你做得挺好的。”',
      ],
      epistemic: {
        traditional: '西洋占星中，狮子座属火象固定星座，象征自我表达与热情。',
        modern: '现代视角下，它适合用来观察自信光芒与倾听谦逊的平衡。',
      },
    },
    es: {
      hook: 'Una presencia cálida y audaz que ilumina el centro y anima a los demás.',
      contexts: {
        work: 'Brillas cuando importan la voz creativa, el liderazgo o la visibilidad.',
        relationship: 'Cuando quieres a alguien, apoyas con generosidad real.',
        rest: 'Crear por placer y compartir risas te recarga enseguida.',
      },
      balance: {
        signal: 'Sentirte ignorado pesa más de lo que muestras.',
        shadow: 'El orgullo puede retrasar un primer gesto sencillo.',
        reset: '¿De qué te sientes orgulloso hoy incluso sin aplausos?',
      },
      microActions: [
        'Regala hoy un cumplido sincero y concreto a alguien.',
        'Anota un momento alegre ajeno a logros o notas.',
        'Comparte un aprendizaje pequeño sin proteger tanto el orgullo.',
        'Usa un color o detalle que te levante el ánimo.',
        'Dedica 15 minutos a crear sin juzgar el resultado.',
        'Dite con claridad: «Lo estás haciendo bien».',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Leo es un signo de Fuego fijo ligado a la expresión.',
        modern: 'Hoy refleja confianza luminosa unida a escucha cercana.',
      },
    },
    fr: {
      hook: 'Une présence chaleureuse et franche qui éclaire la pièce et entraîne les autres.',
      contexts: {
        work: 'Vous brillez quand la créativité, le leadership ou la visibilité comptent.',
        relationship: 'Lorsque vous aimez, vous soutenez généreusement.',
        rest: 'Créer par plaisir et partager de la joie vous ressource vite.',
      },
      balance: {
        signal: 'Manquer de reconnaissance pèse parfois plus qu’il n’y paraît.',
        shadow: 'La fierté peut retarder le premier pas vers l’autre.',
        reset: 'De quoi êtes-vous fier aujourd’hui même sans applaudissements ?',
      },
      microActions: [
        'Faites aujourd’hui un compliment précis et sincère à quelqu’un.',
        'Notez un instant joyeux sans lien avec la performance.',
        'Partagez un petit apprentissage avec simplicité.',
        'Ajoutez une couleur ou un détail qui vous met en joie.',
        'Accordez 15 minutes de création libre sans jugement.',
        'Dites-vous clairement : « Tu avances bien. »',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, le Lion est un signe de Feu fixe.',
        modern: 'C’est une métaphore moderne de confiance alliée à l’écoute.',
      },
    },
  },
  virgo: {
    ko: {
      hook: '작은 어긋남을 먼저 알아차려 일상을 매끄럽게 다듬는 기질이에요.',
      contexts: {
        work: '분석, 정리, 개선, 품질 관리처럼 정교함이 빛나는 일에 강해요.',
        relationship: '요란하지 않아도 실질적으로 도움이 되는 세심한 배려를 해요.',
        rest: '깔끔히 정돈된 환경과 규칙적인 루틴이 마음을 차분하게 해 줘요.',
      },
      balance: {
        signal: '개선할 점이 계속 보여서 쉬는 시간에도 머리가 바빠져요.',
        shadow: '기준이 높아질수록 스스로에게 가장 까다로운 심사위원이 돼요.',
        reset: '지금 이 일에서 "완벽" 대신 "충분히 쓸 만함"은 어디까지일까요?',
      },
      microActions: [
        '오늘 한 가지 일은 85% 선에서 먼저 마무리해 보세요.',
        '비판하고 싶은 순간에 "지금 잘 돌아가는 점" 하나를 먼저 찾아보세요.',
        '5분 동안 책상 한 칸만 가볍게 정리해 보세요.',
        '불필요한 체크리스트 항목 두 개를 과감히 지워 보세요.',
        '나 자신을 친구처럼 대하며 따뜻한 문장 하나를 적어 보세요.',
        '몸의 긴장을 풀 수 있는 가벼운 스트레칭을 해 보세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 처녀자리를 흙의 원소이자 정교한 변통궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 분석력·성실성과 완벽주의 완화의 균형을 보는 비유예요.',
      },
    },
    en: {
      hook: 'A keen eye that notices tiny friction and gently polishes daily life.',
      contexts: {
        work: 'You shine in analysis, editing, systems, and steady improvement.',
        relationship: 'You show care through thoughtful, practical help.',
        rest: 'Clean order, gentle routines, and quiet focus bring relief.',
      },
      balance: {
        signal: 'Spotting things to fix keeps your mind busy even during rest.',
        shadow: 'High standards often make you your own toughest critic.',
        reset: 'Where would "good enough to share" beat perfection today?',
      },
      microActions: [
        'Wrap up one task at 85% instead of polishing endlessly.',
        'Name one thing already working before listing improvements.',
        'Tidy just one small shelf or corner for five minutes.',
        'Delete two unnecessary items from your checklist.',
        'Write one sentence you’d offer a friend in your shoes.',
        'Release tension with five minutes of slow stretching.',
      ],
      epistemic: {
        traditional: 'In Western astrology, Virgo is a mutable Earth sign tied to discernment.',
        modern: 'Today it reflects practical craft balanced against perfectionism.',
      },
    },
    ja: {
      hook: '小さなずれに気づき、日常を心地よく整えていく繊細な気質です。',
      contexts: {
        work: '分析や整理、改善や品質管理など丁寧さが活きる仕事に強いです。',
        relationship: '派手ではなくても、実際に役立つ細やかな気づかいをします。',
        rest: '整った環境と穏やかなルーティンが心を落ち着かせます。',
      },
      balance: {
        signal: '直したいところが次々浮かび、休み時間まで頭が働き続けます。',
        shadow: '基準が高いほど、自分にいちばん厳しくなりがちです。',
        reset: '今日、完璧の代わりに「十分使える」と言えるラインはどこですか？',
      },
      microActions: [
        '今日のひとつは85%の出来でまず区切りをつけてみましょう。',
        '改善点の前に「すでにうまくいっている点」をひとつ探しましょう。',
        '5分だけ机の一角をすっきり整えてみてください。',
        'チェックリストから不要な2項目を思い切って削りましょう。',
        '親友にかけるようなやさしい一言を自分へ書いてみてください。',
        '5分だけゆっくりストレッチして緊張をほどきましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では乙女座を地のエレメント、精緻な柔軟宮として読んできました。',
        modern: '現代的には分析力や誠実さと完璧主義の手放しを映す比喩として使えます。',
      },
    },
    zh: {
      hook: '总能先发现细小偏差、把生活梳理得清爽顺手的细致气质。',
      contexts: {
        work: '在分析、整理、优化和品控等讲究精细的工作里很有优势。',
        relationship: '不张扬，但会用实际有用的体贴默默帮忙。',
        rest: '干净有序的环境和规律节奏最能让心情安静下来。',
      },
      balance: {
        signal: '脑子里总在找还能改的地方，休息时也很难真正关机。',
        shadow: '标准越高，越容易成为对自己最苛刻的评委。',
        reset: '在这件事上，“足够好用”代替“完美无瑕”的线在哪里？',
      },
      microActions: [
        '今天挑一件事在85分时就先收尾。',
        '挑问题前，先找出一件已经运转良好的地方。',
        '花5分钟只收拾桌面一小块。',
        '从清单里删掉两项其实不必强求的小要求。',
        '像安慰朋友一样给自己写一句宽容的话。',
        '做5分钟轻柔拉伸，松开紧绷。',
      ],
      epistemic: {
        traditional: '西洋占星中，处女座属土象变动星座，象征甄别与精进。',
        modern: '现代视角下，它适合用来观察务实分析与放下完美主义的平衡。',
      },
    },
    es: {
      hook: 'Un ojo atento que detecta pequeños roces y pule lo cotidiano con tacto.',
      contexts: {
        work: 'Destacas en análisis, orden, sistemas y mejora constante.',
        relationship: 'Demuestras afecto mediante ayuda práctica y discreta.',
        rest: 'Un entorno limpio y rutinas suaves te devuelven paz.',
      },
      balance: {
        signal: 'Detectar qué mejorar mantiene la mente ocupada incluso al descansar.',
        shadow: 'Tu alto criterio suele volverse más duro contigo mismo.',
        reset: '¿Dónde bastaría hoy con «suficiente para avanzar»?',
      },
      microActions: [
        'Cierra una tarea al 85% sin pulirla sin fin.',
        'Nombra algo que ya funciona antes de buscar fallos.',
        'Ordena solo un rincón pequeño durante cinco minutos.',
        'Borra dos puntos innecesarios de tu lista.',
        'Escríbete una frase amable como a un amigo.',
        'Haz cinco minutos de estiramientos suaves.',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Virgo es un signo de Tierra mutable.',
        modern: 'Hoy refleja criterio práctico equilibrado con autocompasión.',
      },
    },
    fr: {
      hook: 'Un regard attentif qui repère les détails et adoucit le quotidien.',
      contexts: {
        work: 'Vous excellez en analyse, organisation, édition et amélioration continue.',
        relationship: 'Vous prouvez votre attention par une aide concrète et discrète.',
        rest: 'Un espace clair et des routines douces apaisent votre esprit.',
      },
      balance: {
        signal: 'Voir ce qu’il faut corriger empêche parfois de vraiment décrocher.',
        shadow: 'Votre exigence fait de vous votre critique le plus sévère.',
        reset: 'Où le « suffisamment bien » remplacerait-il la perfection aujourd’hui ?',
      },
      microActions: [
        'Terminez une tâche à 85 % sans la retoucher à l’infini.',
        'Notez ce qui marche déjà avant de lister les améliorations.',
        'Rangez juste un coin pendant cinq minutes.',
        'Supprimez deux éléments superflus de votre liste.',
        'Écrivez-vous une phrase douce comme à un ami.',
        'Prenez cinq minutes pour vous étirer calmement.',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, la Vierge est un signe de Terre mutable.',
        modern: 'C’est une métaphore moderne de précision apaisée par la bienveillance.',
      },
    },
  },
  libra: {
    ko: {
      hook: '서로 다른 시선 사이에서 균형점과 아름다움을 찾아내는 기질이에요.',
      contexts: {
        work: '협상, 디자인, 기획, 중재처럼 조화와 완성도를 다루는 일에 강해요.',
        relationship: '상대를 존중하고 예의를 지켜 편안한 분위기를 만들어요.',
        rest: '예쁜 공간, 음악, 가벼운 전시·산책처럼 감각이 맑아지는 휴식이 좋아요.',
      },
      balance: {
        signal: '양쪽 입장을 다 이해하다 보니 결정이 자꾸 미뤄져요.',
        shadow: '갈등을 피하려고 내 진짜 선호를 뒤로 숨기기 쉬워요.',
        reset: '모두를 만족시키지 않아도 오늘 내가 먼저 고를 한 가지는 무엇일까요?',
      },
      microActions: [
        '사소한 선택(식사·음악 등) 하나를 1분 안에 결정해 보세요.',
        '불편했던 점 하나를 부드러운 말로 솔직하게 표현해 보세요.',
        '눈이 편해지는 정리나 꽃·음악으로 공간을 가볍게 바꿔 보세요.',
        '양쪽 의견을 적었다면 이제 "내 1순위"에 동그라미를 쳐 보세요.',
        '가까운 사람에게 "고마웠어" 한 줄을 보내 보세요.',
        '잠시 혼자 서서 오늘 내가 정말 바란 걸 물어보세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 천칭자리를 바람의 원소이자 조화를 구하는 활동궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 협상력·심미안과 결단력의 균형을 비추는 비유예요.',
      },
    },
    en: {
      hook: 'A calm balancer that finds harmony and grace between differing views.',
      contexts: {
        work: 'You excel in design, negotiation, mediation, and curating quality.',
        relationship: 'Courtesy and mutual fairness help you create inviting bonds.',
        rest: 'Beauty, music, a gallery walk, or lovely light restores you quickly.',
      },
      balance: {
        signal: 'Seeing both sides clearly makes deciding take much longer.',
        shadow: 'Keeping the peace can quietly mute your own preference.',
        reset: 'Which single choice can you claim for yourself today?',
      },
      microActions: [
        'Make one small choice—lunch or music—within 60 seconds.',
        'Express one honest preference kindly without hedging.',
        'Refresh your space with music, light, or one tidy surface.',
        'After listing both sides, circle your own #1 priority.',
        'Send a brief note of thanks to someone fair and kind.',
        'Pause alone briefly to ask what you truly want today.',
      ],
      epistemic: {
        traditional: 'In Western astrology, Libra is a cardinal Air sign representing balance.',
        modern: 'Today it highlights harmony and taste paired with crisp decisions.',
      },
    },
    ja: {
      hook: '異なる視点の間にちょうどいい調和と美しさを見つける気質です。',
      contexts: {
        work: '交渉やデザイン、調整などバランス感覚が光る仕事で力を発揮します。',
        relationship: '相手を尊重する丁寧な態度で、心地よい空気を作ります。',
        rest: '美しい空間や音楽、ちょっとした散歩で感性が整います。',
      },
      balance: {
        signal: 'どちらの立場も分かるからこそ、決断が長引きやすくなります。',
        shadow: '衝突を避けるために、自分の希望を後ろに隠しがちです。',
        reset: '全員に合わせなくても、今日まず自分が選びたいものは何ですか？',
      },
      microActions: [
        '食事や音楽など小さな選択を1分以内に決めてみましょう。',
        '気になった希望をやさしい言葉で素直に伝えてみてください。',
        '音楽や整ったデスクで視界をすっきりさせてみましょう。',
        '両方の案を比べたら、自分の「1位」に丸を付けてみてください。',
        '誰かに短い「ありがとう」を送ってみましょう。',
        '少しひとりで立ち止まって、本当はどうしたいか聞いてみましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では天秤座を風のエレメント、調和を求める活動宮として読んできました。',
        modern: '現代的には調整力や美意識と決断力のバランスを映す比喩として使えます。',
      },
    },
    zh: {
      hook: '在不同观点之间寻找平衡与美感的优雅协调气质。',
      contexts: {
        work: '擅长设计、谈判、沟通与协调，讲究整体和谐度。',
        relationship: '礼貌又尊重对方，很容易营造舒服的相处氛围。',
        rest: '好看的空间、好听的音乐或轻松逛展能迅速放松心情。',
      },
      balance: {
        signal: '两边道理都懂，反而让做决定越拖越久。',
        shadow: '为了避免冲突，容易悄悄把自己的喜好藏起来。',
        reset: '就算不用让所有人都满意，今天你最想先为自己选哪一个？',
      },
      microActions: [
        '今天把一个小选择（午饭或歌单）在1分钟内定下来。',
        '用温和的话坦率说出你的一个真实喜好。',
        '用音乐或整洁桌面让眼前变得赏心悦目。',
        '列完利弊后，直接圈出你的第一选择。',
        '给一位相处舒服的朋友发句“谢谢”。',
        '安静独处两分钟，问问自己今天真正想要什么。',
      ],
      epistemic: {
        traditional: '西洋占星中，天秤座属风象开创星座，象征平衡与美感。',
        modern: '现代视角下，它适合用来观察协调力、审美与果断度。',
      },
    },
    es: {
      hook: 'Un buscador sereno de equilibrio y belleza entre posturas distintas.',
      contexts: {
        work: 'Destacas en diseño, negociación, mediación y cuidado estético.',
        relationship: 'Tu respeto y cortesía crean un ambiente muy grato.',
        rest: 'La música, el orden bonito o un paseo tranquilo te renuevan.',
      },
      balance: {
        signal: 'Entender ambos lados alarga demasiado cada decisión.',
        shadow: 'Evitar conflictos puede callar tu propia preferencia.',
        reset: '¿Qué elección sencilla vas a defender hoy para ti?',
      },
      microActions: [
        'Toma una decisión pequeña en menos de un minuto.',
        'Expresa un gusto propio con suavidad y claridad.',
        'Refresca tu rincón con música o un poco de orden.',
        'Tras comparar opciones, rodea tu prioridad número uno.',
        'Agradece brevemente a alguien con quien fluyes bien.',
        'Pregúntate a solas qué te apetece de verdad hoy.',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Libra es un signo de Aire cardinal.',
        modern: 'Hoy refleja armonía y gusto equilibrados con decisión.',
      },
    },
    fr: {
      hook: 'Un tempérament équilibré qui cherche l’harmonie et la justesse.',
      contexts: {
        work: 'Vous excellez en design, médiation, négociation et sens esthétique.',
        relationship: 'Votre délicatesse installe naturellement un climat agréable.',
        rest: 'La beauté, la musique ou une balade douce vous ressourcent vite.',
      },
      balance: {
        signal: 'Comprendre chaque point de vue retarde parfois vos choix.',
        shadow: 'Éviter les heurts finit par taire vos envies propres.',
        reset: 'Quel choix simple allez-vous assumer pour vous aujourd’hui ?',
      },
      microActions: [
        'Tranchez un petit choix en moins d’une minute.',
        'Exprimez une préférence personnelle avec douceur.',
        'Aérez votre espace avec de la musique ou un peu d’ordre.',
        'Après avoir pesé les options, entourez votre priorité.',
        'Envoyez un merci simple à une personne agréable.',
        'Demandez-vous au calme ce que vous voulez vraiment aujourd’hui.',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, la Balance est un signe d’Air cardinal.',
        modern: 'C’est une métaphore moderne de tact allié à l’esprit de décision.',
      },
    },
  },
  scorpio: {
    ko: {
      hook: '겉면 아래 본질까지 깊이 들여다보고 끝까지 파고드는 기질이에요.',
      contexts: {
        work: '연구, 전략, 리스크 분석, 문제 해결처럼 몰입도가 필요한 일에서 탁월해요.',
        relationship: '가벼운 인연보다 진짜 신뢰가 쌓인 깊은 관계를 오래 지켜요.',
        rest: '혼자만의 조용한 몰입 시간과 깊은 휴식이 에너지를 회복시켜 줘요.',
      },
      balance: {
        signal: '의심이나 경계가 커지면 마음을 열기 전에 지쳐 버려요.',
        shadow: '감정을 안으로 꾹 눌러 두면 말투가 단호해지기 쉬워요.',
        reset: '지키기 위해 닫아 둔 마음 중 조금만 열어도 안전한 곳은 어디일까요?',
      },
      microActions: [
        '믿는 사람에게 요즘 신경 쓰이는 일 하나만 솔직히 나눠 보세요.',
        '지금 떠오른 걱정 중 확인된 사실 하나만 적어 보세요.',
        '15분간 휴대폰을 멀리 두고 온전히 쉬어 보세요.',
        '오래 붙잡고 있던 마음 하나를 종이에 적고 접어 두세요.',
        '작은 일에는 "이 정도면 넘어갈 수 있어"라고 여백을 줘 보세요.',
        '깊은 호흡을 천천히 다섯 번 이어 가며 긴장을 풀어 보세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 전갈자리를 물의 원소이자 깊은 변화의 고정궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 집중력·통찰력과 신뢰·유연성의 균형을 보는 비유예요.',
      },
    },
    en: {
      hook: 'Deep, focused insight that looks past surfaces straight to what matters.',
      contexts: {
        work: 'You shine in research, strategy, diagnostics, and intense deep work.',
        relationship: 'You favor fierce loyalty and deep honesty over small talk.',
        rest: 'Uninterrupted solitude and quiet depth refill you deeply.',
      },
      balance: {
        signal: 'Guarding closely makes trust feel heavy before anything starts.',
        shadow: 'Holding intense feelings inside can make tone feel sharper outside.',
        reset: 'Where would loosening your guard just slightly feel safe today?',
      },
      microActions: [
        'Share one real concern with someone who has earned your trust.',
        'Write down one verified fact beside a lingering worry.',
        'Step away from your phone for 15 quiet minutes.',
        'Write one old tension on paper and fold it away.',
        'Let one small annoyance pass without digging deeper.',
        'Take five slow, deep breaths to soften jaw and shoulders.',
      ],
      epistemic: {
        traditional: 'In Western astrology, Scorpio is a fixed Water sign tied to depth and renewal.',
        modern: 'Today it reflects deep focus balanced with trust and lightness.',
      },
    },
    ja: {
      hook: '表面の奥にある本質を見抜き、じっくり掘り下げる深い気質です。',
      contexts: {
        work: '研究や戦略、課題分析など高い集中が求められる仕事で本領を発揮します。',
        relationship: '浅い付き合いより、心から信じられる深い絆を長く守ります。',
        rest: '邪魔されないひとりの時間と静かな休息でエネルギーが戻ります。',
      },
      balance: {
        signal: '警戒心が強まると、心を開く前から疲れてしまいます。',
        shadow: '強い感情を押し込むほど、言葉が硬くなりがちです。',
        reset: '今日、少しだけガードを緩めても安心できる相手や場面はどこですか？',
      },
      microActions: [
        '信頼できる人に、今気になっていることをひとつだけ話してみましょう。',
        '不安と並べて、確認できている事実を一行だけ書いてみてください。',
        '15分だけスマホを手放して静かに休んでみましょう。',
        '抱えていた感情を紙に書き出してそっと閉じてみましょう。',
        '小さな引っかかりは深追いせず軽く受け流してみてください。',
        'ゆっくり深呼吸を5回して、体の力をほどいてみましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では蠍座を水のエレメント、深化と再生の不動宮として読んできました。',
        modern: '現代的には洞察力や集中力と信頼・軽やかさのバランスを映す比喩です。',
      },
    },
    zh: {
      hook: '穿透表象直看本质、一旦投入就极度专注的深邃气质。',
      contexts: {
        work: '在研究、策略、排查难题等需要深度聚焦的事上格外突出。',
        relationship: '比起泛泛之交，更珍惜经得起考验的深厚信任。',
        rest: '不被打扰的独处与安静休息最能帮你蓄力。',
      },
      balance: {
        signal: '防备心拉得太紧时，还没开始就先感到疲惫。',
        shadow: '把强烈情绪闷在里面，出口的话容易显得硬邦邦。',
        reset: '哪一处稍微放松一点点防备，其实是很安全的？',
      },
      microActions: [
        '向值得信任的人分享一件你最近真正挂心的事。',
        '在担心旁边写下一条已经确认的事实。',
        '放下手机安静休息15分钟。',
        '把一直放不下的情绪写到纸上然后收起来。',
        '对一件小插曲试试不深究、轻轻翻篇。',
        '慢慢做五次深呼吸，松开下巴和肩膀。',
      ],
      epistemic: {
        traditional: '西洋占星中，天蝎座属水象固定星座，象征深度与蜕变。',
        modern: '现代视角下，它适合用来观察洞察专注与信任轻盈的平衡。',
      },
    },
    es: {
      hook: 'Mirada honda que atraviesa la superficie para llegar a lo esencial.',
      contexts: {
        work: 'Destacas investigando, analizando riesgos y resolviendo lo complejo.',
        relationship: 'Prefieres lealtad profunda y verdad a charlas superficiales.',
        rest: 'La soledad sin interrupciones te recarga de verdad.',
      },
      balance: {
        signal: 'Estar demasiado en guardia cansa antes de empezar.',
        shadow: 'Contener emociones intensas puede endurecer tu tono.',
        reset: '¿Dónde sería seguro bajar un poco la guardia hoy?',
      },
      microActions: [
        'Comparte una inquietud real con alguien de confianza.',
        'Anota un hecho confirmado junto a una preocupación.',
        'Aléjate del móvil quince minutos tranquilos.',
        'Escribe una tensión vieja en papel y dóblalo.',
        'Deja pasar una molestia menor sin escarbar más.',
        'Haz cinco respiraciones lentas para soltar tensión.',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Escorpio es un signo de Agua fijo.',
        modern: 'Hoy refleja profundidad equilibrada con confianza y ligereza.',
      },
    },
    fr: {
      hook: 'Un regard profond qui traverse l’apparence pour saisir l’essentiel.',
      contexts: {
        work: 'Vous excellez en recherche, stratégie et résolution de sujets complexes.',
        relationship: 'Vous préférez une loyauté sincère et durable aux bavardages.',
        rest: 'Un vrai moment de solitude calme vous ressource en profondeur.',
      },
      balance: {
        signal: 'Rester trop sur ses gardes fatigue avant même de commencer.',
        shadow: 'Garder ses émotions intenses peut durcir la voix.',
        reset: 'Où serait-il rassurant de baisser un peu la garde aujourd’hui ?',
      },
      microActions: [
        'Confiez un souci réel à une personne de confiance.',
        'Notez un fait vérifié à côté d’une inquiétude.',
        'Posez le téléphone quinze minutes au calme.',
        'Écrivez une vieille tension sur papier puis pliez la feuille.',
        'Laissez passer une petite contrariété sans creuser.',
        'Respirez lentement cinq fois pour relâcher les épaules.',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, le Scorpion est un signe d’Eau fixe.',
        modern: 'C’est une métaphore moderne de profondeur ouverte à la confiance.',
      },
    },
  },
  sagittarius: {
    ko: {
      hook: '먼 지평선을 바라보며 자유롭게 배우고 넓히는 탐험가의 기질이에요.',
      contexts: {
        work: '비전 제시, 교육, 콘텐츠, 새로운 시장 탐색처럼 시야가 넓은 일에 강해요.',
        relationship: '솔직하고 유쾌하며, 서로의 자유를 존중해 줄 때 오래 가요.',
        rest: '낯선 길 산책, 여행 계획, 넓은 주제의 독서가 최고의 충전이에요.',
      },
      balance: {
        signal: '큰 그림이 재밌어서 세부 마감이나 약속을 가볍게 넘기곤 해요.',
        shadow: '직설적인 낙관이 상대의 걱정을 덜어 주기보다 서운하게 할 수 있어요.',
        reset: '오늘 떠올린 넓은 계획 중 손에 잡히는 한 단계는 무엇일까요?',
      },
      microActions: [
        '커다란 목표 하나를 이번 주 끝낼 작은 일 하나로 줄여 보세요.',
        '낙관적 조언 전에 "요즘 많이 애썼네" 한 마디를 먼저 전해 보세요.',
        '오늘 퇴근길이나 산책길을 조금 다르게 돌아가 보세요.',
        '배우고 싶은 주제 하나를 15분만 가볍게 읽어 보세요.',
        '미뤄 둔 작은 약속 하나에 정확한 시간을 정해 두세요.',
        '오늘 기분을 넓혀 준 풍경이나 문장 하나를 남겨 보세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 사수자리를 불의 원소이자 탐구의 변통궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 개방성·낙관성과 실행 디테일을 조율하는 비유예요.',
      },
    },
    en: {
      hook: 'An open-horizon explorer drawn to learning, freedom, and bigger meaning.',
      contexts: {
        work: 'You shine in vision, teaching, storytelling, and exploring new territory.',
        relationship: 'Honesty, laughter, and mutual breathing room keep bonds thriving.',
        rest: 'New paths, travel dreams, or wide-ranging reading recharge you fast.',
      },
      balance: {
        signal: 'Loving the big picture makes small deadlines easy to skim past.',
        shadow: 'Blunt optimism can unintentionally brush past someone’s real worry.',
        reset: 'What single concrete step brings today’s big vision to ground?',
      },
      microActions: [
        'Turn one big vision into one doable step for this week.',
        'Offer empathy before upbeat advice in a tough chat.',
        'Take a slightly unfamiliar route on your walk today.',
        'Read about one curious topic for 15 light minutes.',
        'Pin a firm time onto one floating commitment.',
        'Save one sentence or view that widened your mood today.',
      ],
      epistemic: {
        traditional: 'In Western astrology, Sagittarius is a mutable Fire sign tied to exploration.',
        modern: 'Today it highlights optimism and openness grounded in follow-through.',
      },
    },
    ja: {
      hook: '広い地平線を見つめ、自由に学び広げていく冒険家の気質です。',
      contexts: {
        work: 'ビジョン発信や教育、新しい分野の開拓など視野の広い仕事で輝きます。',
        relationship: '率直で明るく、お互いの自由を尊重できる関係が長続きします。',
        rest: '知らない道の散歩や旅の計画、知的好奇心を満たす読書で元気が出ます。',
      },
      balance: {
        signal: '大きな絵が楽しくて、細かな締切や約束が後回しになりがちです。',
        shadow: '前向きな言葉が、ときに相手の不安を軽く扱ったように響きます。',
        reset: '思い描いた大きな構想のうち、手に取れる一歩目は何ですか？',
      },
      microActions: [
        '大きな目標を、今週終わる小さな一歩に落とし込んでみましょう。',
        '前向きな励ましの前に、まず「大変だったね」と寄り添ってみましょう。',
        '今日の帰り道や散歩コースを少しだけ変えてみてください。',
        '気になるテーマを15分だけ気軽に読んでみましょう。',
        'あいまいな予定にひとつはっきりした時間を決めてみてください。',
        '今日、視野を広げてくれた景色や言葉をひとつ残しましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では射手座を火のエレメント、探究の柔軟宮として読んできました。',
        modern: '現代的には開放性や楽観さと実行の丁寧さの調和を映す比喩です。',
      },
    },
    zh: {
      hook: '总爱望向远方、在学习与探索中保持自由的冒险气质。',
      contexts: {
        work: '在愿景规划、教育传播和开拓新方向时特别有灵感。',
        relationship: '坦率风趣，彼此留出自由空间的关系最能长久。',
        rest: '换条新路散步、规划旅行或读一本开眼界的书最能充电。',
      },
      balance: {
        signal: '大图景很迷人，却容易略过细节和具体截止时间。',
        shadow: '直爽的乐观有时会让正担心的人觉得没被接住。',
        reset: '今天宏大的想法里，哪一步最容易先落到地上？',
      },
      microActions: [
        '把一个大目标拆成本周就能完成的一小步。',
        '给乐观建议前，先说一句“辛苦你了”。',
        '今天散步或回家换一条没怎么走过的路。',
        '花15分钟轻松读一个感兴趣的新主题。',
        '给一个模糊约定敲定明确时间。',
        '记下一句今天让你眼前一亮的话或风景。',
      ],
      epistemic: {
        traditional: '西洋占星中，射手座属火象变动星座，象征远见与探索。',
        modern: '现代视角下，它适合用来观察开放乐观与落地细节的平衡。',
      },
    },
    es: {
      hook: 'Un explorador de horizontes amplios movido por aprender y crecer libre.',
      contexts: {
        work: 'Brillas en visión, enseñanza, comunicación y terrenos nuevos.',
        relationship: 'La franqueza, la risa y el espacio mutuo sostienen tus vínculos.',
        rest: 'Caminos nuevos, leer con amplitud o planear viajes te recargan.',
      },
      balance: {
        signal: 'Disfrutar la vista grande hace fácil saltar detalles pequeños.',
        shadow: 'El optimismo directo puede restar peso a la inquietud ajena.',
        reset: '¿Qué paso concreto aterriza hoy tu gran idea?',
      },
      microActions: [
        'Convierte una meta grande en un paso real de esta semana.',
        'Empatiza antes de animar en una charla difícil.',
        'Toma una ruta distinta en tu paseo de hoy.',
        'Lee quince minutos sobre un tema que despierte tu curiosidad.',
        'Pon hora fija a un compromiso que seguía en el aire.',
        'Guarda una frase o vista que haya ampliado tu día.',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Sagitario es un signo de Fuego mutable.',
        modern: 'Hoy refleja apertura y optimismo anclados en acción.',
      },
    },
    fr: {
      hook: 'Un explorateur d’horizons larges porté par l’apprentissage et la liberté.',
      contexts: {
        work: 'Vous excellez dans la vision, la transmission et les terrains neufs.',
        relationship: 'Franchise, rire et espace mutuel nourrissent vos liens.',
        rest: 'Nouveaux chemins, projets de voyage ou lecture ouverte vous ressourcent.',
      },
      balance: {
        signal: 'Voir grand fait parfois oublier les petits délais.',
        shadow: 'L’optimisme franc peut minimiser l’inquiétude d’un proche.',
        reset: 'Quel pas concret ancre aujourd’hui votre grande idée ?',
      },
      microActions: [
        'Transformez un grand projet en un pas réalisable cette semaine.',
        'Écoutez avec douceur avant de rassurer trop vite.',
        'Changez un peu de chemin lors de votre marche.',
        'Lisez quinze minutes sur un sujet qui vous intrigue.',
        'Fixez une heure précise à un engagement encore flou.',
        'Notez une image ou phrase qui a ouvert votre horizon aujourd’hui.',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, le Sagittaire est un signe de Feu mutable.',
        modern: 'C’est une métaphore moderne d’élan ouvert équilibré par la rigueur.',
      },
    },
  },
  capricorn: {
    ko: {
      hook: '조용하고 꾸준한 걸음으로 높은 능선까지 오르는 현실 설계자의 기질이에요.',
      contexts: {
        work: '장기 목표, 구조 설계, 책임 있는 완수에서 압도적인 신뢰를 얻어요.',
        relationship: '표현은 담백해도 결정적일 때 끝까지 곁을 지키는 편이에요.',
        rest: '목표를 잠시 내려놓고 충분히 자거나 자연 속을 걸을 때 비로소 풀려요.',
      },
      balance: {
        signal: '쉬는 시간에도 "다음 할 일"을 계산해 긴장이 내려가지 않아요.',
        shadow: '결과만 바라보다 중간의 수고와 기쁨을 건너뛰기 쉬워요.',
        reset: '오늘 이미 충분히 해낸 일 한 가지를 먼저 인정해 줄 수 있을까요?',
      },
      microActions: [
        '오늘 완료한 일 세 가지를 적고 다음 일 전에 잠깐 쉬어 보세요.',
        '30분간은 생산성 없는 즐거움(음악·차·산책)만 누려 보세요.',
        '혼자 버티던 업무 하나를 다른 사람과 나눠 보세요.',
        '가까운 사람에게 결과 말고 "오늘 어땠어?"를 물어보세요.',
        '이번 주 목표에서 욕심낸 항목 하나를 다음 주로 옮겨 보세요.',
        '자기 전 어깨 힘을 빼고 "오늘도 충분히 했어"라고 말해 주세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 염소자리를 흙의 원소이자 성취의 활동궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 책임감·계획성과 휴식 허용의 균형을 비추는 비유예요.',
      },
    },
    en: {
      hook: 'A patient builder who climbs steadily toward high, lasting ridges.',
      contexts: {
        work: 'You earn deep trust through long-range planning and reliable delivery.',
        relationship: 'Your care is understated, yet you show up when it counts most.',
        rest: 'True unplugging—sleep, nature, no agenda—helps you finally let go.',
      },
      balance: {
        signal: 'Even rest hours drift into planning the next milestone.',
        shadow: 'Focusing only on the peak skips credit for the climb itself.',
        reset: 'Which single effort today deserves recognition right now?',
      },
      microActions: [
        'Write down three things finished today before planning tomorrow.',
        'Spend 30 minutes on something purely enjoyable with zero output.',
        'Hand off or ask for help on one heavy task.',
        'Ask someone close about their day without solving anything.',
        'Move one stretch goal cleanly to next week.',
        'Before sleep, say plainly, "Today was enough."',
      ],
      epistemic: {
        traditional: 'In Western astrology, Capricorn is a cardinal Earth sign tied to mastery.',
        modern: 'Today it reflects discipline and stewardship balanced with rest.',
      },
    },
    ja: {
      hook: '静かで確かな歩みで高い頂まで登っていく、堅実な設計者の気質です。',
      contexts: {
        work: '長期計画や仕組みづくり、最後までやり遂げる責任感で信頼されます。',
        relationship: '表現は控えめでも、いざというときに一番頼りになる存在です。',
        rest: '目標を脇に置いてしっかり眠ったり、自然の中を歩くと心がほどけます。',
      },
      balance: {
        signal: '休み時間にも次の段取りを考えてしまい、緊張が抜けません。',
        shadow: '結果だけを追うと、途中の頑張りや喜びを通り過ぎてしまいます。',
        reset: '今日すでにやり遂げたことのうち、まず認めたいひとつは何ですか？',
      },
      microActions: [
        '今日終えたことを3つ書き出してから、ひと休みしましょう。',
        '30分だけ成果と無関係に好きな音楽や散歩を楽しんでみてください。',
        'ひとりで抱えている作業をひとつだけ周囲と分け合ってみましょう。',
        '大切な人に解決策なしで「今日はどうだった？」と聞いてみましょう。',
        '今週の目標から詰め込みすぎたひとつを来週へ送ってみましょう。',
        '寝る前に肩を落として「今日も十分だった」と伝えてみましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では山羊座を地のエレメント、達成の活動宮として読んできました。',
        modern: '現代的には責任感や計画性と休む力のバランスを映す比喩として使えます。',
      },
    },
    zh: {
      hook: '脚步安静却坚定、一步步走向高处的务实筑梦气质。',
      contexts: {
        work: '擅长长线规划、搭好结构并把承诺稳稳交付。',
        relationship: '表达不多，但关键时刻最靠得住。',
        rest: '彻底放下目标、好好睡一觉或走进自然才会真正松弛下来。',
      },
      balance: {
        signal: '连休息时脑子还在排下一步计划，很难彻底放松。',
        shadow: '只盯着终点时，容易忽略一路走来的辛苦与喜悦。',
        reset: '今天已经完成的努力里，哪一件最值得先肯定自己？',
      },
      microActions: [
        '写下今天完成的三件事，再停下来休息。',
        '留30分钟做一件毫无“产出”但纯粹舒服的事。',
        '把一直独自扛着的任务分出去一小块。',
        '不给建议地问问身边的人：“今天过得怎么样？”',
        '把本周塞太满的一个目标顺延到下周。',
        '睡前放松肩膀，对自己说：“今天已经够好了。”',
      ],
      epistemic: {
        traditional: '西洋占星中，摩羯座属土象开创星座，象征积累与担当。',
        modern: '现代视角下，它适合用来观察自律规划与允许休息的平衡。',
      },
    },
    es: {
      hook: 'Un constructor paciente que asciende con paso firme hacia metas duraderas.',
      contexts: {
        work: 'Ganas respeto con planificación larga y entregas fiables.',
        relationship: 'Tu afecto es discreto, pero siempre estás en el momento clave.',
        rest: 'Dormir bien y desconectar sin agenda te devuelve alivio real.',
      },
      balance: {
        signal: 'Incluso en pausas tu cabeza sigue preparando el siguiente paso.',
        shadow: 'Mirar solo la cima borra el mérito de todo el camino.',
        reset: '¿Qué esfuerzo de hoy merece reconocimiento ahora mismo?',
      },
      microActions: [
        'Anota tres cosas cerradas hoy antes de pensar en mañana.',
        'Dedica 30 minutos a algo grato sin buscar productividad.',
        'Comparte una tarea pesada en vez de cargarla solo.',
        'Pregunta a alguien cómo estuvo su día sin dar soluciones.',
        'Pasa una meta extra a la próxima semana.',
        'Antes de dormir dite: «Hoy fue suficiente».',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Capricornio es un signo de Tierra cardinal.',
        modern: 'Hoy refleja disciplina y compromiso equilibrados con descanso.',
      },
    },
    fr: {
      hook: 'Un bâtisseur patient qui avance sûrement vers des sommets durables.',
      contexts: {
        work: 'Vous gagnez une vraie confiance par votre méthode et votre fiabilité.',
        relationship: 'Votre attachement est sobre mais présent quand cela compte vraiment.',
        rest: 'Un bon sommeil et du calme sans programme vous relâchent enfin.',
      },
      balance: {
        signal: 'Même au repos, votre esprit continue de planifier la suite.',
        shadow: 'Ne regarder que le sommet efface la fierté du chemin parcouru.',
        reset: 'Quel effort d’aujourd’hui mérite d’être reconnu maintenant ?',
      },
      microActions: [
        'Notez trois choses terminées avant de préparer demain.',
        'Accordez 30 minutes à un plaisir simple sans objectif.',
        'Partagez une tâche lourde au lieu de tout porter seul.',
        'Demandez comment s’est passée la journée sans chercher à résoudre.',
        'Décalez un objectif trop ambitieux à la semaine prochaine.',
        'Dites-vous avant de dormir : « C’est suffisant pour aujourd’hui. »',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, le Capricorne est un signe de Terre cardinal.',
        modern: 'C’est une métaphore moderne de constance alliée au droit au repos.',
      },
    },
  },
  aquarius: {
    ko: {
      hook: '익숙한 틀을 한 걸음 비켜서서 새로운 시선을 여는 기질이에요.',
      contexts: {
        work: '아이디어 발산, 시스템 개선, 미래 지향 프로젝트에서 신선한 해법을 내요.',
        relationship: '간섭하지 않고 각자의 개성을 존중하는 편안한 친구 같은 관계가 좋아요.',
        rest: '나만의 독립된 시간과 흥미로운 지식 탐색으로 머리가 맑아져요.',
      },
      balance: {
        signal: '관점이 앞서가면서 지금 눈앞의 감정선을 놓칠 때가 있어요.',
        shadow: '거리감을 두는 습관이 무관심처럼 보일 수 있어요.',
        reset: '오늘 내 생각 대신 상대의 마음을 한 번만 먼저 들어 본다면 무엇일까요?',
      },
      microActions: [
        '머리로 분석하기 전에 "지금 기분이 어때?"를 먼저 물어보세요.',
        '떠오른 독창적 아이디어 하나를 3줄 설명으로 쉽게 풀어 보세요.',
        '가까운 사람에게 짧은 근황과 따뜻한 안부를 먼저 보내 보세요.',
        '1시간만 나만의 호기심을 위한 방해 없는 시간을 지켜 보세요.',
        '익숙한 방식이 정말 나쁜지, 아니면 한 번 더 써 볼 만한지 점검해 보세요.',
        '오늘 내 다름이 도움이 된 작은 순간 하나를 기록해 보세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 물병자리를 바람의 원소이자 혁신의 고정궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 독립적 사고·창의성과 정서적 연결을 잇는 비유예요.',
      },
    },
    en: {
      hook: 'An independent thinker who steps aside from habit to open fresh angles.',
      contexts: {
        work: 'You shine in systems thinking, innovation, and spotting future patterns.',
        relationship: 'You value easy friendship built on respect for each person’s space.',
        rest: 'Solo freedom and fascinating rabbit holes clear your mind fast.',
      },
      balance: {
        signal: 'Viewing things from afar makes immediate feelings easier to miss.',
        shadow: 'Healthy detachment can sometimes look like distance to others.',
        reset: 'What happens if you lead with warmth before analysis today?',
      },
      microActions: [
        'Ask "How are you feeling?" before jumping into solving.',
        'Explain one original idea in three clear, simple lines.',
        'Send a warm, brief check-in to someone you care about.',
        'Protect one distraction-free hour for your own curiosity.',
        'Check if one old method still works before redesigning it.',
        'Note one moment where your fresh angle helped today.',
      ],
      epistemic: {
        traditional: 'In Western astrology, Aquarius is a fixed Air sign tied to originality.',
        modern: 'Today it reflects independent thinking paired with human warmth.',
      },
    },
    ja: {
      hook: '当たり前の枠から一歩離れて、新しい視点をひらく自由な気質です。',
      contexts: {
        work: '仕組みの見直しや発想力、未来志向の企画で新鮮な答えを出します。',
        relationship: '干渉しすぎず個性を尊重し合える、友人みたいな関係が合います。',
        rest: 'ひとりの自由時間と知的な探索で頭の中がすっきりします。',
      },
      balance: {
        signal: '客観的に見るあまり、目の前の感情を見落としやすくなります。',
        shadow: '心地よい距離感が、相手には冷たさに映ることがあります。',
        reset: '今日、分析より先に気持ちを聞いてみる場面はどこですか？',
      },
      microActions: [
        '解決策を考える前に「今どんな気分？」と聞いてみましょう。',
        '浮かんだ発想を3行のわかりやすい言葉にまとめてみてください。',
        '身近な人に短い近況と温かな挨拶を先に送ってみましょう。',
        '1時間だけ邪魔されない好奇心の時間を確保しましょう。',
        'やり直す前に、今のやり方が活かせる点もひとつ見てみてください。',
        '今日、自分のユニークな視点が役立った瞬間をメモしましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では水瓶座を風のエレメント、革新の不動宮として読んできました。',
        modern: '現代的には独立した思考や創造性と人との温かなつながりを映す比喩です。',
      },
    },
    zh: {
      hook: '习惯跳出惯性框架一步、总能打开新视角的独立气质。',
      contexts: {
        work: '在系统优化、创意发散和面向未来的项目里很亮眼。',
        relationship: '不越界、彼此尊重独立性的朋友型关系最舒服。',
        rest: '独处自由时间和探索有趣新知，最能让大脑透透气。',
      },
      balance: {
        signal: '习惯抽离看全局时，容易忽略眼前真实的感受。',
        shadow: '舒适的边界感，有时会被误解成疏离或冷淡。',
        reset: '今天哪一次对话，可以先接住情绪再去分析道理？',
      },
      microActions: [
        '分析问题前，先问一句：“你现在感觉怎么样？”',
        '把一个独特想法压缩成三句大白话。',
        '主动给在乎的人发一句轻松温暖的问候。',
        '给自己留一小时不被打扰的好奇探索时间。',
        '推翻重来前，先看看旧方法有没有可留之处。',
        '记下今天一次“换个角度”帮到大家的瞬间。',
      ],
      epistemic: {
        traditional: '西洋占星中，水瓶座属风象固定星座，象征独立与革新。',
        modern: '现代视角下，它适合用来观察原创思维与人情温度的平衡。',
      },
    },
    es: {
      hook: 'Una mente libre que se aparta de la costumbre para abrir ángulos nuevos.',
      contexts: {
        work: 'Brillas en innovación, sistemas y anticipar tendencias.',
        relationship: 'Prefieres vínculos de amistad basados en respeto y espacio.',
        rest: 'Tiempo propio sin interrupciones y buena curiosidad te despejan.',
      },
      balance: {
        signal: 'Mirar con distancia hace pasar por alto emociones cercanas.',
        shadow: 'Tu independencia puede parecer frialdad sin quererlo.',
        reset: '¿Dónde podrías escuchar primero con calidez antes de analizar?',
      },
      microActions: [
        'Pregunta «¿cómo te sientes?» antes de resolver nada.',
        'Resume una idea original en tres líneas sencillas.',
        'Envía un saludo cálido y breve a alguien cercano.',
        'Protege una hora libre para tu curiosidad.',
        'Comprueba si un método antiguo aún sirve antes de cambiarlo.',
        'Anota un momento donde tu enfoque distinto ayudó hoy.',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Acuario es un signo de Aire fijo.',
        modern: 'Hoy refleja pensamiento original equilibrado con cercanía humana.',
      },
    },
    fr: {
      hook: 'Un esprit libre qui s’écarte des habitudes pour ouvrir des pistes neuves.',
      contexts: {
        work: 'Vous excellez en innovation, systèmes et vision d’avenir.',
        relationship: 'Vous aimez les liens d’amitié respectueux de l’espace de chacun.',
        rest: 'Temps solo libre et découvertes curieuses vous aèrent vite.',
      },
      balance: {
        signal: 'Prendre du recul fait parfois oublier l’émotion immédiate.',
        shadow: 'Votre réserve peut être perçue à tort comme de la distance.',
        reset: 'Où écouter avec chaleur avant d’analyser aujourd’hui ?',
      },
      microActions: [
        'Demandez « comment te sens-tu ? » avant de chercher une solution.',
        'Expliquez une idée originale en trois phrases simples.',
        'Envoyez un court message chaleureux à un proche.',
        'Réservez une heure tranquille pour votre curiosité.',
        'Vérifiez si une méthode existante fonctionne encore avant de tout changer.',
        'Notez un moment où votre angle neuf a été utile aujourd’hui.',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, le Verseau est un signe d’Air fixe.',
        modern: 'C’est une métaphore moderne d’indépendance alliée au lien humain.',
      },
    },
  },
  pisces: {
    ko: {
      hook: '부드러운 공감과 풍부한 상상으로 보이지 않는 결을 읽어 내는 기질이에요.',
      contexts: {
        work: '스토리텔링, 예술, 상담, 기획처럼 감성과 맥락이 중요한 일에 강해요.',
        relationship: '말하지 않아도 상대를 따뜻하게 이해하고 감싸 주는 힘이 있어요.',
        rest: '음악, 물가 산책, 충분한 잠처럼 경계를 잠시 푸는 휴식이 잘 맞아요.',
      },
      balance: {
        signal: '남의 감정과 상상이 겹쳐 현실의 우선순위가 흐려져요.',
        shadow: '모든 걸 이해해 주려다 내 경계선이 자꾸 지워져요.',
        reset: '오늘 머릿속 상상을 현실에 한 줄만 내려놓는다면 무엇일까요?',
      },
      microActions: [
        '떠오른 생각이나 감정을 시든 메모든 3줄로 적어 바깥에 둬 보세요.',
        '오늘 꼭 끝낼 현실적인 일 딱 한 가지만 먼저 정해 보세요.',
        '음악이나 빗소리를 들으며 10분간 아무것도 안 하고 쉬어 보세요.',
        '부담되는 일은 "오늘은 어려워요"라고 부드럽게 선을 그어 보세요.',
        '발이 땅에 닿는 느낌을 느끼며 천천히 걸어 보세요.',
        '잠들기 전 오늘 괜찮았던 작은 장면 하나를 떠올려 보세요.',
      ],
      epistemic: {
        traditional: '서양 점성술에서는 물고기자리를 물의 원소이자 공감과 직관의 변통궁으로 읽어 왔어요.',
        modern: '현대 관점에서는 감수성·창의성과 현실 감각·경계 유지의 균형을 비추는 비유예요.',
      },
    },
    en: {
      hook: 'Gentle empathy and vivid imagination that sense the quiet currents unseen by most.',
      contexts: {
        work: 'You shine in art, storytelling, counseling, and nuance-rich creation.',
        relationship: 'You understand unspoken moods with deep compassion.',
        rest: 'Music, water, daydreaming, and restorative sleep refill your soul.',
      },
      balance: {
        signal: 'Blending feelings and imagination makes practical priorities blur.',
        shadow: 'Understanding everyone can slowly erase your own edges.',
        reset: 'What single concrete detail grounds your vision today?',
      },
      microActions: [
        'Turn one swirling feeling into three simple lines on paper.',
        'Pick just one grounded task to finish first today.',
        'Rest 10 minutes with music or rain sounds and zero agenda.',
        'Draw one gentle "not today" boundary on a draining favor.',
        'Walk slowly noticing each step touching the ground.',
        'Recall one quiet, kind moment before going to sleep.',
      ],
      epistemic: {
        traditional: 'In Western astrology, Pisces is a mutable Water sign tied to intuition.',
        modern: 'Today it reflects empathy and imagination anchored by clear boundaries.',
      },
    },
    ja: {
      hook: '柔らかな共感と豊かな想像力で、目に見えない気配を感じ取る気質です。',
      contexts: {
        work: '表現や物語づくり、相談など繊細なニュアンスを扱う仕事で輝きます。',
        relationship: '言葉にならない気持ちも温かく受け止める力があります。',
        rest: '音楽や水辺、たっぷりの睡眠で心身の疲れが静かにほどけます。',
      },
      balance: {
        signal: '周りの感情と想像が混ざって、現実の優先順位がぼやけます。',
        shadow: 'みんなを許そうとするほど、自分の境界線が薄くなりやすいです。',
        reset: '今日、頭の中のイメージを現実に一行だけ着地させるなら何ですか？',
      },
      microActions: [
        '揺れている気持ちを紙に3行だけ書いて外へ置いてみましょう。',
        '今日終える現実的なタスクをひとつだけ先に決めてみてください。',
        '音楽や雨音を流して10分だけ何もせず休んでみましょう。',
        '負担な頼みごとに「今日は難しいです」とそっと線を引いてみましょう。',
        '足の裏の感覚を感じながらゆっくり歩いてみてください。',
        '寝る前に今日よかった小さな場面をひとつ思い出してみましょう。',
      ],
      epistemic: {
        traditional: '西洋占星術では魚座を水のエレメント、共感と直感の柔軟宮として読んできました。',
        modern: '現代的には感受性や創造性と現実感・境界線の調和を映す比喩です。',
      },
    },
    zh: {
      hook: '带着温柔共情与丰富想象，能听懂潜台词里的细腻气质。',
      contexts: {
        work: '在艺术、写作、故事表达和倾听陪伴等重感性的事上很动人。',
        relationship: '即使对方没说出口，你也能先一步体会到并给予温柔。',
        rest: '听音乐、散步或饱饱睡一觉，最能让人安静下来恢复元气。',
      },
      balance: {
        signal: '别人的情绪和想象叠在一起，现实里的优先级容易变模糊。',
        shadow: '太想理解所有人时，自己的边界会慢慢被擦淡。',
        reset: '今天把脑海里的灵感落到现实里，哪怕只写一行，会是什么？',
      },
      microActions: [
        '把浮动的情绪用三句话写到纸上安放好。',
        '先定下今天要完成的一件具体小事。',
        '听着音乐或雨声放空休息10分钟。',
        '对消耗你的请求温和地说一句“今天不太方便”。',
        '慢慢走路，感受脚掌落地的踏实感。',
        '睡前回想一个今天让你觉得不错的小瞬间。',
      ],
      epistemic: {
        traditional: '西洋占星中，双鱼座属水象变动星座，象征直觉与包容。',
        modern: '现代视角下，它适合用来观察感受力、想象力与现实边界的平衡。',
      },
    },
    es: {
      hook: 'Empatía suave e imaginación viva para captar corrientes sutiles.',
      contexts: {
        work: 'Brillas en arte, historias, acompañamiento y proyectos con matiz.',
        relationship: 'Comprendes estados no dichos con enorme calidez.',
        rest: 'Música, agua, descanso y buen sueño te devuelven paz.',
      },
      balance: {
        signal: 'Mezclar emociones e imaginación difumina las prioridades prácticas.',
        shadow: 'Entender a todos puede ir borrando tus propios límites.',
        reset: '¿Qué detalle concreto aterriza hoy tu imaginación?',
      },
      microActions: [
        'Baja una emoción confusa a tres líneas en papel.',
        'Elige una sola tarea concreta para terminar primero hoy.',
        'Descansa diez minutos con música suave o lluvia.',
        'Pon un límite amable con un «hoy no puedo».',
        'Camina despacio sintiendo cada paso firme en el suelo.',
        'Recuerda un instante agradable antes de dormir.',
      ],
      epistemic: {
        traditional: 'En astrología occidental, Piscis es un signo de Agua mutable.',
        modern: 'Hoy refleja sensibilidad e imaginación sostenidas por límites claros.',
      },
    },
    fr: {
      hook: 'Une empathie douce et une imagination vive pour saisir les nuances.',
      contexts: {
        work: 'Vous excellez en art, récit, écoute et création sensible.',
        relationship: 'Vous comprenez sans bruit les émotions non dites.',
        rest: 'Musique, eau calme et sommeil profond vous ressourcent.',
      },
      balance: {
        signal: 'Émotions et rêverie mélangées floutent parfois les priorités.',
        shadow: 'À force de tout comprendre, vos propres limites s’effacent.',
        reset: 'Quel petit détail concret ancre votre intuition aujourd’hui ?',
      },
      microActions: [
        'Posez un ressenti flou en trois lignes simples sur papier.',
        'Choisissez une seule tâche concrète à boucler en premier.',
        'Reposez-vous dix minutes avec une musique douce.',
        'Posez gentiment un « pas aujourd’hui » sur une demande lourde.',
        'Marchez lentement en sentant chaque pas au sol.',
        'Repensez à un doux moment avant de vous endormir.',
      ],
      epistemic: {
        traditional: 'En astrologie occidentale, les Poissons sont un signe d’Eau mutable.',
        modern: 'C’est une métaphore moderne d’imagination ancrée dans des repères clairs.',
      },
    },
  },
};
