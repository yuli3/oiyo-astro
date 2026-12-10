/**
 * 사주 결과의 재미 요소 두 가지.
 *
 * 1. 비어 있는(또는 가장 적은) 오행의 "이럴 때 있죠?" 카드.
 *    2026-12-10 세운이 더쿠 화제 글(오행이 없을 때 특징, 조회 7만·댓글 450)을 보고 요청했다.
 *    그 글은 구조(오행별 특징 묶음)만 참고했고 문장은 모두 새로 썼다.
 * 2. "AI에 붙여 넣기(매운맛)" 프롬프트.
 *    2026-11 커뮤니티에서 유행한 HARD ROAST 사주 프롬프트(원작자 미상)에서 착안해 새로 쓴
 *    「OIYO 사주 매운맛 v1」이다. 원문과 달리 AI에게 간지 계산을 시키지 않는다 —
 *    AI가 직접 계산하면 월주를 자주 틀려서(절기 기준을 놓침) 계산은 OIYO 만세력이 한 값을 넘긴다.
 *
 * 오락용이다. 진단·예언 문구(건강·사망·이혼 단정, 날짜 예언)는 넣지 않는다.
 */
import type { Locale } from '../i18n';

export type FunElement = 'Wood' | 'Fire' | 'Earth' | 'Metal' | 'Water';

export interface MissingElementCard {
  /** 이 기운이 상징하는 것, 한 줄 */
  means: string;
  /** "이럴 때 있죠?" 3개 */
  traits: [string, string, string];
  /** 한 줄 매운맛 */
  roast: string;
  /** 생활 속 보완 한 가지 */
  tip: string;
}

type CardSet = Record<FunElement, MissingElementCard>;

