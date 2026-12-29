import type { Locale } from "../../i18n";
import type { WeaveTensionPair } from "./assessment-weave";

export interface TensionCopyEntry {
  title: string;
  summary: string;
  balanceTip: string;
  coachingQuestions: readonly string[];
}

/**
 * 합성해석 v2 긴장 패턴 6쌍 × 6개 언어 문구 (AI 호출 0회).
 * coachingQuestions 는 src/lib/fortune/rotation.ts 의 pickCycled 와 연결해
 * 최소 4주기 동안 중복 없이 돌려 보여 준다.
 */
export const TENSION_COPY: Record<WeaveTensionPair, Record<Locale, TensionCopyEntry>> = {
  "drive-connection": {
    ko: {
      title: "추진력과 관계 조율의 리듬",
      summary: "목표를 향해 빠르게 밀고 가는 힘과, 주변 사람의 마음을 살피는 힘이 함께 살아 있어요.",
      balanceTip: "결정이 급할수록 결론을 말하기 전에 한 문장만 상대의 입장을 먼저 물어보세요.",
      coachingQuestions: [
        "지금 속도를 높이는 것이 관계에도 괜찮은가요?",
        "오늘 한 사람에게만 결과보다 과정을 먼저 물어본다면 누구일까요?",
        "내가 양보하기 싫은 기준 하나와 유연해질 수 있는 부분 하나는 무엇인가요?",
        "성과를 챙기면서도 지치지 않는 나만의 대화 속도는 어느 정도인가요?",
      ],
    },
    en: {
      title: "Momentum Meets Care",
      summary: "You carry both a push to move things forward and a real sensitivity to the people around you.",
      balanceTip: "When moving fast, pause to ask one question about how others feel before announcing a decision.",
      coachingQuestions: [
        "Is moving faster right now still fair to the people involved?",
        "Who could benefit from hearing you ask about their process before the outcome?",
        "Which standard matters most to keep, and where can you stay flexible?",
        "What pace lets you hit goals without draining your relationships?",
      ],
    },
    ja: {
      title: "推進力と調和のリズム",
      summary: "目標へ前に進める力と、周りの気持ちを気にかける優しさが両方生きています。",
      balanceTip: "急いでいるときほど、結論の前に一言だけ相手の立場を聞いてみましょう。",
      coachingQuestions: [
        "今のスピードで進むことは、周りの人にとっても無理がありませんか？",
        "今日、結果より先に気持ちを聞いてみたい人は誰ですか？",
        "譲りたくない基準をひとつ、柔らかくできる部分をひとつ挙げると何ですか？",
        "成果を出しながら関係も守れる、自分にちょうどいいペースはどれくらいですか？",
      ],
    },
    zh: {
      title: "推进力与关系的节奏",
      summary: "你同时拥有向前冲的动力，以及照顾身边人感受的细腻。",
      balanceTip: "节奏很快时，先问一句对方的想法，再说出自己的决定。",
      coachingQuestions: [
        "现在的速度对身边的人来说还舒适吗？",
        "今天如果想先关心过程而不是结果，你会问谁？",
        "哪一条原则你想守住，哪一部分可以更灵活一点？",
        "什么样的节奏既能完成目标，又不消耗彼此的信任？",
      ],
    },
    es: {
      title: "Impulso y cuidado",
      summary: "Combinas ganas de avanzar rápido con una sensibilidad real hacia las personas que te rodean.",
      balanceTip: "Cuando tengas prisa, haz una pregunta sobre cómo se siente el otro antes de cerrar la decisión.",
      coachingQuestions: [
        "¿Avanzar rápido ahora sigue siendo justo para quienes participan?",
        "¿A quién podrías escuchar hoy antes de hablar de resultados?",
        "¿Qué estándar quieres mantener y en qué punto puedes ser flexible?",
        "¿Qué ritmo te permite lograr metas sin desgastar tus vínculos?",
      ],
    },
    fr: {
      title: "Élan et attention aux autres",
      summary: "Vous portez à la fois une force pour avancer vite et une vraie écoute envers votre entourage.",
      balanceTip: "Quand tout s’accélère, posez une question sur le ressenti de l’autre avant d’annoncer votre choix.",
      coachingQuestions: [
        "Accélérer maintenant reste-t-il confortable pour les personnes concernées ?",
        "À qui pourriez-vous demander comment il vit le processus avant le résultat ?",
        "Quel repère voulez-vous garder, et où pouvez-vous rester souple ?",
        "Quel rythme vous permet d’avancer sans abîmer vos relations ?",
      ],
    },
  },
  "drive-curiosity": {
    ko: {
      title: "빠른 실행과 깊은 탐색의 리듬",
      summary: "당장 시작해 결과를 내고 싶은 마음과, 충분히 파고들어 이해하고 싶은 마음이 나란히 있어요.",
      balanceTip: "탐색 시간을 먼저 정해 두고, 시간이 차면 작은 실험 하나만 바로 실행해 보세요.",
      coachingQuestions: [
        "지금 필요한 건 더 많은 정보일까요, 아니면 작은 시도 하나일까요?",
        "30분 안에 끝낼 수 있는 가장 가벼운 실험은 무엇인가요?",
        "이 일에서 '충분히 알았다'고 볼 기준은 어디까지인가요?",
        "속도를 늦추더라도 꼭 확인하고 싶은 핵심 질문은 무엇인가요?",
      ],
    },
    en: {
      title: "Action Meets Exploration",
      summary: "Part of you wants to ship now, while another part wants to dig deeper and understand fully.",
      balanceTip: "Time-box your research first, then run one small experiment as soon as the timer ends.",
      coachingQuestions: [
        "Do you need more information right now, or one small test?",
        "What is the lightest experiment you can finish in 30 minutes?",
        "What would count as knowing 'enough' to take the next step?",
        "Which single question is still worth slowing down to verify?",
      ],
    },
    ja: {
      title: "行動と探究のリズム",
      summary: "すぐ動いて形にしたい気持ちと、じっくり深掘りして理解したい気持ちが並んでいます。",
      balanceTip: "調べる時間を先に決めて、終わったら小さな実験をひとつだけ試してみましょう。",
      coachingQuestions: [
        "今必要なのは新しい情報ですか、それとも小さな一歩ですか？",
        "30分以内で終わるいちばん軽い実験は何ですか？",
        "次へ進むために「十分知った」と言えるラインはどこですか？",
        "少し減速してでも確かめたい問いは何ですか？",
      ],
    },
    zh: {
      title: "行动与探索的节奏",
      summary: "你一边想立刻动手做出成果，一边又想把事情研究透彻。",
      balanceTip: "先给调研设定一个时间上限，时间一到就先做一个小实验。",
      coachingQuestions: [
        "现在更需要的是更多信息，还是一次小尝试？",
        "30分钟内能完成的最小实验是什么？",
        "达到什么程度就算“足够了解”可以迈出下一步？",
        "即使放慢一点速度，也最值得确认的关键问题是什么？",
      ],
    },
    es: {
      title: "Acción y curiosidad",
      summary: "Una parte de ti quiere lanzar ya y otra prefiere explorar a fondo antes de decidir.",
      balanceTip: "Pon un límite de tiempo a tu búsqueda y lanza una prueba pequeña en cuanto suene el reloj.",
      coachingQuestions: [
        "¿Ahora mismo necesitas más datos o una prueba pequeña?",
        "¿Cuál es el experimento más ligero que puedes terminar en 30 minutos?",
        "¿Qué te bastaría saber para dar el siguiente paso?",
        "¿Qué única pregunta sí merece bajar el ritmo para comprobarla?",
      ],
    },
    fr: {
      title: "Action et curiosité",
      summary: "Une part de vous veut avancer tout de suite, tandis qu’une autre aime creuser avant d’agir.",
      balanceTip: "Limitez votre temps de recherche puis lancez un petit test dès que le minuteur s’arrête.",
      coachingQuestions: [
        "Avez-vous surtout besoin de plus d’infos ou d’un petit essai ?",
        "Quelle expérience simple pouvez-vous boucler en 30 minutes ?",
        "À partir de quand considérez-vous en savoir « assez » pour avancer ?",
        "Quelle question mérite vraiment de ralentir un peu ?",
      ],
    },
  },
  "drive-structure": {
    ko: {
      title: "추진력과 안정된 틀의 리듬",
      summary: "앞장서서 변화를 만들고 싶은 마음과, 안전하고 탄탄한 기준을 지키고 싶은 마음이 함께 있어요.",
      balanceTip: "지켜야 할 핵심 규칙 2가지만 고정하고, 나머지는 유연하게 움직여 보세요.",
      coachingQuestions: [
        "이번 일에서 절대 무너지면 안 되는 안전장치는 무엇인가요?",
        "반대로 지금 나를 지나치게 묶고 있는 관성은 무엇인가요?",
        "작은 범위에서 먼저 시도해 본 뒤 넓힐 수 있는 방법은 없을까요?",
        "안정을 지키면서도 성장감을 느끼려면 어떤 목표가 알맞을까요?",
      ],
    },
    en: {
      title: "Drive Meets Stability",
      summary: "You balance a strong desire to push forward with an equally real respect for solid foundations.",
      balanceTip: "Lock down only the two rules that truly protect you, and keep everything else flexible.",
      coachingQuestions: [
        "Which safeguard truly must not break in this situation?",
        "Which habit or rule might be holding you back unnecessarily?",
        "How could you pilot this safely on a smaller scale first?",
        "What goal feels bold enough to energize you yet safe enough to sustain?",
      ],
    },
    ja: {
      title: "推進力と安定のリズム",
      summary: "前に進んで変化を作りたい気持ちと、確かな土台を守りたい気持ちが共存しています。",
      balanceTip: "守るべきルールを2つだけ決めて、それ以外は柔らかく動かしてみましょう。",
      coachingQuestions: [
        "今回、絶対に外せない安心材料は何ですか？",
        "反対に、今の自分を縛りすぎているルールはありませんか？",
        "まず小さい範囲で試してから広げる方法はありますか？",
        "安心感と前進の両方を味わえる目標はどんなものですか？",
      ],
    },
    zh: {
      title: "冲劲与稳固的节奏",
      summary: "你既想主动推动变化，也很在意脚下的基础是否稳妥。",
      balanceTip: "只固定最关键的两条规则，其余部分留出弹性空间。",
      coachingQuestions: [
        "这件事里绝对不能松动的底线是什么？",
        "反过来，哪条习惯其实正在不必要地束缚你？",
        "能不能先在小范围试跑，确认稳妥后再放大？",
        "什么样的目标既有推进感，又不会让你失去安全感？",
      ],
    },
    es: {
      title: "Impulso y estabilidad",
      summary: "Equilibras las ganas de impulsar cambios con el deseo de mantener bases firmes y seguras.",
      balanceTip: "Fija solo dos reglas clave para protegerte y deja el resto abierto a ajustes.",
      coachingQuestions: [
        "¿Qué red de seguridad no puede fallar en esta decisión?",
        "¿Qué norma o costumbre te está frenando más de lo necesario?",
        "¿Cómo podrías probar esto en pequeño antes de ampliarlo?",
        "¿Qué meta te motiva sin robarte tranquilidad?",
      ],
    },
    fr: {
      title: "Élan et stabilité",
      summary: "Vous conciliez l’envie de faire bouger les lignes avec le besoin de garder des bases solides.",
      balanceTip: "Gardez seulement deux règles essentielles pour vous protéger et laissez le reste souple.",
      coachingQuestions: [
        "Quel garde-fou doit absolument rester intact ici ?",
        "Quelle habitude vous freine peut-être sans vraie nécessité ?",
        "Comment tester cette idée en plus petit avant de l’étendre ?",
        "Quel objectif vous stimule tout en restant rassurant ?",
      ],
    },
  },
  "connection-curiosity": {
    ko: {
      title: "따뜻한 교감과 혼자만의 탐구",
      summary: "사람과 연결되며 에너지를 나누는 면과, 혼자 깊이 생각하며 몰입하는 면을 모두 가지고 있어요.",
      balanceTip: "일주일에 한 번은 대화 없이 온전히 내 관심사만 파고드는 시간을 먼저 확보해 보세요.",
      coachingQuestions: [
        "요즘 내 에너지를 채워 주는 건 사람과의 대화인가요, 혼자만의 몰입인가요?",
        "생각을 정리한 뒤 나누면 훨씬 편안해지는 주제가 있나요?",
        "나만의 속도를 지키면서도 소중한 사람과 연결되는 작은 방법은 무엇일까요?",
        "이번 주 일정에서 '나 혼자 쓰는 시간'을 어디에 넣어 볼까요?",
      ],
    },
    en: {
      title: "Warmth Meets Solitude",
      summary: "You genuinely value connecting with others, and you also need quiet space to explore ideas deeply.",
      balanceTip: "Protect one uninterrupted block each week solely for your own curiosity before sharing outward.",
      coachingQuestions: [
        "What restores you more right now: shared conversation or solo deep focus?",
        "Is there an idea you want to digest alone before talking it through?",
        "What small ritual keeps you connected without giving up your own pace?",
        "Where on this week’s calendar can you reserve quiet thinking time?",
      ],
    },
    ja: {
      title: "つながりと探究のリズム",
      summary: "人との温かな交流と、ひとりで深く考える時間の両方を大切にするバランスを持っています。",
      balanceTip: "週に一度は誰にも邪魔されず、自分の興味だけに没頭する時間を先に確保してみましょう。",
      coachingQuestions: [
        "今のエネルギーを回復させるのは会話ですか、それともひとりの集中時間ですか？",
        "まず自分で整理してから話したいテーマはありますか？",
        "自分のペースを守りながら大切な人とつながる小さな工夫は何ですか？",
        "今週の予定の中で、ひとりの思考時間をどこに入れられますか？",
      ],
    },
    zh: {
      title: "连接与独处的节奏",
      summary: "你既享受与人真诚交流，也需要安静独处来深入思考。",
      balanceTip: "每周提前留出一段不被打扰的时间，专门用来探索自己的兴趣。",
      coachingQuestions: [
        "这段时间更能给你充电的，是聊天还是独自专注？",
        "有没有什么想法更适合先自己理清再分享？",
        "如何在守住自己节奏的同时，和重要的人保持轻盈联系？",
        "这周的日程里，哪一块可以留给安静思考？",
      ],
    },
    es: {
      title: "Conexión y exploración",
      summary: "Disfrutas conectar de verdad con otras personas y también necesitas espacio propio para pensar a fondo.",
      balanceTip: "Reserva un bloque fijo a la semana solo para tu curiosidad, antes de compartir hacia fuera.",
      coachingQuestions: [
        "¿Ahora te recarga más una buena charla o concentrarte a solas?",
        "¿Qué idea te apetece madurar en silencio antes de contarla?",
        "¿Qué gesto pequeño te mantiene cerca de los demás sin perder tu ritmo?",
        "¿Dónde puedes guardar tiempo tranquilo en tu agenda de esta semana?",
      ],
    },
    fr: {
      title: "Lien et exploration",
      summary: "Vous aimez créer du lien tout en ayant besoin de calme pour approfondir vos idées.",
      balanceTip: "Bloquez chaque semaine un moment sans interruption dédié à votre curiosité.",
      coachingQuestions: [
        "Qu’est-ce qui vous ressource le plus en ce moment : échanger ou réfléchir seul ?",
        "Y a-t-il une idée que vous voulez mûrir avant de la partager ?",
        "Quel petit rituel préserve le lien sans bousculer votre rythme ?",
        "Où pouvez-vous réserver un temps calme cette semaine ?",
      ],
    },
  },
  "connection-structure": {
    ko: {
      title: "배려와 원칙 사이의 균형",
      summary: "상대의 상황을 따뜻하게 살피는 마음과, 공정하고 명확한 기준을 지키려는 마음이 함께 있어요.",
      balanceTip: "부탁을 거절하거나 기준을 말할 때, 먼저 상대의 마음을 인정하는 한 문장을 붙여 보세요.",
      coachingQuestions: [
        "상대를 배려하는 것과 내 경계를 지키는 것을 같이 할 수 있는 표현은 무엇일까요?",
        "지금 흐릿해진 약속이나 기준 하나를 부드럽게 다시 정리한다면 무엇인가요?",
        "모두가 편해지는 최소한의 규칙은 어디까지일까요?",
        "내가 먼저 지치지 않으려면 오늘 어떤 부탁에 선을 그어야 할까요?",
      ],
    },
    en: {
      title: "Empathy Meets Boundaries",
      summary: "You care deeply about people while also valuing clear, fair expectations everyone can rely on.",
      balanceTip: "When setting a limit, open with one sentence that acknowledges the other person’s perspective.",
      coachingQuestions: [
        "How can you be kind and clear about your boundary at the same time?",
        "Which fuzzy expectation would help everyone if clarified gently?",
        "What is the simplest rule that keeps this fair for all sides?",
        "Which request today deserves a respectful 'not right now'?",
      ],
    },
    ja: {
      title: "思いやりと基準のバランス",
      summary: "相手の状況に寄り添う優しさと、公平で分かりやすい基準を守りたい気持ちが両立しています。",
      balanceTip: "線引きを伝えるときは、最初に相手の気持ちを認める一言を添えてみましょう。",
      coachingQuestions: [
        "優しさと境界線の両方を伝える言い方はどんなものですか？",
        "あいまいのままになっている約束をひとつ丁寧に整えるなら何ですか？",
        "みんなが安心できる一番シンプルなルールは何ですか？",
        "自分が疲れないために、今日はどの依頼に線を引くのがよさそうですか？",
      ],
    },
    zh: {
      title: "体贴与原则的平衡",
      summary: "你既愿意体谅别人的处境，也很看重公平清晰的规则。",
      balanceTip: "需要表达边界时，先用一句话肯定对方的感受。",
      coachingQuestions: [
        "怎样既保持善意，又把自己的底线说清楚？",
        "哪一个模糊的约定值得温和地重新确认？",
        "让大家都感到安心的最小规则是什么？",
        "为了不让自己透支，今天哪件事需要礼貌地说“暂时不行”？",
      ],
    },
    es: {
      title: "Cuidado y límites claros",
      summary: "Te importan las personas y al mismo tiempo valoras acuerdos claros y justos para todos.",
      balanceTip: "Al poner un límite, empieza reconociendo en una frase el punto de vista de la otra persona.",
      coachingQuestions: [
        "¿Cómo puedes ser amable y firme a la vez en esta conversación?",
        "¿Qué acuerdo poco claro ayudaría a todos si se aclara con tacto?",
        "¿Cuál es la regla más simple que mantiene el equilibrio?",
        "¿Qué petición de hoy merece un «ahora no» respetuoso?",
      ],
    },
    fr: {
      title: "Bienveillance et cadre clair",
      summary: "Vous tenez autant à l’humain qu’à des repères justes et lisibles pour tout le monde.",
      balanceTip: "Pour poser une limite, commencez par reconnaître le point de vue de l’autre en une phrase.",
      coachingQuestions: [
        "Comment rester à la fois bienveillant et clair sur vos limites ?",
        "Quel accord flou mériterait d’être précisé en douceur ?",
        "Quelle règle simple protège l’équilibre de chacun ?",
        "Quelle demande mérite aujourd’hui un « pas tout de suite » respectueux ?",
      ],
    },
  },
  "curiosity-structure": {
    ko: {
      title: "새로운 실험과 검증된 질서",
      summary: "틀 밖의 아이디어를 떠올리는 유연함과, 체계적으로 정리해 완성하는 힘이 함께 있어요.",
      balanceTip: "아이디어를 펼치는 날과 정리해 마감하는 날을 따로 나눠 보면 두 힘이 서로를 키워 줘요.",
      coachingQuestions: [
        "지금 이 일은 '넓히는 단계'인가요, 아니면 '다듬는 단계'인가요?",
        "이미 잘 작동하는 틀 안에서 새로 바꿔 볼 수 있는 작은 조각 하나는 무엇인가요?",
        "창의적인 시도를 부담 없이 담아 둘 나만의 실험실은 어디인가요?",
        "완벽한 정리보다 오늘 먼저 기록해 둘 아이디어 하나는 무엇인가요?",
      ],
    },
    en: {
      title: "Experimentation Meets Craft",
      summary: "You enjoy imagining fresh possibilities and also find satisfaction in turning them into clean structure.",
      balanceTip: "Separate divergent days (exploring) from convergent days (editing and finishing) so both strengths shine.",
      coachingQuestions: [
        "Is this project in an 'open up' phase or a 'tidy up' phase right now?",
        "What small twist can you test inside a structure that already works?",
        "Where do you keep rough ideas safe from premature perfectionism?",
        "What single rough thought is worth capturing before organizing it?",
      ],
    },
    ja: {
      title: "新しい実験と整った秩序",
      summary: "枠を超えた発想を楽しむ柔らかさと、体系的に整えて仕上げる力が共存しています。",
      balanceTip: "アイデアを広げる日と、整えて仕上げる日を分けると両方の強みが活きます。",
      coachingQuestions: [
        "今の作業は「広げる段階」ですか、「整える段階」ですか？",
        "うまく動いている仕組みの中で、小さく試せる工夫は何ですか？",
        "ラフな発想を安心して置いておける場所はありますか？",
        "完璧に整理する前に、今日メモしておきたいアイデアは何ですか？",
      ],
    },
    zh: {
      title: "新实验与清晰秩序",
      summary: "你既喜欢跳出框架尝试新想法，也享受把事情整理得井井有条。",
      balanceTip: "把“发散探索的日子”和“收束完成的日子”分开，两种优势会互相放大。",
      coachingQuestions: [
        "这件事现在处于“打开思路”阶段，还是“整理收尾”阶段？",
        "在已经运转良好的框架里，哪一小块最适合先做微调实验？",
        "你把还不成熟的好点子安放在哪里？",
        "在追求完美整理之前，今天最值得先记下来的想法是什么？",
      ],
    },
    es: {
      title: "Experimento y estructura",
      summary: "Disfrutas imaginar caminos nuevos y también darles orden hasta dejarlos bien terminados.",
      balanceTip: "Separa los días de explorar ideas de los días de ordenar y cerrar: así ambas fuerzas se potencian.",
      coachingQuestions: [
        "¿Este proyecto pide ahora abrir opciones o poner orden?",
        "¿Qué pequeño giro puedes probar dentro de algo que ya funciona bien?",
        "¿Dónde guardas tus borradores para no frenarlos con perfeccionismo?",
        "¿Qué idea vale la pena anotar hoy antes de pulirla?",
      ],
    },
    fr: {
      title: "Expérimentation et structure",
      summary: "Vous aimez autant imaginer des pistes neuves que les structurer proprement jusqu’au bout.",
      balanceTip: "Séparez les journées d’exploration des journées de tri et de finition pour faire briller les deux forces.",
      coachingQuestions: [
        "Ce projet demande-t-il aujourd’hui d’ouvrir ou de structurer ?",
        "Quelle petite variante pouvez-vous tester dans un cadre qui marche déjà ?",
        "Où gardez-vous vos idées brutes à l’abri du perfectionnisme ?",
        "Quelle idée mérite d’être notée aujourd’hui avant d’être rangée ?",
      ],
    },
  },
};
