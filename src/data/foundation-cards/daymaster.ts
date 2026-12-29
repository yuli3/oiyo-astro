import type { DayMasterKey, LocalizedFoundationCard } from './types';

export const DAYMASTER_FOUNDATION_CARDS: Record<DayMasterKey, LocalizedFoundationCard> = {
  GAP: {
    ko: {
      hook: '아무도 안 간 길에 먼저 깃발을 꽂는 큰 나무 같은 기질이에요.',
      contexts: {
        work: '방향이 흐릿한 판에서 첫 기준을 세우고 앞장서 이끌 때 힘이 살아나요.',
        relationship: '겉치레보다 솔직한 신뢰를 중시하고, 내 사람을 든든하게 챙기는 편이에요.',
        rest: '탁 트인 곳을 걷거나 시야가 넓어지는 풍경을 보면 머리가 금세 맑아져요.',
      },
      balance: {
        signal: '내 기준이 옳다는 확신이 강해져 다른 의견이 자꾸 느리게 느껴져요.',
        shadow: '꺾이지 않으려다 정작 몸과 마음이 먼저 지칠 수 있어요.',
        reset: '오늘 내가 먼저 한 발 양보해도 전혀 무너지지 않는 일은 무엇일까요?',
      },
      microActions: [
        '중요한 회의에서 내 결론 전에 상대 의견을 한 번 요약해 보세요.',
        '혼자 짊어진 일 하나를 믿는 사람과 나눠 보세요.',
        '10분만 어깨와 목을 풀며 "다 안고 가지 않아도 돼"라고 말해 보세요.',
        '막연한 계획 하나를 오늘 끝낼 첫 단계 한 줄로 줄여 보세요.',
        '가까운 사람에게 조언 대신 "그랬구나"로 먼저 답해 보세요.',
        '주변에서 배울 만한 다른 방식 하나를 메모해 보세요.',
      ],
      epistemic: {
        traditional: '명리학에서는 갑(甲)을 양목(陽木), 곧고 솟아오르는 큰 나무의 상징으로 읽어 왔어요.',
        modern: '현대 관점에서는 주도성·개척 성향과 유연성 사이의 균형을 살피는 비유로 읽을 수 있어요.',
      },
    },
    en: {
      hook: 'Like a tall tree that breaks first ground and plants the flag on an unmarked trail.',
      contexts: {
        work: 'You thrive when clarity is missing and someone needs to set the first direction.',
        relationship: 'You value direct honesty over polish and stand firmly behind people you trust.',
        rest: 'Open horizons, tall trees, or a brisk walk outdoors clears your head fast.',
      },
      balance: {
        signal: 'Confidence in your direction makes other viewpoints feel unnecessarily slow.',
        shadow: 'Refusing to bend can quietly exhaust you before others even notice.',
        reset: 'Where could you step back one inch without losing what matters?',
      },
      microActions: [
        'Summarize someone else’s view once before sharing your conclusion.',
        'Delegate or share one weight you’ve been carrying alone.',
        'Stretch your shoulders for 10 minutes and drop the need to carry it all.',
        'Shrink one vague goal into a single step you can finish today.',
        'Respond with empathy first before offering a fix.',
        'Jot down one different approach worth learning from a peer.',
      ],
      epistemic: {
        traditional: 'In Saju tradition, Gap (甲) represents Yang Wood—a soaring, upright tree.',
        modern: 'In a modern lens, it mirrors pioneering initiative balanced with adaptability.',
      },
    },
    ja: {
      hook: '誰も歩いていない道に最初に旗を立てる、大樹のような気質です。',
      contexts: {
        work: '方向が見えにくい場面で最初の基準を作り、先頭を切るときに力が出ます。',
        relationship: '表面的な社交より誠実な信頼を大切にし、身近な人をしっかり支えます。',
        rest: '視界が開けた場所を歩くと、頭の中がすっと軽くなります。',
      },
      balance: {
        signal: '自分の正しさへの確信が強まり、別の意見が遅く感じられます。',
        shadow: '折れないでいるうちに、自分自身の疲れが溜まりがちです。',
        reset: '今日、一歩引いても大切なものが崩れない場面はどこですか？',
      },
      microActions: [
        '自分の結論を言う前に、相手の意見を一度言い換えてみてください。',
        'ひとりで抱えている作業をひとつ誰かに相談してみましょう。',
        '10分だけ肩の力を抜いて、背負いすぎた荷物を下ろしてみましょう。',
        '大きな計画を今日できる最初の一行に縮めてみてください。',
        'アドバイスの前に「そうだったんだね」と受け止めてみましょう。',
        '自分とは違う進め方をひとつメモして試してみてください。',
      ],
      epistemic: {
        traditional: '命理では甲（こう）を陽木、まっすぐ伸びる大樹の象徴として読んできました。',
        modern: '現代的には主体性や開拓心と柔軟さのバランスを映す比喩として使えます。',
      },
    },
    zh: {
      hook: '像参天大树一样，总在无人走过的路上先插下第一面旗。',
      contexts: {
        work: '在方向模糊的局面里率先立标准、带头开路时最有状态。',
        relationship: '比起客套更看重真诚信任，对在乎的人很有担当。',
        rest: '走到视野开阔的地方散步，思绪很快就会清朗下来。',
      },
      balance: {
        signal: '越确信自己是对的，越容易觉得别人的意见太慢。',
        shadow: '硬撑着不肯拐弯时，身心往往比想象中更早透支。',
        reset: '今天在哪件事上退半步，反而不会伤到真正重要的底线？',
      },
      microActions: [
        '表达结论前，先用一句话复述对方的想法。',
        '把一直自己扛着的一件小事分给信任的人。',
        '放松肩颈10分钟，提醒自己不必什么都自己背。',
        '把一个大计划缩小成今天能完成的第一行。',
        '先共情回应，再决定要不要给建议。',
        '记下一个别人和自己不同、但很有效的方法。',
      ],
      epistemic: {
        traditional: '传统命理中，甲为阳木，象征笔直挺拔、开创向上的大树。',
        modern: '现代视角下，它适合用来观察主导力、开拓精神与柔韧度之间的平衡。',
      },
    },
    es: {
      hook: 'Como un árbol alto que abre camino primero y planta la bandera en tierra nueva.',
      contexts: {
        work: 'Destacas cuando falta rumbo y alguien tiene que marcar el primer criterio.',
        relationship: 'Priorizas la honestidad real sobre el disimulo y cuidas bien a los tuyos.',
        rest: 'Un paseo con horizonte abierto despeja tu cabeza en minutos.',
      },
      balance: {
        signal: 'Sentir tanta certeza hace que otros ritmos parezcan demasiado lentos.',
        shadow: 'Negarte a ceder puede agotarte antes de que lo notes.',
        reset: '¿Dónde podrías ceder un paso sin perder lo que de verdad importa?',
      },
      microActions: [
        'Resume primero la opinión del otro antes de dar tu conclusión.',
        'Comparte una carga que venías llevando en solitario.',
        'Estira los hombros diez minutos y suelta el peso extra.',
        'Reduce un objetivo amplio a un primer paso de hoy.',
        'Escucha con empatía antes de ofrecer una solución.',
        'Anota una forma distinta de trabajar que admires en alguien.',
      ],
      epistemic: {
        traditional: 'En Saju, Gap (甲) representa Madera Yang: un árbol recto y pionero.',
        modern: 'Hoy funciona como metáfora de iniciativa firme equilibrada con flexibilidad.',
      },
    },
    fr: {
      hook: 'Comme un grand arbre qui ouvre la voie et plante le premier repère.',
      contexts: {
        work: 'Vous êtes à l’aise quand le cap est flou et qu’il faut tracer la première ligne.',
        relationship: 'Vous préférez la franchise sincère aux artifices et protégez vos proches.',
        rest: 'Un espace dégagé et une marche vive vous éclaircissent vite les idées.',
      },
      balance: {
        signal: 'Votre certitude peut faire paraître les autres points de vue trop lents.',
        shadow: 'Refuser de plier finit parfois par fatiguer avant qu’on s’en rende compte.',
        reset: 'Où pouvez-vous céder un peu sans perdre l’essentiel ?',
      },
      microActions: [
        'Reformulez l’avis de l’autre avant de donner votre conclusion.',
        'Partagez une tâche que vous portez seul depuis trop longtemps.',
        'Détendez vos épaules dix minutes sans tout garder sur vous.',
        'Réduisez un grand projet à un seul premier pas pour aujourd’hui.',
        'Répondez avec empathie avant de proposer une solution.',
        'Notez une méthode différente qui mérite d’être essayée.',
      ],
      epistemic: {
        traditional: 'En Saju, Gap (甲) symbolise le Bois Yang : un arbre droit et pionnier.',
        modern: 'C’est une métaphore moderne de leadership et de souplesse à équilibrer.',
      },
    },
  },
  EUL: {
    ko: {
      hook: '바람에 휘어도 끝내 부러지지 않고 길을 잇는 덩굴과 풀의 기질이에요.',
      contexts: {
        work: '협업·조율·콘텐츠처럼 사람과 맥락을 부드럽게 연결하는 일에서 강해요.',
        relationship: '분위기를 섬세하게 읽고 자연스럽게 어우러지는 힘이 있어요.',
        rest: '식물 돌보기, 산책, 가벼운 손작업처럼 리듬이 부드러운 휴식이 잘 맞아요.',
      },
      balance: {
        signal: '주변 반응에 맞추다 보니 진짜 내가 원한 선택이 흐려져요.',
        shadow: '눈치가 빠를수록 거절 타이밍을 놓쳐 속으로 지치기 쉬워요.',
        reset: '다른 사람 눈치를 뺀다면 오늘 내가 고르고 싶은 한 가지는 무엇일까요?',
      },
      microActions: [
        '오늘 메뉴나 일정 중 하나만 내 취향대로 먼저 정해 보세요.',
        '부담되는 요청에 "이번엔 어렵겠어요"라고 부드럽게 말해 보세요.',
        '마음에 드는 문장이나 색깔 하나를 모아 작은 영감 노트를 만들어 보세요.',
        '고민 중인 선택지 두 개를 장단점 한 줄씩만 적어 보세요.',
        '창가에서 햇빛을 받으며 5분만 기지개를 켜 보세요.',
        '오늘 내가 해낸 작은 적응 하나를 스스로 칭찬해 주세요.',
      ],
      epistemic: {
        traditional: '명리학에서는 을(乙)을 음목(陰木), 유연하게 뻗어 가는 화초와 덩굴로 읽어 왔어요.',
        modern: '현대 관점에서는 적응력·관계 감각과 자기 기준을 세우는 연습의 비유로 볼 수 있어요.',
      },
    },
    en: {
      hook: 'Like vines and grasses that bend in the wind without breaking, finding quiet ways forward.',
      contexts: {
        work: 'You excel at collaboration, coordination, and weaving people and context together.',
        relationship: 'You read the room gently and build harmony without forcing it.',
        rest: 'Tending plants, gentle walks, or hands-on crafts soothe your pace.',
      },
      balance: {
        signal: 'Adapting to everyone else blurs what you actually wanted.',
        shadow: 'High sensitivity makes it easy to delay a necessary no until drained.',
        reset: 'If nobody else’s preference counted today, what would you pick first?',
      },
      microActions: [
        'Pick one small choice today—like lunch or music—purely for yourself.',
        'Practice one gentle, honest "not this time" on a heavy request.',
        'Save one phrase or color that sparks delight in a small note.',
        'Write one pro and one con for two options you’re weighing.',
        'Stretch near a sunlit window for five minutes.',
        'Credit yourself for one quiet adjustment you handled well today.',
      ],
      epistemic: {
        traditional: 'In Saju tradition, Eul (乙) represents Yin Wood—supple vines and resilient flora.',
        modern: 'Today it highlights adaptability and relationship sense paired with self-boundaries.',
      },
    },
    ja: {
      hook: '風に揺れても折れずに伸びていく、つる草のようなしなやかな気質です。',
      contexts: {
        work: '協力や調整、人と文脈をやさしくつなぐ場面で強みを発揮します。',
        relationship: '場の空気を繊細に読み取り、自然になじむ力があります。',
        rest: '植物の手入れや軽い散歩、手を動かす趣味で心がほぐれます。',
      },
      balance: {
        signal: '周りに合わせるうちに、本当の自分の希望がぼやけてきます。',
        shadow: '気づかいが細かいほど、断るタイミングを逃しがちです。',
        reset: '他の人の期待を外したら、今日まず選びたいことは何ですか？',
      },
      microActions: [
        '今日のランチや音楽など、ひとつだけ自分の好みで先に決めてみましょう。',
        '負担な頼みごとに「今回は難しそうです」とやさしく伝えてみましょう。',
        '心が動いた言葉や色をひとつ小さなメモに残してみてください。',
        '迷っている二択に、長所と短所を一行ずつ書いてみましょう。',
        '窓辺の光を浴びながら5分だけ背伸びをしてみてください。',
        '今日うまく合わせた小さな工夫を自分で褒めてあげましょう。',
      ],
      epistemic: {
        traditional: '命理では乙（おつ）を陰木、しなやかに伸びる草花やつるの象徴として読んできました。',
        modern: '現代的には適応力や調和の感覚と、自分の軸を保つ練習の比喩として使えます。',
      },
    },
    zh: {
      hook: '像藤蔓与花草一样，遇风会弯却不容易折断，总能找到生长缝隙。',
      contexts: {
        work: '在协作、协调与连接人和语境的工作里很有优势。',
        relationship: '能细腻感知氛围，让相处变得自然柔和。',
        rest: '照顾植物、轻松散步或做点手工，会让身心慢慢放松。',
      },
      balance: {
        signal: '一直顺着别人调整，慢慢就忘了自己原本想要什么。',
        shadow: '越善解人意，越容易错过说“不”的时机而暗自疲惫。',
        reset: '如果不考虑别人的期待，今天你最想为自己选哪一件事？',
      },
      microActions: [
        '今天先按自己的喜好决定一件小事，比如午餐或歌单。',
        '对让人吃力的请求温和地说一句“这次不太方便”。',
        '收集一句让你心动的句子或一种喜欢的颜色。',
        '把犹豫的两个选项各写一行优缺点。',
        '在窗边晒5分钟太阳，轻轻伸展身体。',
        '肯定自己今天做得很好的一次灵活调整。',
      ],
      epistemic: {
        traditional: '传统命理中，乙为阴木，象征柔韧生机、善于借势的花草藤蔓。',
        modern: '现代视角下，它适合用来观察适应力、关系敏锐度与自我边界。',
      },
    },
    es: {
      hook: 'Como enredaderas y hierba que se doblan con el viento sin romperse.',
      contexts: {
        work: 'Sobresales colaborando, mediando y uniendo personas con tacto.',
        relationship: 'Lees el ambiente con suavidad y creas armonía sin forzar.',
        rest: 'Cuidar plantas, pasear o hacer algo manual te devuelve calma.',
      },
      balance: {
        signal: 'Adaptarte tanto difumina lo que tú querías elegir.',
        shadow: 'Tu empatía puede retrasar un «no» necesario hasta cansarte.',
        reset: 'Si nadie más opinara hoy, ¿qué elegirías primero para ti?',
      },
      microActions: [
        'Elige hoy una cosa pequeña—comida o música—solo por tu gusto.',
        'Prueba un «esta vez no puedo» amable y claro.',
        'Guarda una frase o un color que te inspire.',
        'Anota una ventaja y una contra de dos opciones abiertas.',
        'Estírate cinco minutos cerca de una ventana con luz.',
        'Reconócete un ajuste que manejaste bien hoy.',
      ],
      epistemic: {
        traditional: 'En Saju, Eul (乙) representa Madera Yin: flora flexible y resistente.',
        modern: 'Hoy refleja adaptabilidad y armonía unidas a límites propios.',
      },
    },
    fr: {
      hook: 'Comme des lianes souples qui plient sous le vent sans jamais se briser.',
      contexts: {
        work: 'Vous excellez dans la coopération, la médiation et les liens subtils.',
        relationship: 'Vous lisez l’ambiance avec finesse et créez de la douceur sans forcer.',
        rest: 'S’occuper de plantes, marcher doucement ou bricoler apaise votre rythme.',
      },
      balance: {
        signal: 'À force de vous adapter, vos propres envies deviennent floues.',
        shadow: 'Votre délicatesse retarde parfois un « non » utile.',
        reset: 'Sans tenir compte des attentes d’autrui, que choisiriez-vous aujourd’hui ?',
      },
      microActions: [
        'Choisissez une petite chose aujourd’hui uniquement selon votre envie.',
        'Exercez-vous à un « pas cette fois » doux mais clair.',
        'Gardez une phrase ou une couleur inspirante dans une note.',
        'Écrivez un pour et un contre pour deux options hésitantes.',
        'Étirez-vous cinq minutes près d’une fenêtre éclairée.',
        'Félicitez-vous pour une adaptation réussie aujourd’hui.',
      ],
      epistemic: {
        traditional: 'En Saju, Eul (乙) évoque le Bois Yin : plantes souples et persévérantes.',
        modern: 'C’est une métaphore d’adaptabilité équilibrée par l’affirmation de soi.',
      },
    },
  },
  BYEONG: {
    ko: {
      hook: '한낮의 태양처럼 숨김없이 환하고, 주변을 단숨에 깨우는 기질이에요.',
      contexts: {
        work: '브랜딩, 발표, 프로젝트 출범처럼 사람들의 시선을 모아 앞으로 밀어붙이는 무대에 잘 맞아요.',
        relationship: '솔직하고 뒤끝 없는 태도 덕분에 주변에 밝은 온기가 모여요.',
        rest: '낮에 바깥 빛을 쬐거나 신나게 웃을 수 있는 자리에서 금세 충전돼요.',
      },
      balance: {
        signal: '감정과 속도가 함께 치솟아 지치기 직전까지도 잘 못 느껴요.',
        shadow: '잠깐의 조급함이 평소 쌓아 둔 신뢰를 흔들 수 있어요.',
        reset: '지금 이 열기에서 한 가지 속도만 낮춘다면 무엇을 늦추고 싶나요?',
      },
      microActions: [
        '오늘 만나는 사람 중 한 명에게 진심 어린 인사를 먼저 건네 보세요.',
        '큰 결정을 내리기 전에는 하룻밤만 자고 다시 읽어 보세요.',
        '오후에 10분만 아무것도 안 하고 눈을 감아 보세요.',
        '감정이 뜨거울 때는 말보다 물 한 잔을 먼저 마셔 보세요.',
        '오늘 웃겼거나 기분 좋았던 순간을 하나 기록해 보세요.',
        '계획 세 개 중 지금 당장 빛낼 한 개만 골라 집중해 보세요.',
      ],
      epistemic: {
        traditional: '명리학에서는 병(丙)을 양화(陽火), 널리 비추는 태양의 빛으로 읽어 왔어요.',
        modern: '현대 관점에서는 표현력·활력과 에너지 페이싱을 점검하는 비유로 활용할 수 있어요.',
      },
    },
    en: {
      hook: 'Like the midday sun—open, vivid, and quick to warm an entire room.',
      contexts: {
        work: 'You shine in branding, speaking, and rallying momentum publicly.',
        relationship: 'Your openness and lack of grudges draw people into easy warmth.',
        rest: 'Daylight, laughter, and playful movement recharge you quickly.',
      },
      balance: {
        signal: 'Your pace and emotions spike together, masking exhaustion.',
        shadow: 'A brief burst of impatience can ripple through hard-earned trust.',
        reset: 'Which single gear could you downshift to keep your brightness steady?',
      },
      microActions: [
        'Offer a warm, unhurried greeting first to someone you meet today.',
        'Sleep on any big decision before giving your final answer.',
        'Close your eyes for 10 quiet minutes in the afternoon.',
        'Take a sip of water before replying when feeling fired up.',
        'Log one moment today that genuinely made you smile.',
        'Pick one of three plans to illuminate today and pause the other two.',
      ],
      epistemic: {
        traditional: 'In Saju tradition, Byeong (丙) represents Yang Fire—the radiant sun.',
        modern: 'Modern readers can see it as vivid expression paired with sustainable pacing.',
      },
    },
    ja: {
      hook: '真昼の太陽のように裏表がなく、場の空気をぱっと明るくする気質です。',
      contexts: {
        work: '発信やプレゼン、人の勢いを集めて前に進める舞台で輝きます。',
        relationship: '率直でさっぱりとした態度が、周囲に心地よい温かさを集めます。',
        rest: '日中に外の光を浴びたり、思いきり笑える時間で充電されます。',
      },
      balance: {
        signal: '勢いと感情が同時に上がり、限界ギリギリまで気づきにくくなります。',
        shadow: '少しの焦りが、せっかく築いた信頼を揺らすことがあります。',
        reset: 'この明るさを長く保つために、ひとつだけ速度を落とすなら何ですか？',
      },
      microActions: [
        '今日会う人に、自分から明るい挨拶を先にしてみましょう。',
        '大きな決断は一晩置いてから返事をしてみてください。',
        '午後に10分だけ目を閉じて静かに休んでみましょう。',
        '熱くなったら話す前に水をひと口飲んでみてください。',
        '今日思わず笑った瞬間をひとつメモに残しましょう。',
        '3つの予定のうち、今日一番力を注ぐひとつだけ選んでみましょう。',
      ],
      epistemic: {
        traditional: '命理では丙（へい）を陽火、広く照らす太陽の象徴として読んできました。',
        modern: '現代的には表現力や明るさとペース配分を振り返る比喩として使えます。',
      },
    },
    zh: {
      hook: '像正午的太阳一样坦率明亮，很快就能点亮整间屋子的气氛。',
      contexts: {
        work: '在品牌表达、演讲分享和带动团队士气时格外耀眼。',
        relationship: '直爽、不记仇的性格，让身边人容易感到轻松温暖。',
        rest: '白天晒晒太阳、开怀大笑，能量很快就会满格。',
      },
      balance: {
        signal: '情绪和节奏一起拉满时，往往快耗尽了才发现累。',
        shadow: '一时的急躁可能会影响平时积累的信任。',
        reset: '为了让这份光芒更持久，你愿意先调慢哪一件事的速度？',
      },
      microActions: [
        '今天先向遇到的一位朋友发出真诚的问候。',
        '重要的决定先睡一觉，明天再给出最终答复。',
        '下午留出10分钟闭眼安静休息。',
        '情绪上来时，先喝口水再开口说话。',
        '记下一个今天真正让你开心发笑的瞬间。',
        '从三件事里只挑一件今天全力点亮。',
      ],
      epistemic: {
        traditional: '传统命理中，丙为阳火，象征普照万物的太阳之光。',
        modern: '现代视角下，它适合用来观察表达力、热情与精力节奏。',
      },
    },
    es: {
      hook: 'Como el sol de mediodía: franco, luminoso y rápido para dar calor.',
      contexts: {
        work: 'Brillas presentando, comunicando y dando impulso visible.',
        relationship: 'Tu franqueza sin rencores atrae un ambiente cercano.',
        rest: 'La luz del día y una buena risa te devuelven energía pronto.',
      },
      balance: {
        signal: 'Cuando ritmo y emoción suben juntos, el cansancio pasa inadvertido.',
        shadow: 'Un arranque de prisa puede rozar la confianza construida.',
        reset: '¿Qué marcha bajarías un poco para mantener tu luz constante?',
      },
      microActions: [
        'Saluda primero con calidez a alguien hoy.',
        'Consulta con la almohada una decisión grande antes de responder.',
        'Cierra los ojos diez minutos tranquilos por la tarde.',
        'Bebe agua antes de contestar cuando sientas tensión.',
        'Apunta un momento del día que te hizo sonreír.',
        'Elige solo un proyecto de tres para enfocar hoy.',
      ],
      epistemic: {
        traditional: 'En Saju, Byeong (丙) simboliza Fuego Yang: el sol radiante.',
        modern: 'Hoy refleja expresividad y vigor junto al cuidado del ritmo.',
      },
    },
    fr: {
      hook: 'Comme le soleil de midi : franc, lumineux et prompt à réchauffer la pièce.',
      contexts: {
        work: 'Vous brillez quand il faut présenter, raconter et entraîner un collectif.',
        relationship: 'Votre franchise sans rancune attire une chaleur simple.',
        rest: 'La lumière du jour et un vrai fou rire vous rechargent vite.',
      },
      balance: {
        signal: 'Quand l’émotion et la vitesse montent ensemble, la fatigue passe inaperçue.',
        shadow: 'Une pointe d’impatience peut égratigner une confiance bâtie patiemment.',
        reset: 'Quelle seule allure baisseriez-vous pour garder votre éclat durable ?',
      },
      microActions: [
        'Adressez un bonjour chaleureux en premier aujourd’hui.',
        'Laissez passer une nuit avant de valider un grand choix.',
        'Fermez les yeux dix minutes au calme dans l’après-midi.',
        'Buvez une gorgée d’eau avant de répondre à chaud.',
        'Notez un moment qui vous a vraiment fait sourire aujourd’hui.',
        'Choisissez un seul projet sur trois à mettre en lumière aujourd’hui.',
      ],
      epistemic: {
        traditional: 'En Saju, Byeong (丙) symbolise le Feu Yang : le soleil rayonnant.',
        modern: 'C’est une métaphore moderne de rayonnement et de gestion du rythme.',
      },
    },
  },
  JEONG: {
    ko: {
      hook: '어둠 속에서 오래 빛나는 촛불처럼, 조용하지만 깊은 온기를 가진 기질이에요.',
      contexts: {
        work: '섬세한 분석, 글쓰기, 디자인, 상담처럼 깊이와 집중이 필요한 일에 강해요.',
        relationship: '많은 사람보다 진짜 마음이 통하는 소수와 깊게 연결돼요.',
        rest: '은은한 조명, 조용한 차 한 잔, 나만의 기록 시간에 마음이 가라앉아요.',
      },
      balance: {
        signal: '머릿속에서 같은 장면을 오래 되감다 보면 잠이 얕아져요.',
        shadow: '세심함이 지나치면 작은 말 한마디에도 상처가 길게 남아요.',
        reset: '지금 나를 무겁게 하는 생각 중 사실과 추측을 한 줄씩 나눠 볼까요?',
      },
      microActions: [
        '자기 전 머릿속 생각을 종이에 3줄만 덜어 내 보세요.',
        '완벽하게 다듬기 전의 초안 하나를 가볍게 저장해 보세요.',
        '따뜻한 조명을 켜고 10분간 조용히 차를 마셔 보세요.',
        '상대의 의도가 헷갈릴 때는 혼자 넘겨짚지 말고 한 번 물어보세요.',
        '오늘 내 집중을 가장 잘 지켜 준 환경을 기억해 두세요.',
        '스스로에게 "아직 충분히 다듬지 않아도 괜찮아"라고 말해 주세요.',
      ],
      epistemic: {
        traditional: '명리학에서는 정(丁)을 음화(陰火), 밤을 비추는 촛불과 등불로 읽어 왔어요.',
        modern: '현대 관점에서는 섬세한 집중력과 정서적 반추를 다스리는 비유로 볼 수 있어요.',
      },
    },
    en: {
      hook: 'Like a steady candle in the dark—quiet from afar, deeply warm up close.',
      contexts: {
        work: 'You excel at focused craft: writing, design, analysis, or counseling.',
        relationship: 'You prefer deep resonance with a few trusted people over wide crowds.',
        rest: 'Soft light, warm tea, and quiet journaling soothe your nervous system.',
      },
      balance: {
        signal: 'Replaying conversations on loop starts stealing rest and sleep.',
        shadow: 'Deep sensitivity can hold onto minor remarks longer than intended.',
        reset: 'Which part of this worry is fact, and which part is assumption?',
      },
      microActions: [
        'Offload three lines of looping thoughts onto paper before bed.',
        'Save an unpolished draft today without over-editing it.',
        'Enjoy warm tea under soft light for 10 quiet minutes.',
        'Ask gently once instead of guessing someone’s hidden intent.',
        'Notice one space or habit that best protected your focus today.',
        'Tell yourself, "Rough is fine for this version."',
      ],
      epistemic: {
        traditional: 'In Saju tradition, Jeong (丁) represents Yin Fire—a focused lantern or candle.',
        modern: 'Today it highlights depth of focus balanced against overthinking.',
      },
    },
    ja: {
      hook: '暗がりで静かに灯り続けるキャンドルのように、深く温かな気質です。',
      contexts: {
        work: '文章やデザイン、分析や相談など、細部への集中が必要な仕事に強いです。',
        relationship: '大勢より、心が通う少数の人と深くつながるのを大切にします。',
        rest: 'やわらかな照明と温かいお茶、静かなメモ時間で心が落ち着きます。',
      },
      balance: {
        signal: '同じ場面を頭の中で何度も巻き戻して、眠りが浅くなってきます。',
        shadow: '繊細な分、何気ないひと言が長く心に残りやすくなります。',
        reset: '今の不安のうち、事実と推測を一行ずつ分けてみましょうか？',
      },
      microActions: [
        '寝る前に考えごとを紙へ3行だけ書き出して手放しましょう。',
        'まだ荒い下書きでも今日はそのまま保存してみてください。',
        '照明を少し落として、10分だけ温かいお茶を飲みましょう。',
        '相手の真意に迷ったら、推測する前に一度やさしく聞いてみましょう。',
        '今日いちばん集中を守ってくれた環境を覚えておきましょう。',
        '自分に「まだ途中のままでも大丈夫」と声をかけてみてください。',
      ],
      epistemic: {
        traditional: '命理では丁（てい）を陰火、夜を照らす灯火やろうそくの象徴として読んできました。',
        modern: '現代的には深い集中力と考えすぎのバランスを映す比喩として使えます。',
      },
    },
    zh: {
      hook: '像暗夜里的烛光一样，看似柔和安静，却藏着持久而深邃的温度。',
      contexts: {
        work: '在写作、设计、分析与倾听等需要细腻专注的工作里很突出。',
        relationship: '比起热闹人群，更偏爱和少数懂你的人建立深厚连接。',
        rest: '柔和的灯光、一杯热茶和安静书写，能很快让心静下来。',
      },
      balance: {
        signal: '在脑海里反复回放同一句话，睡眠也跟着变浅。',
        shadow: '太敏感细腻时，一句无心的话也可能在心里停留很久。',
        reset: '此刻压在心里的想法里，哪一句是事实，哪一句只是猜测？',
      },
      microActions: [
        '睡前把脑子里打转的想法写三行在纸上。',
        '先保存一版不完美的草稿，不急着反复润色。',
        '开盏暖灯，安静喝10分钟热茶。',
        '拿不准对方意思时，先温和确认而不是自己猜。',
        '记下今天最能护住你专注力的环境。',
        '对自己说：“这一版先不完美也没关系。”',
      ],
      epistemic: {
        traditional: '传统命理中，丁为阴火，象征照亮黑夜的灯火与烛焰。',
        modern: '现代视角下，它适合用来观察专注深度与情绪反刍的平衡。',
      },
    },
    es: {
      hook: 'Como una vela encendida en la noche: discreta por fuera, cálida por dentro.',
      contexts: {
        work: 'Destacas en oficio fino: escribir, diseñar, analizar o acompañar.',
        relationship: 'Prefieres vínculos profundos con pocas personas de confianza.',
        rest: 'Luz suave, té caliente y escribir en calma te devuelven paz.',
      },
      balance: {
        signal: 'Repetir conversaciones en bucle empieza a quitar descanso.',
        shadow: 'Tanta sensibilidad hace que un detalle dure más de lo debido.',
        reset: '¿Qué parte de esta preocupación es hecho y qué parte suposición?',
      },
      microActions: [
        'Baja tres líneas de tus pensamientos al papel antes de dormir.',
        'Guarda hoy un borrador sin pulir demasiado.',
        'Toma un té caliente diez minutos con luz tenue.',
        'Pregunta con tacto en vez de adivinar intenciones.',
        'Anota el lugar que mejor cuidó tu concentración hoy.',
        'Dite: «Por ahora está bien que sea imperfecto».',
      ],
      epistemic: {
        traditional: 'En Saju, Jeong (丁) simboliza Fuego Yin: la llama de una vela.',
        modern: 'Hoy refleja profundidad de enfoque frente a darle demasiadas vueltas.',
      },
    },
    fr: {
      hook: 'Comme une bougie dans la nuit : calme en apparence, profondément chaleureuse.',
      contexts: {
        work: 'Vous excellez dans l’ouvrage fin : écriture, design, analyse ou écoute.',
        relationship: 'Vous préférez la profondeur avec quelques proches choisis.',
        rest: 'Lumière douce, thé chaud et carnet au calme apaisent votre rythme.',
      },
      balance: {
        signal: 'Rejouer une scène en boucle commence à troubler votre repos.',
        shadow: 'Une grande finesse retient parfois une remarque plus longtemps que prévu.',
        reset: 'Dans cette inquiétude, qu’est-ce qui relève du fait et de la supposition ?',
      },
      microActions: [
        'Déposez trois lignes de vos pensées sur papier avant de dormir.',
        'Enregistrez un brouillon brut sans tout retoucher.',
        'Buvez un thé chaud dix minutes sous une lumière douce.',
        'Posez une question simple plutôt que deviner l’intention.',
        'Notez le cadre qui a le mieux protégé votre concentration aujourd’hui.',
        'Dites-vous : « Cette version imparfaite suffit pour le moment. »',
      ],
      epistemic: {
        traditional: 'En Saju, Jeong (丁) symbolise le Feu Yin : la flamme d’une bougie.',
        modern: 'C’est une métaphore moderne de concentration fine face aux ruminations.',
      },
    },
  },
  MU: {
    ko: {
      hook: '쉬이 흔들리지 않는 큰 산처럼, 주변이 기대어 쉴 수 있는 무게감을 지녔어요.',
      contexts: {
        work: '신뢰가 핵심인 장기 프로젝트나 총괄·운영 역할에서 진가가 드러나요.',
        relationship: '말수가 많지 않아도 묵직한 의리로 믿음을 주는 사람이에요.',
        rest: '조용한 집, 든든한 한 끼, 규칙적인 주말 루틴에서 편안함을 느껴요.',
      },
      balance: {
        signal: '속마음을 잘 안 꺼내다 보니 가까운 사람도 답답함을 느껴요.',
        shadow: '한번 굳어진 생각은 바꾸는 데 시간이 오래 걸릴 수 있어요.',
        reset: '요즘 내가 말로 꺼내지 않은 작은 고마움이나 걱정은 무엇일까요?',
      },
      microActions: [
        '고마운 사람에게 이유 한 가지를 붙인 짧은 안부를 보내 보세요.',
        '익숙한 방식 대신 작은 변화 하나만 가볍게 받아들여 보세요.',
        '오늘 기분을 딱 단어 하나(예: 든든, 피곤, 잔잔)로 적어 보세요.',
        '무거운 결정은 혼자 품지 말고 믿을 만한 한 명과 나눠 보세요.',
        '저녁 식사 후 10분만 천천히 걸으며 어깨 무게를 내려 보세요.',
        '이번 주 꼭 지켜야 할 약속 하나와 비워 둘 시간 하나를 적어 보세요.',
      ],
      epistemic: {
        traditional: '명리학에서는 무(戊)를 양토(陽土), 듬직하고 넓은 큰 산의 상징으로 읽어 왔어요.',
        modern: '현대 관점에서는 신뢰성·지구력과 표현의 유연함을 살피는 비유로 볼 수 있어요.',
      },
    },
    en: {
      hook: 'Like a steady mountain—quietly solid, giving everyone around you room to lean.',
      contexts: {
        work: 'You shine in long-horizon roles built on trust, operations, and stewardship.',
        relationship: 'Few words, kept promises: your loyalty speaks loudest over time.',
        rest: 'A calm home, a hearty meal, and predictable weekends restore you deeply.',
      },
      balance: {
        signal: 'Holding thoughts inside leaves close ones guessing what you feel.',
        shadow: 'Once a view settles in, shifting course can feel unusually slow.',
        reset: 'What small thank-you or worry have you left unsaid lately?',
      },
      microActions: [
        'Send a brief check-in naming one specific thing you appreciate.',
        'Try one small variation instead of your default way today.',
        'Name your mood in one honest word today.',
        'Share one weighty decision with a trusted sounding board.',
        'Take a slow 10-minute walk after dinner to uncoil.',
        'Mark one firm promise and one open block on this week’s calendar.',
      ],
      epistemic: {
        traditional: 'In Saju tradition, Mu (戊) represents Yang Earth—a vast, steadfast mountain.',
        modern: 'Today it highlights dependability and endurance paired with openness.',
      },
    },
    ja: {
      hook: '簡単には揺らがない大きな山のように、周囲が安心して頼れる気質です。',
      contexts: {
        work: '信頼が要となる長期プロジェクトや管理・運営の場面で力を発揮します。',
        relationship: '口数が多くなくても、約束を守る誠実さで信頼を重ねます。',
        rest: '静かな自宅と温かい食事、落ち着いた週末リズムで回復します。',
      },
      balance: {
        signal: '本音を言葉にしないまま溜めると、身近な人も様子が分かりにくくなります。',
        shadow: '一度固めた考えを切り替えるのに時間がかかりがちです。',
        reset: '最近まだ言葉にしていない感謝や心配事はありますか？',
      },
      microActions: [
        '大切な人に理由をひとつ添えた短い感謝を送ってみましょう。',
        'いつものやり方に小さな変更をひとつだけ取り入れてみましょう。',
        '今日の気分を単語ひとつで書き留めてみてください。',
        '重い迷いはひとりで抱えず、信頼できる人に話してみましょう。',
        '夕食後に10分だけゆっくり歩いて肩の力を抜きましょう。',
        '今週守りたい約束をひとつと、余白の時間をひとつ決めてみましょう。',
      ],
      epistemic: {
        traditional: '命理では戊（ぼ）を陽土、揺るがぬ大きな山の象徴として読んできました。',
        modern: '現代的には信頼感や粘り強さと、表現の柔らかさを映す比喩として使えます。',
      },
    },
    zh: {
      hook: '像稳重的大山一样，让人一靠近就觉得踏实可依靠。',
      contexts: {
        work: '在重信任的长线项目、统筹和运营岗位上最有分量。',
        relationship: '话不多，但言出必行的可靠感最打动人。',
        rest: '安静的家、踏实的一餐和规律的周末节奏最能帮你充电。',
      },
      balance: {
        signal: '情绪一直闷在心里时，亲近的人也会摸不清你的真实想法。',
        shadow: '一旦形成固有看法，转身调整往往会慢一些。',
        reset: '最近有没有一句没说出口的小感谢或小担心？',
      },
      microActions: [
        '给在乎的人发一句带具体理由的简短问候。',
        '今天轻轻接受一个小变化，不急着按老路走。',
        '用一个词记录你此刻的真实心情。',
        '把沉重的选择和一个信任的人聊聊。',
        '晚饭后慢慢走10分钟，卸下肩膀的紧绷。',
        '在本周日程里写下一个要守住的约定和一段留白。',
      ],
      epistemic: {
        traditional: '传统命理中，戊为阳土，象征厚重包容的高山。',
        modern: '现代视角下，它适合用来观察可靠度、韧性与表达弹性。',
      },
    },
    es: {
      hook: 'Como una montaña firme: presencia serena en la que los demás pueden apoyarse.',
      contexts: {
        work: 'Brillas en proyectos largos basados en confianza y coordinación.',
        relationship: 'Pocas palabras y lealtad constante dicen más que grandes gestos.',
        rest: 'Casa tranquila, buena comida y un fin de semana estable te reparan.',
      },
      balance: {
        signal: 'Guardar todo por dentro deja a los tuyos sin saber qué sientes.',
        shadow: 'Cuando una postura se fija, cambiarla lleva más tiempo.',
        reset: '¿Qué pequeño gracias o inquietud llevas sin decir?',
      },
      microActions: [
        'Envía un saludo breve con un motivo concreto de gratitud.',
        'Acepta un cambio pequeño fuera de tu rutina habitual.',
        'Describe tu ánimo hoy con una sola palabra.',
        'Comparte una decisión pesada con alguien de confianza.',
        'Camina diez minutos despacio tras la cena.',
        'Agenda un compromiso firme y un hueco libre esta semana.',
      ],
      epistemic: {
        traditional: 'En Saju, Mu (戊) representa Tierra Yang: una montaña sólida.',
        modern: 'Hoy refleja constancia y confianza equilibradas con apertura.',
      },
    },
    fr: {
      hook: 'Comme une montagne solide : une présence calme sur laquelle on peut s’appuyer.',
      contexts: {
        work: 'Vous excellez dans les projets de long terme fondés sur la confiance.',
        relationship: 'Peu de mots, beaucoup de loyauté : votre constance rassure durablement.',
        rest: 'Un intérieur calme, un vrai repas et un rythme régulier vous ressourcent.',
      },
      balance: {
        signal: 'Tout garder à l’intérieur laisse parfois vos proches dans le flou.',
        shadow: 'Une fois ancrée, une opinion met plus de temps à évoluer.',
        reset: 'Quel petit merci ou souci n’avez-vous pas encore exprimé ?',
      },
      microActions: [
        'Envoyez un mot simple citant une raison précise de remercier.',
        'Testez un léger changement dans votre façon habituelle.',
        'Résumez votre humeur du jour en un seul mot.',
        'Partagez une décision lourde avec une personne fiable.',
        'Marchez dix minutes calmement après le dîner.',
        'Bloquez un engagement sûr et un créneau libre cette semaine.',
      ],
      epistemic: {
        traditional: 'En Saju, Mu (戊) évoque la Terre Yang : une montagne stable.',
        modern: 'C’est une métaphore moderne de fiabilité et de souplesse.',
      },
    },
  },
  GI: {
    ko: {
      hook: '작은 씨앗을 정성껏 키워 열매를 맺게 하는 비옥한 흙 같은 기질이에요.',
      contexts: {
        work: '디테일 챙기기, 실무 관리, 교육·케어처럼 손길이 쌓여 완성되는 일에 강해요.',
        relationship: '상대의 현실적인 필요를 먼저 챙겨 주는 따뜻한 실속파예요.',
        rest: '요리, 정리 정돈, 소소한 일상 돌봄 속에서 마음이 단정해져요.',
      },
      balance: {
        signal: '실속과 손익을 따지다 보면 마음이 좁아지거나 스스로를 피곤하게 해요.',
        shadow: '자꾸 남의 몫까지 챙기면 내 필요가 맨 뒤로 밀려요.',
        reset: '오늘 계산을 잠시 내려놓고 순수하게 베풀거나 쉴 수 있는 한 가지는 무엇일까요?',
      },
      microActions: [
        '오늘 내 몸과 기분을 챙기는 작은 보상 하나를 먼저 예약해 보세요.',
        '타인과의 일에서 "내가 다 해야지"를 한 가지 내려놓아 보세요.',
        '작은 지출이나 일정 계산을 10분만 멈추고 숨을 돌려 보세요.',
        '누군가의 작은 노력을 알아차려 진심으로 말해 주세요.',
        '좋아하는 간식이나 따뜻한 차로 오후를 부드럽게 끊어 가세요.',
        '오래된 물건 하나를 정리해 생활의 여백을 넓혀 보세요.',
      ],
      epistemic: {
        traditional: '명리학에서는 기(己)를 음토(陰土), 만물을 길러 내는 논밭의 흙으로 읽어 왔어요.',
        modern: '현대 관점에서는 실용성·돌봄 감각과 자기보호의 균형을 보는 비유로 활용할 수 있어요.',
      },
    },
    en: {
      hook: 'Like fertile garden soil that quietly tends small seeds into lasting harvests.',
      contexts: {
        work: 'You shine in practical care, detail-rich operations, teaching, and steady craft.',
        relationship: 'You notice practical needs early and show care through real actions.',
        rest: 'Cooking, tidying, and cozy everyday rituals restore your balance.',
      },
      balance: {
        signal: 'Tracking fairness and risk too tightly leaves your mind feeling cramped.',
        shadow: 'Caring for everyone’s needs quietly pushes yours to the bottom.',
        reset: 'What is one simple way to care for yourself first today?',
      },
      microActions: [
        'Schedule one tiny reward for your own energy first today.',
        'Let go of one task you feel pressured to do all by yourself.',
        'Pause mental bookkeeping for 10 minutes and breathe.',
        'Notice and praise someone’s quiet behind-the-scenes effort.',
        'Break the afternoon gently with warm tea or a favorite snack.',
        'Clear one small unused item to open breathing room.',
      ],
      epistemic: {
        traditional: 'In Saju tradition, Gi (己) represents Yin Earth—nurturing, fertile soil.',
        modern: 'Today it reflects practical care balanced with healthy self-priority.',
      },
    },
    ja: {
      hook: '小さな種を丁寧に育てて実りへ導く、豊かな土のような気質です。',
      contexts: {
        work: '細やかな実務管理や育成・ケアなど、積み重ねが効く仕事に強いです。',
        relationship: '相手の現実的な困りごとに早く気づき、行動で寄り添います。',
        rest: '料理やちょっとした片づけなど、日常を整える時間が安心につながります。',
      },
      balance: {
        signal: '損得やリスクを気にしすぎると、気持ちが少し窮屈になります。',
        shadow: '周りの分まで背負ううちに、自分のケアが後回しになりがちです。',
        reset: '今日、少しだけ計算を手放して自分をいたわれることは何ですか？',
      },
      microActions: [
        '今日いちばん先に、自分のための小さなご褒美を予定に入れましょう。',
        '「自分がやらなきゃ」と思っていることをひとつ手放しましょう。',
        '損得の計算を10分だけお休みして深呼吸してみてください。',
        '誰かの目立たない努力を言葉にして伝えてみましょう。',
        '温かいお茶や好きなおやつで午後にやさしい区切りを作りましょう。',
        '使っていない小物をひとつ片づけて余白を広げましょう。',
      ],
      epistemic: {
        traditional: '命理では己（き）を陰土、作物を育てる肥沃な土の象徴として読んできました。',
        modern: '現代的には実務力や思いやりと、自分を優先する境界線の比喩として使えます。',
      },
    },
    zh: {
      hook: '像肥沃的园土一样，耐心把小种子一步步培育成踏实的果实。',
      contexts: {
        work: '在细节管理、教学照护和务实落地的工作里特别靠谱。',
        relationship: '擅长看见对方的实际需求，用行动表达体贴。',
        rest: '做饭、收拾小物等温柔的日常仪式感能让人安心。',
      },
      balance: {
        signal: '把得失算得太细时，心里容易变得紧绷狭小。',
        shadow: '总是照顾别人，常常把自己排到最后一位。',
        reset: '今天哪一件小事可以先放下算计，单纯善待自己？',
      },
      microActions: [
        '先为自己安排一个小小的充电奖励。',
        '放下一件你觉得“只能自己来”的小事。',
        '暂停心里计较10分钟，安静呼吸几次。',
        '去肯定一位默默付出的人。',
        '用一杯热茶或小点心给下午留一段缓冲。',
        '清理一件闲置小物，腾出一点生活空间。',
      ],
      epistemic: {
        traditional: '传统命理中，己为阴土，象征孕育万物的沃土。',
        modern: '现代视角下，它适合用来观察务实照料力与自我照顾的平衡。',
      },
    },
    es: {
      hook: 'Como tierra fértil que cuida semillas pequeñas hasta verlas dar fruto.',
      contexts: {
        work: 'Destacas en gestión práctica, detalle, enseñanza y cuidado diario.',
        relationship: 'Detectas rápido lo que otros necesitan y ayudas con hechos.',
        rest: 'Cocinar, ordenar o cuidar lo cotidiano te devuelve serenidad.',
      },
      balance: {
        signal: 'Calcular demasiado riesgos y costes encoge la tranquilidad.',
        shadow: 'Atender siempre a los demás deja tus necesidades al final.',
        reset: '¿Cómo puedes cuidarte primero hoy sin culpas?',
      },
      microActions: [
        'Reserva hoy un pequeño premio solo para ti.',
        'Suelta una tarea que sientes que debes hacer tú solo.',
        'Deja diez minutos en pausa los cálculos mentales.',
        'Agradece el esfuerzo discreto de alguien cercano.',
        'Haz una pausa breve con algo caliente a media tarde.',
        'Retira un objeto sin uso para abrir espacio.',
      ],
      epistemic: {
        traditional: 'En Saju, Gi (己) simboliza Tierra Yin: suelo fértil y nutritivo.',
        modern: 'Hoy refleja cuidado práctico junto al autocuidado.',
      },
    },
    fr: {
      hook: 'Comme une terre fertile qui fait patiemment mûrir les petites graines.',
      contexts: {
        work: 'Vous excellez dans la gestion concrète, le soin du détail et la transmission.',
        relationship: 'Vous repérez vite les besoins réels et soutenez par des gestes.',
        rest: 'Cuisiner, ranger et soigner le quotidien vous rassure vite.',
      },
      balance: {
        signal: 'Trop calculer les risques et équilibres finit par crisper l’esprit.',
        shadow: 'À force d’aider tout le monde, vos propres besoins passent en dernier.',
        reset: 'Quelle petite attention pouvez-vous vous offrir en premier aujourd’hui ?',
      },
      microActions: [
        'Prévoyez une petite récompense pour vous dès aujourd’hui.',
        'Lâchez une tâche que vous pensez devoir tout faire seul.',
        'Mettez en pause vos calculs mentaux pendant dix minutes.',
        'Remerciez quelqu’un pour un effort discret.',
        'Coupez l’après-midi avec une boisson chaude.',
        'Triez un objet inutile pour aérer votre espace.',
      ],
      epistemic: {
        traditional: 'En Saju, Gi (己) évoque la Terre Yin : une terre nourricière.',
        modern: 'C’est une métaphore moderne de soin concret et d’équilibre personnel.',
      },
    },
  },
  GYEONG: {
    ko: {
      hook: '단단하게 벼려진 쇠처럼 결단이 빠르고, 의리와 원칙이 뚜렷한 기질이에요.',
      contexts: {
        work: '문제를 단칼에 정리하거나 기준을 세워 돌파하는 역할에서 강점이 살아나요.',
        relationship: '한 번 믿은 사람에게는 끝까지 의리를 지키는 믿음직한 편이에요.',
        rest: '땀이 나는 운동이나 시원한 산책으로 에너지를 털어 낼 때 개운해져요.',
      },
      balance: {
        signal: '틀린 부분이 바로 보여서 말투가 생각보다 단호해질 수 있어요.',
        shadow: '스스로에게도 엄격해 지친 기색을 잘 안 드러내려 해요.',
        reset: '정확한 지적을 하기 전에 먼저 건넬 공감 한 문장은 무엇일까요?',
      },
      microActions: [
        '피드백을 주기 전 상대가 잘한 점 하나를 먼저 말해 보세요.',
        '오늘 해결할 핵심 문제 단 하나만 먼저 끝내 보세요.',
        '15분 정도 몸을 움직여 머릿속 긴장을 풀어 보세요.',
        '사소한 실수는 "다음엔 바꾸면 돼"로 가볍게 넘겨 보세요.',
        '믿는 동료나 친구에게 솔직한 고마움을 한 문장 보내 보세요.',
        '결정을 미뤄 둔 일 하나를 깔끔하게 확정하거나 접어 보세요.',
      ],
      epistemic: {
        traditional: '명리학에서는 경(庚)을 양금(陽金), 단단한 쇠와 결단의 기운으로 읽어 왔어요.',
        modern: '현대 관점에서는 명확한 판단력·원칙과 말투의 온기를 조화시키는 비유로 볼 수 있어요.',
      },
    },
    en: {
      hook: 'Like forged iron—decisive, loyal, and built to cut straight to the point.',
      contexts: {
        work: 'You excel at clearing bottlenecks, enforcing standards, and pushing through.',
        relationship: 'Once someone earns your trust, your loyalty stays rock solid.',
        rest: 'A good workout or brisk outdoor movement clears mental tension fast.',
      },
      balance: {
        signal: 'Spotting flaws instantly makes feedback come out sharper than meant.',
        shadow: 'High self-discipline can hide your own exhaustion from view.',
        reset: 'What single sentence of empathy could go before your next correction?',
      },
      microActions: [
        'Name one thing someone did well before giving a critique.',
        'Resolve the single highest-leverage problem first today.',
        'Move your body for 15 minutes to release tension.',
        'Let one tiny mistake pass with "next time will be better."',
        'Send one honest line of thanks to a loyal friend or peer.',
        'Make a clean call on one lingering open decision.',
      ],
      epistemic: {
        traditional: 'In Saju tradition, Gyeong (庚) represents Yang Metal—strong iron and resolve.',
        modern: 'Today it reflects crisp judgment balanced with warmth in delivery.',
      },
    },
    ja: {
      hook: '鍛えられた鋼のように決断が早く、筋と義理を重んじる気質です。',
      contexts: {
        work: '問題の切り分けや基準づくり、突破力が要る場面で頼られます。',
        relationship: '一度信じた相手には長く誠実で、頼もしい味方になります。',
        rest: 'しっかり体を動かす運動や気持ちいい散歩で気分が晴れます。',
      },
      balance: {
        signal: '気になる点がすぐ目に入り、言葉が思ったより強くなりがちです。',
        shadow: '自分にも厳しく、疲れを表に出さずに溜め込みやすいです。',
        reset: '正しい指摘の前に、まず添えられる共感のひと言は何ですか？',
      },
      microActions: [
        '改善点を伝える前に、できている点をひとつ先に言葉にしましょう。',
        '今日片づける最重要の課題をひとつだけ決めて突破しましょう。',
        '15分だけ体を動かして頭の中の緊張をほどいてみてください。',
        '小さなミスは「次は整えよう」と軽く受け流してみましょう。',
        '信頼する仲間や友人に短い感謝を送ってみましょう。',
        '迷い続けていた選択を今日ひとつすっきり決めましょう。',
      ],
      epistemic: {
        traditional: '命理では庚（こう）を陽金、鍛えられた鋼と決断の象徴として読んできました。',
        modern: '現代的には明確な判断力と言葉の温かさの調和を映す比喩として使えます。',
      },
    },
    zh: {
      hook: '像淬炼过的钢铁一样果断干脆，重情义也有清晰原则。',
      contexts: {
        work: '擅长快速拆解难题、立住标准并利落推进。',
        relationship: '一旦认定是自己人，就会非常讲义气、值得信赖。',
        rest: '痛快出点汗或快步走一圈，情绪和压力很快就能清空。',
      },
      balance: {
        signal: '一眼看到问题时，语气容易比本意更直接锋利。',
        shadow: '对自己同样严格，累了也很少主动表现出来。',
        reset: '说出精准意见之前，先补哪一句肯定会让对方更容易听进去？',
      },
      microActions: [
        '提修改建议前，先肯定对方做得好的一点。',
        '今天优先攻克最核心的那一个问题。',
        '运动或快走15分钟，释放身体里的紧绷。',
        '遇到小失误时告诉自己“下次调好就行”。',
        '给一位靠谱的朋友发一句真诚的感谢。',
        '给一件拖着没定的事做个干脆的结论。',
      ],
      epistemic: {
        traditional: '传统命理中，庚为阳金，象征刚毅果决的金属与刀锋。',
        modern: '现代视角下，它适合用来观察决断力与沟通温度之间的平衡。',
      },
    },
    es: {
      hook: 'Como hierro forjado: decisión firme, lealtad clara y gusto por ir al grano.',
      contexts: {
        work: 'Destacas despejando bloqueos y poniendo orden con rapidez.',
        relationship: 'Cuando confías en alguien, tu lealtad se mantiene firme.',
        rest: 'Un entrenamiento o caminata intensa te limpia la mente rápido.',
      },
      balance: {
        signal: 'Ver los fallos al instante endurece el tono más de lo pensado.',
        shadow: 'Tu autodisciplina puede esconder tu propio cansancio.',
        reset: '¿Qué frase amable podría abrir tu próxima crítica?',
      },
      microActions: [
        'Señala un acierto antes de proponer una mejora.',
        'Resuelve hoy primero el problema más decisivo.',
        'Muévete 15 minutos para soltar tensión.',
        'Deja pasar un error menor con calma.',
        'Da las gracias a un amigo o colega leal.',
        'Toma hoy una decisión limpia sobre algo pendiente.',
      ],
      epistemic: {
        traditional: 'En Saju, Gyeong (庚) simboliza Metal Yang: hierro firme y decisión.',
        modern: 'Hoy refleja criterio claro unido a calidez al comunicar.',
      },
    },
    fr: {
      hook: 'Comme du fer forgé : décision nette, loyauté fidèle et goût de l’essentiel.',
      contexts: {
        work: 'Vous excellez pour débloquer une situation et poser un cadre clair.',
        relationship: 'Une fois votre confiance accordée, votre fidélité est solide.',
        rest: 'Un peu de sport ou une marche vive chasse vite la tension.',
      },
      balance: {
        signal: 'Repérer les défauts vite rend parfois le ton plus sec que voulu.',
        shadow: 'Votre exigence personnelle cache parfois votre fatigue.',
        reset: 'Quelle phrase bienveillante pourriez-vous dire avant une critique ?',
      },
      microActions: [
        'Saluez d’abord un point réussi avant de suggérer une amélioration.',
        'Réglez en premier le problème le plus important du jour.',
        'Bougez quinze minutes pour relâcher la pression.',
        'Laissez passer une petite erreur sans vous crisper.',
        'Remerciez sincèrement un proche ou collègue fidèle.',
        'Tranchez nettement une décision en suspens.',
      ],
      epistemic: {
        traditional: 'En Saju, Gyeong (庚) évoque le Métal Yang : fer forgé et résolution.',
        modern: 'C’est une métaphore moderne de clarté associée à la douceur du ton.',
      },
    },
  },
  SIN: {
    ko: {
      hook: '맑게 세공된 보석처럼 섬세한 안목과 깔끔한 완성도를 지닌 기질이에요.',
      contexts: {
        work: '품질 검수, 디자인, 기획, 브랜딩처럼 디테일이 결과를 가르는 일에 강해요.',
        relationship: '예의와 취향을 소중히 여기며, 나를 존중해 주는 관계에서 빛나요.',
        rest: '깨끗하게 정돈된 공간과 좋아하는 향, 음악 속에서 기분이 맑아져요.',
      },
      balance: {
        signal: '작은 어긋남이 계속 신경 쓰여 스스로를 몰아세우기 쉬워요.',
        shadow: '상처를 감추느라 말투가 차갑게 들릴 때가 있어요.',
        reset: '지금 이 디테일이 정말 핵심인지, 아니면 마음이 지쳐서 예민해진 건지 살펴볼까요?',
      },
      microActions: [
        '오늘은 결과물 80점 선에서 한 번 멈춰 박수를 쳐 주세요.',
        '내가 좋아하는 향이나 정리된 소품 하나로 기분을 환기해 보세요.',
        '마음이 까칠해질 때는 배고픔·수면·휴식부터 먼저 점검해 보세요.',
        '타인에게 아쉬웠던 점 대신 바라는 점 한 가지를 부드럽게 말해 보세요.',
        '휴대폰 사진첩에서 불필요한 스크린샷 10장을 비워 보세요.',
        '스스로에게 따뜻한 칭찬 한 문장을 적어 두세요.',
      ],
      epistemic: {
        traditional: '명리학에서는 신(辛)을 음금(陰金), 다듬어진 보석과 정교한 칼날로 읽어 왔어요.',
        modern: '현대 관점에서는 심미안·완성도와 완벽주의 피로를 함께 관리하는 비유로 볼 수 있어요.',
      },
    },
    en: {
      hook: 'Like a finely cut gem—sharp aesthetic sense and a love for crisp finishes.',
      contexts: {
        work: 'You shine where precision counts: design, editing, quality, and curation.',
        relationship: 'You value courtesy and mutual respect, glowing around thoughtful people.',
        rest: 'A clean space, a favorite scent, and calm music restore your clarity.',
      },
      balance: {
        signal: 'Tiny imperfections start pulling all your energy inward.',
        shadow: 'Guarding a tender heart can sometimes come across as cool distance.',
        reset: 'Does this detail truly matter, or am I simply tired right now?',
      },
      microActions: [
        'Stop at 80% today on one task and honor the finish.',
        'Refresh your mood with one scent, song, or tidy corner.',
        'Check hunger, sleep, and rest before judging your irritation.',
        'State one gentle wish instead of dwelling on a flaw.',
        'Delete 10 old screenshots for instant mental clarity.',
        'Write down one kind compliment for yourself.',
      ],
      epistemic: {
        traditional: 'In Saju tradition, Sin (辛) represents Yin Metal—a polished jewel.',
        modern: 'Today it highlights refined taste balanced against perfectionist fatigue.',
      },
    },
    ja: {
      hook: '丁寧に磨かれた宝石のように、繊細な美意識と仕上がりの美しさを持つ気質です。',
      contexts: {
        work: '品質確認やデザイン、編集など細部が光る仕事で本領を発揮します。',
        relationship: '礼儀や距離感を大切にし、尊重し合える関係で輝きます。',
        rest: '整った部屋と好きな香り、静かな音楽で気持ちが澄み渡ります。',
      },
      balance: {
        signal: '小さな乱れが気になりすぎて、自分を追い込みやすくなります。',
        shadow: '傷つかないよう守るうちに、言葉が冷たく届くことがあります。',
        reset: 'この細部は本当に重要ですか、それとも今少し疲れていますか？',
      },
      microActions: [
        '今日のひとつは80点で区切って、自分に拍手してみましょう。',
        '好きな香りや整えたコーナーで気分をリフレッシュしてみてください。',
        'トゲを感じたら、まず空腹や睡眠不足を確認してみましょう。',
        '不満ではなく「こうしてもらえると嬉しい」と伝えてみてください。',
        'スマホの不要なスクショを10枚だけ整理しましょう。',
        '自分にやさしい褒め言葉を一行書いてみてください。',
      ],
      epistemic: {
        traditional: '命理では辛（しん）を陰金、磨かれた宝石の象徴として読んできました。',
        modern: '現代的には審美眼や完成度と完璧主義の疲れを整える比喩として使えます。',
      },
    },
    zh: {
      hook: '像精工打磨的宝石一样，审美敏锐，讲究干净利落的完成度。',
      contexts: {
        work: '在设计、品控、编辑和策划等细节决定质感的工作里很出彩。',
        relationship: '重视礼貌与边界，在彼此尊重的关系里最舒展。',
        rest: '整洁的空间、喜欢的香氛和轻音乐能很快让你心清气爽。',
      },
      balance: {
        signal: '一点小瑕疵就让人忍不住反复打磨，把自己逼得太紧。',
        shadow: '想保护柔软的内心时，语气容易显得有点冷。',
        reset: '这个细节真的那么关键，还是我只是有点累了？',
      },
      microActions: [
        '今天挑一件事做到80分就停下来，夸夸自己。',
        '用喜欢的气味或整洁角落换个心情。',
        '感觉烦躁时，先检查是不是饿了或没睡好。',
        '把挑剔换成一句温和的“如果这样会更好”。',
        '删掉手机里10张无用的截图。',
        '给自己写一句真诚的鼓励。',
      ],
      epistemic: {
        traditional: '传统命理中，辛为阴金，象征闪耀精致的宝石。',
        modern: '现代视角下，它适合用来观察审美标准与完美主义疲劳之间的平衡。',
      },
    },
    es: {
      hook: 'Como una gema pulida: ojo fino y gusto natural por los acabados limpios.',
      contexts: {
        work: 'Brillas donde cuenta el detalle: diseño, edición, calidad o curaduría.',
        relationship: 'Valoras el respeto mutuo y la cortesía sincera.',
        rest: 'Un espacio ordenado, un aroma grato y música suave te aclaran rápido.',
      },
      balance: {
        signal: 'Los detalles mínimos empiezan a absorber demasiada energía.',
        shadow: 'Proteger tu sensibilidad puede sonar distante sin querer.',
        reset: '¿Importa tanto este detalle o simplemente estoy cansado?',
      },
      microActions: [
        'Detente hoy en el 80% de una tarea y celébralo.',
        'Renueva el ánimo con un aroma o un rincón ordenado.',
        'Revisa hambre y sueño antes de juzgar tu humor.',
        'Pide algo con suavidad en lugar de señalar el fallo.',
        'Borra diez capturas viejas del móvil.',
        'Escríbete un cumplido sincero hoy.',
      ],
      epistemic: {
        traditional: 'En Saju, Sin (辛) simboliza Metal Yin: una joya refinada.',
        modern: 'Hoy refleja buen gusto equilibrado frente al perfeccionismo.',
      },
    },
    fr: {
      hook: 'Comme un joyau poli : un regard précis et le goût des finitions soignées.',
      contexts: {
        work: 'Vous excellez là où le détail compte : design, édition, qualité.',
        relationship: 'Vous appréciez la délicatesse et le respect mutuel.',
        rest: 'Un lieu ordonné, un parfum doux et de la musique calme vous apaisent.',
      },
      balance: {
        signal: 'Les petits défauts finissent par consommer trop d’énergie.',
        shadow: 'Protéger un cœur sensible peut donner une impression de froideur.',
        reset: 'Ce détail est-il vraiment essentiel ou suis-je simplement fatigué ?',
      },
      microActions: [
        'Arrêtez-vous à 80 % sur une tâche aujourd’hui et félicitez-vous.',
        'Changez d’air avec un parfum agréable ou un coin rangé.',
        'Vérifiez faim et sommeil avant de juger votre agacement.',
        'Formulez un souhait doux plutôt qu’un reproche.',
        'Supprimez dix vieilles captures d’écran.',
        'Notez un compliment sincère pour vous-même.',
      ],
      epistemic: {
        traditional: 'En Saju, Sin (辛) évoque le Métal Yin : un bijou affiné.',
        modern: 'C’est une métaphore moderne d’exigence esthétique sans épuisement.',
      },
    },
  },
  IM: {
    ko: {
      hook: '막힘없이 넓게 흐르는 큰 바다처럼, 스케일과 유연한 지혜를 품은 기질이에요.',
      contexts: {
        work: '전략, 기획, 네트워크처럼 큰 그림을 그리고 판을 잇는 일에서 빛나요.',
        relationship: '유머와 열린 태도로 다양한 사람과 자연스럽게 어울려요.',
        rest: '새로운 동네를 걷거나 물가·여행처럼 시야가 바뀌는 휴식이 좋아요.',
      },
      balance: {
        signal: '흥미가 빠르게 옮겨 가 시작만 늘고 끝맺음이 흐려질 수 있어요.',
        shadow: '편안하게 웃으면서도 진짜 속내는 깊이 감추기 쉬워요.',
        reset: '지금 펼쳐 둔 관심사 중 먼저 매듭짓고 싶은 한 가지는 무엇일까요?',
      },
      microActions: [
        '열어 둔 브라우저 탭이나 일 중 세 개만 닫고 하나를 마무리해 보세요.',
        '가까운 사람에게 요즘 진짜 고민 한 줄만 꺼내 보세요.',
        '오늘 떠오른 아이디어를 한 곳에 모아 10분만 정리해 보세요.',
        '짧게라도 산책 코스를 바꿔 새로운 풍경을 봐 보세요.',
        '완료한 작은 일 하나에 체크 표시를 크게 남겨 보세요.',
        '물 한 잔 마시고 지금 당장 끝낼 20분 타이머를 켜 보세요.',
      ],
      epistemic: {
        traditional: '명리학에서는 임(壬)을 양수(陽水), 넓고 깊게 흐르는 바다의 상징으로 읽어 왔어요.',
        modern: '현대 관점에서는 창의적 사고·확장성과 실행 마무리를 조율하는 비유로 볼 수 있어요.',
      },
    },
    en: {
      hook: 'Like an open ocean—broad horizons, quick wit, and fluid wisdom.',
      contexts: {
        work: 'You shine in strategy, ideation, and connecting wide networks.',
        relationship: 'Humor and openness help you move comfortably across diverse circles.',
        rest: 'New neighborhoods, waterfront walks, or mini trips refresh your spirit.',
      },
      balance: {
        signal: 'Fast-moving curiosity leaves several exciting threads unfinished.',
        shadow: 'Easy smiles can hide what you are quietly carrying inside.',
        reset: 'Which single open thread would feel best to tie up first?',
      },
      microActions: [
        'Close three stray tabs and finish one small task right now.',
        'Share one real thought with someone you trust today.',
        'Gather today’s ideas into one note in 10 minutes.',
        'Take a slightly different route on a short walk.',
        'Check off one finished task visibly to build momentum.',
        'Set a 20-minute timer to finish one crisp piece of work.',
      ],
      epistemic: {
        traditional: 'In Saju tradition, Im (壬) represents Yang Water—the vast sea.',
        modern: 'Today it highlights big-picture flow balanced with follow-through.',
      },
    },
    ja: {
      hook: '広々と流れる海のように、発想のスケールとやわらかな知恵を持つ気質です。',
      contexts: {
        work: '戦略や企画、人脈づくりなど大きな絵を描く場面で力を発揮します。',
        relationship: 'ユーモアと懐の広さで、いろいろな人と自然になじみます。',
        rest: '知らない道を歩いたり水辺に出かけたり、景色が変わる休みが合います。',
      },
      balance: {
        signal: '興味が次々移って、始めたまま終わっていないことが増えます。',
        shadow: '明るく振る舞いながら、本音の深い部分を隠しがちです。',
        reset: '広げた関心のうち、まず結び目を付けたいひとつは何ですか？',
      },
      microActions: [
        '開いたままのタブを3つ閉じて、ひとつだけ終わらせてみましょう。',
        '信頼できる人に今の本音を一行だけ話してみてください。',
        '思いついたアイデアを10分でひとつのメモにまとめましょう。',
        '散歩のルートを少し変えて新しい景色を見てみましょう。',
        '終わった小さな仕事に大きなチェックを付けてみてください。',
        '20分タイマーをかけて、ひとつ仕上げてみましょう。',
      ],
      epistemic: {
        traditional: '命理では壬（じん）を陽水、果てしなく流れる大海の象徴として読んできました。',
        modern: '現代的には広がりのある発想と仕上げの習慣を整える比喩として使えます。',
      },
    },
    zh: {
      hook: '像辽阔流动的大海一样，胸怀宽广、点子多又懂得变通。',
      contexts: {
        work: '擅长战略、策划和连接不同圈层，看大局很有天赋。',
        relationship: '幽默又开放，很容易和各种不同性格的人聊到一起。',
        rest: '换个街区散步、看看水边，视野一变心情就敞亮了。',
      },
      balance: {
        signal: '兴趣转移太快，开了不少头却忘了慢慢收尾。',
        shadow: '平时轻松爱笑，但真正的心事往往藏得很深。',
        reset: '在展开的那么多想法里，你最想先给哪一件画上句号？',
      },
      microActions: [
        '关掉三个多余标签页，专心收尾一件小事。',
        '向信任的人轻轻说一句最近的真实想法。',
        '花10分钟把今天的灵感归档到同一处。',
        '散步时换一条小路，看看新风景。',
        '给已完成的小事狠狠打上一个勾。',
        '开一个20分钟计时器，只推进一件事。',
      ],
      epistemic: {
        traditional: '传统命理中，壬为阳水，象征奔流不息的大海与智慧。',
        modern: '现代视角下，它适合用来观察宏观视野与收尾能力之间的平衡。',
      },
    },
    es: {
      hook: 'Como un océano abierto: mirada amplia, ingenio rápido y sabiduría fluida.',
      contexts: {
        work: 'Brillas en estrategia, ideas grandes y conectar redes distintas.',
        relationship: 'Tu humor y apertura te acercan fácilmente a gente variada.',
        rest: 'Cambiar de paisaje o caminar cerca del agua te renueva rápido.',
      },
      balance: {
        signal: 'La curiosidad rápida deja varias puertas abiertas sin cerrar.',
        shadow: 'Una sonrisa fácil a veces oculta lo que llevas por dentro.',
        reset: '¿Qué único hilo abierto te daría alivio cerrar primero?',
      },
      microActions: [
        'Cierra tres pestañas y termina una tarea pequeña ahora.',
        'Comparte una inquietud real con alguien de confianza.',
        'Reúne tus ideas del día en una sola nota.',
        'Cambia ligeramente tu ruta de paseo.',
        'Marca bien visible algo que ya lograste hoy.',
        'Pon 20 minutos de reloj para rematar un solo pendiente.',
      ],
      epistemic: {
        traditional: 'En Saju, Im (壬) simboliza Agua Yang: el gran océano.',
        modern: 'Hoy refleja amplitud mental equilibrada con cierre práctico.',
      },
    },
    fr: {
      hook: 'Comme un vaste océan : esprit large, humour agile et sagesse fluide.',
      contexts: {
        work: 'Vous excellez en stratégie, idées d’ensemble et mise en réseau.',
        relationship: 'Votre ouverture vous permet d’échanger avec des profils très variés.',
        rest: 'Changer d’horizon ou marcher près de l’eau vous ressource vite.',
      },
      balance: {
        signal: 'Votre curiosité rapide laisse parfois trop de pistes ouvertes.',
        shadow: 'Un sourire léger peut masquer ce que vous portez vraiment.',
        reset: 'Quel seul fil ouvert vous ferait du bien de boucler d’abord ?',
      },
      microActions: [
        'Fermez trois onglets superflus et terminez une petite tâche.',
        'Partagez une pensée sincère avec un proche de confiance.',
        'Regroupez vos idées du jour dans une seule note.',
        'Changez un peu d’itinéraire lors de votre marche.',
        'Cochez clairement une chose terminée aujourd’hui.',
        'Lancez un minuteur de 20 minutes pour finir un seul point.',
      ],
      epistemic: {
        traditional: 'En Saju, Im (壬) évoque l’Eau Yang : l’océan vaste.',
        modern: 'C’est une métaphore moderne d’ouverture associée à la capacité de conclure.',
      },
    },
  },
  GYE: {
    ko: {
      hook: '고요히 땅을 적시는 비와 이슬처럼, 흐름을 먼저 읽어 내는 섬세한 기질이에요.',
      contexts: {
        work: '리서치, 분석, 기획, 콘텐츠처럼 작은 단서를 엮어 통찰을 찾는 일에 강해요.',
        relationship: '말하지 않아도 분위기를 빠르게 알아채고 조용히 배려해 줘요.',
        rest: '비 오는 소리, 조용한 밤, 가벼운 글쓰기처럼 고요한 시간에 힘이 돌아와요.',
      },
      balance: {
        signal: '상상과 걱정이 길어져 작은 결정에도 에너지가 많이 들어요.',
        shadow: '마음이 여려질수록 속내를 더 닫아 혼자 앓기 쉬워요.',
        reset: '확신을 기다리는 대신 오늘 가볍게 실험해 볼 작은 선택은 무엇일까요?',
      },
      microActions: [
        '고민 하나를 "오늘 해 볼 5분 실험"으로 바꿔 보세요.',
        '잠들기 전 걱정 한 줄과 괜찮았던 한 줄을 나란히 적어 보세요.',
        '조용히 차를 마시며 5분간 아무 판단 없이 쉬어 보세요.',
        '가까운 사람에게 "잠깐 얘기 들어 줄 수 있어?"라고 먼저 청해 보세요.',
        '머릿속 상상이 복잡해지면 몸을 움직여 가볍게 걸어 보세요.',
        '오늘 내 직감이 잘 맞았던 작은 순간을 하나 기억해 두세요.',
      ],
      epistemic: {
        traditional: '명리학에서는 계(癸)를 음수(陰水), 만물을 적시는 비와 이슬로 읽어 왔어요.',
        modern: '현대 관점에서는 통찰력·감수성과 실행의 가벼움을 함께 키우는 비유로 볼 수 있어요.',
      },
    },
    en: {
      hook: 'Like quiet rain and morning dew—sensing subtle shifts before others notice.',
      contexts: {
        work: 'You excel at research, analysis, writing, and piecing subtle clues together.',
        relationship: 'You notice quiet moods early and care gently without fanfare.',
        rest: 'Rain sounds, quiet nights, and light journaling gently refill your tank.',
      },
      balance: {
        signal: 'Imagination drifts into worry, making small choices feel draining.',
        shadow: 'When feeling tender, it is tempting to withdraw and handle it alone.',
        reset: 'What tiny, low-risk choice can you test today instead of waiting?',
      },
      microActions: [
        'Turn one worry into a 5-minute experiment today.',
        'Write one worry and one okay moment side by side before sleep.',
        'Sit quietly with tea for five judgment-free minutes.',
        'Ask a trusted friend, "Could you listen for two minutes?"',
        'Take a short walk when thoughts start tangling.',
        'Recall one small moment today where your intuition served you well.',
      ],
      epistemic: {
        traditional: 'In Saju tradition, Gye (癸) represents Yin Water—nourishing rain and dew.',
        modern: 'Today it reflects keen intuition balanced with light, brave action.',
      },
    },
    ja: {
      hook: '静かに大地を潤す雨や露のように、小さな変化を先に感じ取る気質です。',
      contexts: {
        work: '調査や分析、企画や文章など、細かな手がかりをつなぐ仕事に強いです。',
        relationship: '言葉にされない気分にも気づき、そっと寄り添います。',
        rest: '雨音や静かな夜、軽いメモ時間で心が穏やかに満たされます。',
      },
      balance: {
        signal: '想像や心配が広がって、小さな選択でも疲れやすくなります。',
        shadow: '気持ちが繊細なときほど、ひとりで抱えて閉じこもりがちです。',
        reset: '確信を待つ代わりに、今日軽く試せる小さな一歩は何ですか？',
      },
      microActions: [
        '悩みをひとつ「5分だけ試す実験」に変えてみてください。',
        '寝る前に心配なことと良かったことを一行ずつ並べてみましょう。',
        '静かにお茶を飲みながら5分だけ何も評価せず休んでみましょう。',
        '信頼できる人に「少しだけ話聞いてもらえる？」と頼ってみましょう。',
        '頭が複雑になったら、短く歩いて気分を切り替えてみてください。',
        '今日、直感がうまく働いた小さな瞬間をひとつ覚えておきましょう。',
      ],
      epistemic: {
        traditional: '命理では癸（き）を陰水、大地を潤す雨や露の象徴として読んできました。',
        modern: '現代的には洞察力や感受性と、軽やかな行動力の調和を映す比喩として使えます。',
      },
    },
    zh: {
      hook: '像润物无声的雨露一样，总能先一步察觉空气里的细微变化。',
      contexts: {
        work: '擅长研究、分析与写作，把零散线索连成清晰洞察。',
        relationship: '没说出口的情绪你也能察觉，并悄悄给予温柔照顾。',
        rest: '雨声、安静的夜晚和随手记录，能让你慢慢恢复元气。',
      },
      balance: {
        signal: '想得太远太细时，连很小的决定都让人觉得消耗。',
        shadow: '心软疲惫时，容易把自己关起来独自消化。',
        reset: '不急着等十足把握，今天能先试哪一个小选择？',
      },
      microActions: [
        '把一个纠结改成“今天先试5分钟的小实验”。',
        '睡前并排写下一件担心和一件还不错的小事。',
        '安静喝杯茶，给自己5分钟不做任何评判。',
        '主动问信任的人：“方便听我说两分钟吗？”',
        '脑海里缠成一团时，出门轻轻走几分钟。',
        '记住今天一次直觉很准的小瞬间。',
      ],
      epistemic: {
        traditional: '传统命理中，癸为阴水，象征滋润万物的雨露。',
        modern: '现代视角下，它适合用来观察敏锐洞察与轻盈行动之间的平衡。',
      },
    },
    es: {
      hook: 'Como lluvia suave y rocío: percibes cambios sutiles antes que nadie.',
      contexts: {
        work: 'Brillas investigando, analizando y uniendo pistas pequeñas.',
        relationship: 'Notas rápido cómo se sienten los demás y acompañas en calma.',
        rest: 'El sonido de la lluvia, la noche tranquila y escribir te recargan.',
      },
      balance: {
        signal: 'La imaginación deriva en duda y cansa hasta decidir cosas simples.',
        shadow: 'Cuando te sientes vulnerable, cuesta pedir apoyo.',
        reset: '¿Qué elección pequeña puedes probar hoy sin esperar certezas?',
      },
      microActions: [
        'Convierte una duda en un experimento de 5 minutos hoy.',
        'Anota una preocupación y un buen momento antes de dormir.',
        'Toma té en silencio cinco minutos sin juzgarte.',
        'Pide a un amigo cercano dos minutos para escucharte.',
        'Sal a caminar un poco si tus pensamientos se enredan.',
        'Recuerda un instante de hoy en que acertó tu intuición.',
      ],
      epistemic: {
        traditional: 'En Saju, Gye (癸) simboliza Agua Yin: lluvia y rocío.',
        modern: 'Hoy refleja intuición fina unida a pequeños pasos valientes.',
      },
    },
    fr: {
      hook: 'Comme une pluie douce et la rosée : vous sentez les nuances avant les autres.',
      contexts: {
        work: 'Vous excellez en recherche, analyse et écriture de fond.',
        relationship: 'Vous percevez vite les humeurs discrètes et soutenez sans bruit.',
        rest: 'Le bruit de la pluie, le calme du soir et l’écriture vous ressourcent.',
      },
      balance: {
        signal: 'L’imagination glisse vers le doute et fatigue les petites décisions.',
        shadow: 'Quand le cœur est sensible, on a tendance à se replier seul.',
        reset: 'Quel petit choix simple pouvez-vous tester aujourd’hui sans certitude totale ?',
      },
      microActions: [
        'Transformez un doute en essai de 5 minutes aujourd’hui.',
        'Écrivez un souci et un moment doux côte à côte avant de dormir.',
        'Buvez un thé cinq minutes sans aucun jugement.',
        'Demandez à un proche deux minutes d’écoute simple.',
        'Marchez quelques minutes si vos idées s’emmêlent.',
        'Retenez un petit moment où votre intuition a vu juste aujourd’hui.',
      ],
      epistemic: {
        traditional: 'En Saju, Gye (癸) évoque l’Eau Yin : la pluie et la rosée.',
        modern: 'C’est une métaphore moderne d’intuition fine et d’action légère.',
      },
    },
  },
};