export const FUN_COPY: Record<Locale, {
  title: string;
  titleScarce: string;
  intro: string;
  introScarce: string;
  traitsLabel: string;
  roastLabel: string;
  tipLabel: string;
  disclaimer: string;
  aiButton: string;
  aiCopied: string;
  aiHint: string;
}> = {
  ko: {
    title: '비어 있는 기운, 이럴 때 있죠?',
    titleScarce: '가장 적은 기운, 이럴 때 있죠?',
    intro: '내 사주에 없는 오행이 생활에서 어떻게 보일 수 있는지 재미로 풀어 봤어요.',
    introScarce: '비어 있는 오행은 없어요. 그래서 가장 적은 기운으로 재미 삼아 풀어 봤어요.',
    traitsLabel: '이럴 때 있죠?',
    roastLabel: '한 줄 매운맛',
    tipLabel: '채우는 습관',
    disclaimer: '재미로 보는 이야기예요. 사주는 과학적으로 검증된 성격 검사나 미래 예측이 아니에요.',
    aiButton: 'AI에게 매운맛으로 물어보기 (복사)',
    aiCopied: '복사했어요! AI 채팅창에 붙여 넣으세요',
    aiHint: 'ChatGPT·Claude·Gemini에 붙여 넣으면 돼요. 사주 계산은 OIYO가 이미 했으니 AI는 해석만 해요.',
  },
  en: {
    title: 'Your missing element: sound familiar?',
    titleScarce: 'Your weakest element: sound familiar?',
    intro: 'A playful look at how an element absent from your chart might show up in daily life.',
    introScarce: 'No element is completely missing, so here is a playful look at your weakest one.',
    traitsLabel: 'Sound familiar?',
    roastLabel: 'One-line roast',
    tipLabel: 'Habit to fill it',
    disclaimer: 'Just for fun. Saju is not a scientifically validated personality test or a prediction of the future.',
    aiButton: 'Ask AI in roast mode (copy)',
    aiCopied: 'Copied! Paste it into your AI chat',
    aiHint: 'Paste into ChatGPT, Claude or Gemini. OIYO already calculated your pillars, so the AI only interprets.',
  },
  ja: {
    title: 'ない五行、こんなことありませんか？',
    titleScarce: 'いちばん少ない五行、こんなことありませんか？',
    intro: '命式にない五行が日常でどう表れるかを、遊び心で読んでみました。',
    introScarce: 'ない五行はありません。いちばん少ない五行で遊び心で読んでみました。',
    traitsLabel: 'こんなことありませんか？',
    roastLabel: 'ひとことツッコミ',
    tipLabel: '補う習慣',
    disclaimer: '楽しむための読み物です。四柱推命は科学的に検証された性格検査や未来予測ではありません。',
    aiButton: 'AIに辛口で聞く（コピー）',
    aiCopied: 'コピーしました！AIのチャットに貼り付けてください',
    aiHint: 'ChatGPT・Claude・Geminiに貼り付けてください。命式はOIYOが計算済みなので、AIは解釈だけします。',
  },
  zh: {
    title: '缺少的五行，你是不是这样？',
    titleScarce: '最弱的五行，你是不是这样？',
    intro: '用轻松的方式看看命盘里缺少的五行在生活中可能怎样表现。',
    introScarce: '你的命盘不缺五行，所以用最弱的那一行来轻松看看。',
    traitsLabel: '你是不是这样？',
    roastLabel: '一句毒舌',
    tipLabel: '补足的小习惯',
    disclaimer: '仅供娱乐。八字不是经过科学验证的性格测试，也不能预测未来。',
    aiButton: '让AI毒舌解读（复制）',
    aiCopied: '已复制！粘贴到AI聊天框',
    aiHint: '粘贴到 ChatGPT、Claude 或 Gemini。OIYO 已经排好八字，AI 只负责解读。',
  },
  fr: {
    title: 'Votre élément absent : ça vous parle ?',
    titleScarce: 'Votre élément le plus faible : ça vous parle ?',
    intro: 'Un regard ludique sur la façon dont un élément absent de votre thème peut se voir au quotidien.',
    introScarce: 'Aucun élément ne manque, voici donc un regard ludique sur le plus faible.',
    traitsLabel: 'Ça vous parle ?',
    roastLabel: 'La pique du jour',
    tipLabel: 'Habitude pour le compléter',
    disclaimer: "Pour le plaisir. Le Saju n'est ni un test de personnalité validé scientifiquement ni une prédiction de l'avenir.",
    aiButton: "Demander à l'IA en mode piquant (copier)",
    aiCopied: 'Copié ! Collez-le dans votre chat IA',
    aiHint: "Collez-le dans ChatGPT, Claude ou Gemini. OIYO a déjà calculé vos piliers, l'IA ne fait qu'interpréter.",
  },
  es: {
    title: 'Tu elemento ausente: ¿te suena?',
    titleScarce: 'Tu elemento más débil: ¿te suena?',
    intro: 'Una mirada divertida a cómo un elemento ausente en tu carta puede notarse en el día a día.',
    introScarce: 'No te falta ningún elemento, así que miramos con humor el más débil.',
    traitsLabel: '¿Te suena?',
    roastLabel: 'Pulla del día',
    tipLabel: 'Hábito para completarlo',
    disclaimer: 'Solo por diversión. El Saju no es un test de personalidad validado científicamente ni predice el futuro.',
    aiButton: 'Preguntar a la IA en modo picante (copiar)',
    aiCopied: '¡Copiado! Pégalo en tu chat de IA',
    aiHint: 'Pégalo en ChatGPT, Claude o Gemini. OIYO ya calculó tus pilares; la IA solo interpreta.',
  },
};

const KO: CardSet = {
  Wood: {
    means: '시작하고 뻗어 나가는 기운',
    traits: ['시작 버튼이 유난히 무거워요.', '남의 계획에는 훈수를 잘 두는데 내 계획표는 백지예요.', '배우고 싶은 것은 장바구니에만 쌓여 있어요.'],
    roast: '씨앗은 한 봉지인데 물은 한 번도 안 줬어요.',
    tip: '10분이면 끝나는 첫 단계만 정하고 바로 해 보기.',
  },
  Fire: {
    means: '드러내고 표현하는 기운',
    traits: ['속으로는 신나는데 얼굴은 무표정이에요.', '칭찬을 받으면 "아 네…"로 대화가 끝나요.', '발표 전날 대본만 세 번 고쳐요.'],
    roast: '마음은 불꽃놀이인데 표정은 정전이에요.',
    tip: '하루 한 번, 지금 기분을 말로 꺼내 보기.',
  },
  Earth: {
    means: '중심을 잡고 품어 주는 기운',
    traits: ['계획이 자주 이사를 가요.', '남의 고민은 끝까지 들어 주는데 내 루틴은 흔들려요.', '약속 장소 정하기가 제일 어려워요.'],
    roast: '중심 잡으라고 했더니 중심을 매번 옮겨 다녀요.',
    tip: '같은 시간에 하는 고정 루틴 하나 만들기.',
  },
  Metal: {
    means: '결단하고 끊어 내는 기운',
    traits: ['거절을 못 해서 일정표가 남의 일로 차요.', '버릴 물건을 따로 모아 두는 상자가 있어요.', '점심 메뉴도 투표로 정하고 싶어요.'],
    roast: '가위가 없어서 매듭을 전부 안고 다녀요.',
    tip: '하루 한 번 "이번엔 안 할게요" 말해 보기.',
  },
  Water: {
    means: '생각하고 쉬어 가는 기운',
    traits: ['휴가에도 할 일 목록을 챙겨 가요.', '일단 하고 나서 밤에 복기해요.', '감정이 조용히 끓다가 한 번에 넘쳐요.'],
    roast: '엔진은 좋은데 냉각수가 없어요.',
    tip: '일정표에 "아무것도 안 하는 시간"을 적어 두기.',
  },
};

const EN: CardSet = {
  Wood: {
    means: 'the energy of starting and growing',
    traits: ['The start button feels unusually heavy.', "You coach everyone else's plans while yours stays blank.", 'Things you want to learn live in a shopping cart.'],
    roast: 'A whole bag of seeds, never watered once.',
    tip: 'Pick a first step that takes ten minutes and do it now.',
  },
  Fire: {
    means: 'the energy of showing and expressing',
    traits: ['Excited inside, blank face outside.', 'A compliment ends the conversation with "oh, thanks…".', 'You rewrite the script three times the night before.'],
    roast: 'Fireworks in the heart, power cut on the face.',
    tip: 'Once a day, say out loud how you feel right now.',
  },
  Earth: {
    means: 'the energy of grounding and holding',
    traits: ['Your plans keep moving house.', "You hear out everyone's worries but your own routine wobbles.", 'Choosing where to meet is the hardest part.'],
    roast: 'Told to find your center, you keep relocating it.',
    tip: 'Make one fixed routine at the same time every day.',
  },
  Metal: {
    means: 'the energy of deciding and cutting',
    traits: ["You can't say no, so your calendar fills with other people's tasks.", 'You keep a box of things you plan to throw away.', 'Even lunch feels like it needs a vote.'],
    roast: 'No scissors, so you carry every knot around.',
    tip: 'Once a day, say "not this time".',
  },
  Water: {
    means: 'the energy of reflecting and resting',
    traits: ['You pack a to-do list for your vacation.', 'Act first, replay it all at night.', 'Feelings simmer quietly, then boil over at once.'],
    roast: 'Great engine, no coolant.',
    tip: 'Write "time for nothing" into your calendar.',
  },
};

const JA: CardSet = {
  Wood: {
    means: '始めて伸びていく気',
    traits: ['始めるボタンがやけに重い。', '人の計画には口を出すのに、自分の予定表は白紙。', '学びたいことはカートに入ったまま。'],
    roast: '種は一袋あるのに、水は一度もあげていない。',
    tip: '10分で終わる最初の一歩だけ決めて、すぐやる。',
  },
  Fire: {
    means: '表に出して表現する気',
    traits: ['心はワクワク、顔は無表情。', '褒められると「あ、はい…」で会話が終わる。', '発表の前夜に原稿を三回直す。'],
    roast: '心は花火大会、顔は停電中。',
    tip: '一日一回、今の気分を言葉にしてみる。',
  },
  Earth: {
    means: '中心を保ち包み込む気',
    traits: ['計画がよく引っ越す。', '人の悩みは最後まで聞くのに、自分のルーティンは揺れる。', '待ち合わせ場所を決めるのがいちばん難しい。'],
    roast: '中心を取れと言われて、中心ごと引っ越している。',
    tip: '毎日同じ時間にする習慣をひとつ作る。',
  },
  Metal: {
    means: '決断して断ち切る気',
    traits: ['断れなくて予定表が人の用事で埋まる。', '捨てる予定の物を入れる箱がある。', 'ランチも多数決で決めたい。'],
    roast: 'ハサミがないので、結び目を全部抱えて歩いている。',
    tip: '一日一回「今回はやめておきます」と言ってみる。',
  },
  Water: {
    means: '考えて休む気',
    traits: ['休暇にもToDoリストを持っていく。', 'まず動いて、夜にひとり反省会。', '気持ちが静かに煮えて、一気にあふれる。'],
    roast: 'エンジンは立派、冷却水がない。',
    tip: '予定表に「何もしない時間」を書いておく。',
  },
};

const ZH: CardSet = {
  Wood: {
    means: '开始与生长的能量',
    traits: ['“开始”按钮总是特别沉。', '对别人的计划指点江山，自己的计划表却一片空白。', '想学的东西都躺在购物车里。'],
    roast: '种子有一整袋，却一次也没浇过水。',
    tip: '定一个十分钟就能完成的第一步，马上去做。',
  },
  Fire: {
    means: '展现与表达的能量',
    traits: ['心里很兴奋，脸上没表情。', '被夸奖时一句“啊，好…”就把天聊死了。', '演讲前一晚把稿子改了三遍。'],
    roast: '心里在放烟花，脸上在停电。',
    tip: '每天一次，把此刻的心情说出来。',
  },
  Earth: {
    means: '稳住中心、包容万物的能量',
    traits: ['计划总是在搬家。', '别人的烦恼能听到最后，自己的作息却总被打乱。', '最难的是决定在哪里见面。'],
    roast: '让你找中心，你却把中心搬来搬去。',
    tip: '每天固定时间做一件小事。',
  },
  Metal: {
    means: '决断与割舍的能量',
    traits: ['不会拒绝，日程表被别人的事塞满。', '有一个专门放“准备扔掉”的东西的箱子。', '连午饭都想投票决定。'],
    roast: '没有剪刀，于是把所有结都抱在身上。',
    tip: '每天说一次“这次就不了”。',
  },
  Water: {
    means: '思考与休息的能量',
    traits: ['度假也带着待办清单。', '先做了再说，晚上一个人复盘。', '情绪默默地煮着，然后一下子溢出来。'],
    roast: '发动机很好，可惜没有冷却液。',
    tip: '在日程表里写上“什么都不做的时间”。',
  },
};

const FR: CardSet = {
  Wood: {
    means: "l'énergie de commencer et de grandir",
    traits: ['Le bouton « commencer » vous paraît très lourd.', 'Vous conseillez les projets des autres, votre agenda reste vide.', 'Ce que vous voulez apprendre dort dans un panier.'],
    roast: 'Un sac entier de graines, jamais arrosées.',
    tip: 'Choisissez une première étape de dix minutes et faites-la tout de suite.',
  },
  Fire: {
    means: "l'énergie de se montrer et de s'exprimer",
    traits: ['Ravi à l’intérieur, visage impassible.', 'Un compliment et la conversation finit sur « ah, merci… ».', 'Vous réécrivez votre texte trois fois la veille.'],
    roast: "Feu d'artifice dans le cœur, panne de courant sur le visage.",
    tip: 'Une fois par jour, dites à voix haute ce que vous ressentez.',
  },
  Earth: {
    means: "l'énergie d'ancrer et d'accueillir",
    traits: ['Vos projets déménagent souvent.', 'Vous écoutez les soucis des autres, mais votre routine vacille.', 'Choisir le lieu du rendez-vous est le plus dur.'],
    roast: 'On vous dit de trouver votre centre, vous le déménagez sans cesse.',
    tip: 'Créez une routine fixe, à la même heure chaque jour.',
  },
  Metal: {
    means: "l'énergie de décider et de trancher",
    traits: ['Vous ne savez pas dire non : votre agenda se remplit des tâches des autres.', 'Vous gardez une boîte d’objets « à jeter ».', 'Même le déjeuner mériterait un vote.'],
    roast: 'Pas de ciseaux, alors vous portez tous les nœuds.',
    tip: 'Une fois par jour, dites « pas cette fois ».',
  },
  Water: {
    means: "l'énergie de réfléchir et de se reposer",
    traits: ['Vous partez en vacances avec une liste de tâches.', 'Vous agissez d’abord, puis vous repassez tout le soir.', 'Les émotions mijotent en silence puis débordent d’un coup.'],
    roast: 'Un bon moteur, mais pas de liquide de refroidissement.',
    tip: 'Inscrivez « temps pour rien » dans votre agenda.',
  },
};

const ES: CardSet = {
  Wood: {
    means: 'la energía de empezar y crecer',
    traits: ['El botón de "empezar" pesa muchísimo.', 'Aconsejas los planes de otros y tu agenda sigue en blanco.', 'Lo que quieres aprender vive en un carrito de compra.'],
    roast: 'Una bolsa entera de semillas, nunca regadas.',
    tip: 'Elige un primer paso de diez minutos y hazlo ya.',
  },
  Fire: {
    means: 'la energía de mostrarse y expresarse',
    traits: ['Emocionado por dentro, cara de póker por fuera.', 'Un elogio y la charla acaba en "ah, gracias…".', 'Reescribes el guion tres veces la noche anterior.'],
    roast: 'Fuegos artificiales en el corazón, apagón en la cara.',
    tip: 'Una vez al día, di en voz alta cómo te sientes.',
  },
  Earth: {
    means: 'la energía de centrarse y acoger',
    traits: ['Tus planes se mudan a menudo.', 'Escuchas los problemas de todos, pero tu rutina se tambalea.', 'Lo más difícil es decidir dónde quedar.'],
    roast: 'Te piden encontrar tu centro y lo cambias de casa cada vez.',
    tip: 'Crea una rutina fija a la misma hora cada día.',
  },
  Metal: {
    means: 'la energía de decidir y cortar',
    traits: ['No sabes decir que no y tu agenda se llena de tareas ajenas.', 'Tienes una caja de cosas "para tirar".', 'Hasta el almuerzo parece necesitar votación.'],
    roast: 'Sin tijeras, cargas con todos los nudos.',
    tip: 'Una vez al día, di "esta vez no".',
  },
  Water: {
    means: 'la energía de reflexionar y descansar',
    traits: ['Te llevas una lista de tareas de vacaciones.', 'Primero actúas y por la noche lo repasas todo.', 'Las emociones hierven en silencio y luego se desbordan de golpe.'],
    roast: 'Buen motor, sin refrigerante.',
    tip: 'Apunta "tiempo para nada" en tu agenda.',
  },
};

export const MISSING_ELEMENT_CARDS: Record<Locale, CardSet> = { ko: KO, en: EN, ja: JA, zh: ZH, fr: FR, es: ES };

/**
 * 어떤 오행 카드를 보여 줄지. 비어 있는 오행이 있으면 그것들을, 없으면 가장 적은 오행 하나를.
 */
export function pickFunElements(
  missing: readonly string[],
  scarce: readonly string[],
): { elements: FunElement[]; scarceOnly: boolean } {
  const valid = (e: string): e is FunElement => ['Wood', 'Fire', 'Earth', 'Metal', 'Water'].includes(e);
  const m = missing.filter(valid);
  if (m.length > 0) return { elements: m, scarceOnly: false };
  const s = scarce.filter(valid).slice(0, 1);
  return { elements: s, scarceOnly: true };
}

export interface RoastPillar { label: string; ganzhi: string }

const PROMPT_LANG: Record<Locale, string> = {
  ko: '한국어', en: 'English', ja: '日本語', zh: '简体中文', fr: 'français', es: 'español',
};

/**
 * 「OIYO 사주 매운맛 v1」 프롬프트에 계산된 원국을 채워 돌려준다.
 * ko는 한국어 원문, 나머지 로케일은 영어 원문 + 답변 언어 지정.
 * 정본 텍스트: 프로젝트 파일 prompts-2026-12-10/oiyo-saju-maeunmat-v1.md, 노션 「프롬프트 라이브러리」.
 */
export function buildSajuRoastPrompt(opts: {
  locale: Locale;
  pillars: RoastPillar[];
  hourKnown: boolean;
  elementCounts: Record<FunElement, number>;
  elementLabels: Record<FunElement, string>;
  pageUrl: string;
}): string {
  const { locale, pillars, hourKnown, elementCounts, elementLabels, pageUrl } = opts;
  const order: FunElement[] = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];
  const counts = order.map((e) => `${elementLabels[e]} ${elementCounts[e] ?? 0}`).join(' · ');

  if (locale === 'ko') {
    const lines = pillars.map((p) => `- ${p.label}: ${p.ganzhi}`);
    if (!hourKnown) lines.push('- 시주: 미상');
    return [
      '너는 명리학 체계를 잘 아는 사주 해석가야. 오늘은 듣기 좋은 말 대신 근거 있는 매운맛으로 말해 줘.',
      '',
      '## 지킬 것',
      '1. 계산은 하지 마. 아래 [내 원국]의 네 기둥과 오행 숫자만 써. 비어 있거나 이상해 보이면 해석하지 말고 무엇이 빠졌는지만 물어봐.',
      '2. 모든 지적은 원국의 어느 글자 때문인지 먼저 말하고, 그다음 행동 패턴, 마지막에 한 줄 독설 순서로 써.',
      '3. 누구에게나 맞는 말(바넘 효과)은 빼. 근거가 약하면 "가설"이라고 붙여.',
      '4. 인신공격, 외모·건강·질병·사망·이혼 같은 단정, 특정 날짜의 사건 예언은 하지 마.',
      '5. 학파마다 다르게 보는 지점(신강·신약, 용신, 신살)은 "이렇게도 본다"를 한 줄 같이 적어.',
      '6. 책이나 웹 자료를 읽은 척 인용하지 마.',
      '',
      '## 순서',
      '1. 한 줄 요약  2. 구조(일간·월지·많은/없는 오행·신강신약 근거)  3. 팩폭 5개(근거→행동→독설)  4. 돈과 일  5. 관계(실수 3·고칠 습관 1)  6. 살리는 법 5개  7. 최종 한 방',
      '각 항목 끝에 해석 일관성(높음·보통·낮음)을 붙여. 확률이 아니라 명리 체계 안의 일관성이야.',
      '',
      '## [내 원국] (OIYO 만세력 계산, 절기 기준·한국 표준시)',
      ...lines,
      `- 오행 개수: ${counts}`,
      '- 특히 궁금한 것: ',
      '',
      `재미로 보는 오락용 해석이야. 계산: ${pageUrl}`,
    ].join('\n');
  }

  const lines = pillars.map((p) => `- ${p.label}: ${p.ganzhi}`);
  if (!hourKnown) lines.push('- Hour pillar: unknown');
  return [
    'You are a saju (Korean Four Pillars) interpreter who knows the classical system well. Today, skip the flattery and give me a roast that is backed by the chart.',
    '',
    '## Rules',
    '1. Do not calculate anything. Use only the pillars and element counts in [My chart] below. If something is missing or looks wrong, ask about it instead of interpreting.',
    '2. For every point, name the characters in the chart that cause it, then the behaviour pattern, then a one-line roast.',
    '3. No Barnum statements that fit everyone. Mark weak points as "hypothesis".',
    '4. No personal attacks, no claims about looks, health, illness, death or divorce, and no predictions of events on specific dates.',
    '5. Where schools disagree (strong/weak day master, useful god, special stars), add one line on the other view.',
    '6. Do not pretend to quote books or websites.',
    '',
    '## Order',
    '1. One-line summary  2. Structure  3. Five roasts (reason → behaviour → roast)  4. Money and work  5. Relationships (3 mistakes, 1 habit to fix)  6. Five practical moves  7. Final one-liner',
    'End each section with interpretive consistency (high / medium / low) within the system, not a probability.',
    '',
    '## [My chart] (calculated by OIYO, solar-term based, Korea Standard Time)',
    ...lines,
    `- Element counts: ${counts}`,
    '- What I want to know most: ',
    '',
    `Answer in ${PROMPT_LANG[locale]}. This is entertainment, not a scientific reading. Calculated at: ${pageUrl}`,
  ].join('\n');
}
