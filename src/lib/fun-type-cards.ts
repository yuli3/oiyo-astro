/**
 * 별자리·띠 결과용 「이럴 때 있죠?」 재미 카드와 AI 매운맛 프롬프트.
 *
 * 2026-12-10 세운: 사주 '기운 없을 때 특징' 같은 재미 요소를 MBTI·별자리·띠·마야·켈트 등으로 넓히고
 * 운세·심리 전용 채널 쇼츠로도 만들기로 함(saju-element-fun.ts가 1호). 문장은 모두 새로 썼다.
 * 카드 문장은 ko·en만 직접 썼고 ja·zh·fr·es는 en을 보여 준다(외국어 경로에 한국어가 새지 않게).
 * 로케일별 번역은 다음 배치에서 채운다.
 *
 * 오락용이다. 건강·사망·이혼 단정, 날짜 예언은 넣지 않는다.
 */
import type { Locale } from '../i18n';

export interface FunTypeCard {
  traits: [string, string, string];
  roast: string;
  tip: string;
}

type Pair = { ko: FunTypeCard; en: FunTypeCard };

const c = (traits: [string, string, string], roast: string, tip: string): FunTypeCard => ({ traits, roast, tip });

export const ZODIAC_FUN: Record<string, Pair> = {
  aries: {
    ko: c(['줄 서는 시간이 제일 아까워요.', '시작은 1등인데 마무리는 남이 해요.', '화가 3초 만에 났다가 3초 만에 풀려요.'], '출발 총소리는 혼자 듣고 결승선은 안 봐요.', '시작한 일 하나를 끝까지 하고 나서 새 일 시작하기.'),
    en: c(['Waiting in line feels like a personal insult.', 'First to start, someone else finishes.', 'Angry in three seconds, over it in three more.'], 'You hear the starting gun, never see the finish line.', 'Finish one thing before starting the next.'),
  },
  taurus: {
    ko: c(['단골집 메뉴가 10년째 같아요.', '바꾸자는 말에 일단 "왜?"부터 나와요.', '맛있는 걸 먹으면 기분이 바로 풀려요.'], '고집이 아니라 바위인데 본인만 조약돌인 줄 알아요.', '한 달에 한 번 처음 가 보는 가게 가 보기.'),
    en: c(['Same order at the same place for ten years.', 'Any change gets a "why?" first.', 'Good food fixes almost any mood.'], "You call it a pebble; everyone else sees a boulder.", 'Once a month, try a place you have never been.'),
  },
  gemini: {
    ko: c(['대화 주제가 5분마다 바뀌어요.', '브라우저 탭이 40개 열려 있어요.', '어제 한 말과 오늘 한 말이 둘 다 진심이에요.'], '관심사는 백화점인데 영수증은 하나도 없어요.', '이번 주에 끝낼 관심사 하나만 고르기.'),
    en: c(['The topic changes every five minutes.', 'Forty browser tabs, all "important".', "Yesterday's opinion and today's are both sincere."], 'A department store of interests, not one receipt.', 'Pick one interest to finish this week.'),
  },
  cancer: {
    ko: c(['남 서운한 건 귀신같이 알아채요.', '오래된 카톡을 캡처해서 보관해요.', '집이 최고의 여행지예요.'], '배려는 무한 리필인데 내 마음 충전기는 없어요.', '내가 서운한 것도 그날 말로 꺼내기.'),
    en: c(["You sense someone's hurt feelings instantly.", 'You screenshot old chats to keep.', 'Home is the best travel destination.'], 'Endless refills of care, no charger for yourself.', 'Say what hurt you on the same day.'),
  },
  leo: {
    ko: c(['단체 사진에서 가운데 자리가 편해요.', '칭찬 한마디에 일주일이 행복해요.', '무시당하는 건 못 참는데 실수 인정은 어려워요.'], '조명은 좋아하는데 리허설은 싫어해요.', '이번 주에 남을 먼저 칭찬해 보기.'),
    en: c(['The middle of the group photo feels natural.', 'One compliment powers a whole week.', 'Hate being ignored, hate admitting mistakes more.'], 'Loves the spotlight, skips the rehearsal.', 'Compliment someone else first this week.'),
  },
  virgo: {
    ko: c(['남의 맞춤법이 먼저 보여요.', '계획표를 짜다가 하루가 가요.', '"괜찮아"라고 하면서 머릿속은 수정 중이에요.'], '완벽을 기다리다 마감이 먼저 와요.', '80점이면 일단 내보내기.'),
    en: c(["You notice other people's typos first.", 'A whole day goes into making the plan.', 'You say "it\'s fine" while editing it in your head.'], 'Waiting for perfect, the deadline arrives first.', 'Ship it at 80 percent.'),
  },
  libra: {
    ko: c(['메뉴 고르는 데 20분 걸려요.', '싸움이 나면 양쪽 편을 다 들어요.', '분위기 깨는 말은 끝까지 삼켜요.'], '저울은 정확한데 바늘이 영원히 흔들려요.', '작은 결정은 10초 안에 내리기.'),
    en: c(['Twenty minutes to choose a menu.', 'In any fight, you take both sides.', 'You swallow anything that might spoil the mood.'], 'A perfect scale whose needle never stops.', 'Make small choices in ten seconds.'),
  },
  scorpio: {
    ko: c(['처음 만난 사람은 일단 관찰부터 해요.', '서운한 일은 날짜까지 기억해요.', '비밀은 잘 지키는데 내 얘기는 안 해요.'], '보안 등급은 국정원인데 출입 허가는 아무도 못 받아요.', '믿는 사람 한 명에게 내 얘기 하나 먼저 꺼내기.'),
    en: c(['You observe new people before talking.', 'You remember grudges down to the date.', 'Great at keeping secrets, never shares your own.'], 'Top-secret clearance, and nobody ever gets a pass.', 'Share one thing about yourself with someone you trust.'),
  },
  sagittarius: {
    ko: c(['여행 계획은 비행기 표부터 사요.', '솔직하다는 말을 자주 들어요(칭찬 아닐 때도).', '약속보다 재미있는 일이 생기면 흔들려요.'], '나침반은 있는데 지도는 버렸어요.', '솔직한 말 앞에 "내 생각엔"을 붙이기.'),
    en: c(['Trip plans start with buying the ticket.', 'People call you "honest" (not always a compliment).', 'A more fun offer makes plans wobble.'], 'Kept the compass, threw away the map.', 'Put "I think" before your blunt opinions.'),
  },
  capricorn: {
    ko: c(['쉬는 날에도 할 일 목록을 봐요.', '농담도 진지하게 받아요.', '5년 계획은 있는데 오늘 저녁 계획은 없어요.'], '정상까지 등산로는 아는데 쉼터는 모르고 지나쳐요.', '일정표에 노는 시간도 업무처럼 적기.'),
    en: c(['You check the to-do list on days off.', 'Jokes get taken seriously.', 'A five-year plan, no plan for tonight.'], 'Knows the trail to the summit, walks past every rest stop.', 'Schedule fun like a work meeting.'),
  },
  aquarius: {
    ko: c(['다들 좋다는 건 일단 의심해요.', '친구는 많은데 속얘기는 안 해요.', '아이디어는 넘치는데 단톡방엔 안 올려요.'], '미래에서 온 것 같은데 오늘 답장은 안 해요.', '오늘 받은 메시지에 오늘 답하기.'),
    en: c(['If everyone likes it, you doubt it.', 'Lots of friends, few deep talks.', 'Full of ideas, never posts them in the group chat.'], 'Seems to be from the future, still hasn\'t replied today.', 'Reply to today\'s messages today.'),
  },
  pisces: {
    ko: c(['슬픈 광고에도 눈물이 나요.', '거절을 못 해서 일정이 남의 일로 차요.', '공상하다 정류장을 지나쳐요.'], '마음은 바다인데 둑이 없어요.', '하루 한 번 "이번엔 어려워요" 말해 보기.'),
    en: c(['Sad commercials make you cry.', "Can't say no, so your calendar fills with others' tasks.", 'Daydreaming, you miss your stop.'], 'A heart like the ocean, no seawall.', 'Once a day, say "I can\'t this time".'),
  },
};

export const CHINESE_ZODIAC_FUN: Record<string, Pair> = {
  rat: {
    ko: c(['할인 정보는 제일 먼저 알아요.', '계획 B, C까지 있어요.', '손해 보는 느낌이 들면 잠이 안 와요.'], '계산은 빠른데 쉬는 계산은 늘 빼먹어요.', '이번 주 하루는 아무것도 비교하지 않기.'),
    en: c(['First to know about every discount.', 'Plans B and C are ready.', "Can't sleep if you feel shortchanged."], 'Quick at every sum except the one for rest.', 'Spend one day this week comparing nothing.'),
  },
  ox: {
    ko: c(['맡은 일은 말없이 끝까지 해요.', '힘들다는 말을 늦게 해요.', '새 방식보다 해 본 방식이 편해요.'], '소처럼 일하는데 쉬는 것도 소처럼 안 해요.', '힘들면 그날 바로 말하기.'),
    en: c(['You finish every task without a word.', 'You say "I\'m tired" far too late.', 'The tried way beats the new way.'], 'Works like an ox, rests like one never does.', 'Say it the day it gets hard.'),
  },
  tiger: {
    ko: c(['불공평한 걸 보면 못 참아요.', '먼저 나서고 나중에 생각해요.', '지는 게임은 다시 해야 해요.'], '용기는 만렙인데 브레이크는 체험판이에요.', '나서기 전에 숨 세 번 쉬기.'),
    en: c(["You can't stand unfairness.", 'Step up first, think later.', 'A lost game must be replayed.'], 'Courage maxed out, brakes on a free trial.', 'Take three breaths before stepping in.'),
  },
  rabbit: {
    ko: c(['갈등이 생기면 조용히 자리를 피해요.', '방 분위기를 제일 먼저 읽어요.', '선물 고르는 데 일주일 걸려요.'], '평화를 지키느라 내 의견은 늘 휴가 중이에요.', '불편한 말 하나를 부드럽게 해 보기.'),
    en: c(['Conflict? You quietly leave the room.', 'First to read the mood of a room.', 'A week to choose a gift.'], 'Keeping the peace, your opinion is always on vacation.', 'Say one uncomfortable thing, gently.'),
  },
  dragon: {
    ko: c(['계획이 늘 크게 시작해요.', '남이 도와주는 걸 은근히 기다려요.', '평범하다는 말이 제일 싫어요.'], '스케일은 영화인데 예산은 단편이에요.', '큰 계획을 이번 주 할 일 하나로 쪼개기.'),
    en: c(['Every plan starts big.', 'You quietly wait for help to show up.', 'Being called "ordinary" stings most.'], 'Blockbuster scale, short-film budget.', 'Cut the big plan into one task for this week.'),
  },
  snake: {
    ko: c(['결정 전에 혼자 오래 생각해요.', '첫인상과 실제가 다르다는 말을 들어요.', '말보다 눈치로 다 알아요.'], '머릿속은 체스 고수인데 판은 아직 안 깔았어요.', '생각한 것 하나를 오늘 말로 꺼내기.'),
    en: c(['Long solo thinking before any decision.', '"You\'re different from my first impression."', 'You know everything without being told.'], 'A chess master in your head who never sets up the board.', 'Say one of your thoughts out loud today.'),
  },
  horse: {
    ko: c(['가만히 있으면 몸이 근질거려요.', '약속은 많은데 다 조금씩 늦어요.', '얽매이는 느낌이 들면 떠나고 싶어요.'], '엔진은 경주마인데 일정표는 들판이에요.', '하루에 갈 곳은 두 군데까지만 잡기.'),
    en: c(['Sitting still makes you itchy.', 'Lots of plans, a little late to each.', 'Feeling tied down makes you want to leave.'], 'A racehorse engine with an open-field calendar.', 'Plan no more than two places a day.'),
  },
  goat: {
    ko: c(['예쁜 건 일단 사고 봐요.', '부탁을 거절하면 마음이 오래 불편해요.', '혼자 있는 시간이 꼭 필요해요.'], '감성은 전시회인데 결정은 남이 대신 해요.', '내가 고른 것 하나를 끝까지 밀어 보기.'),
    en: c(['If it is pretty, you buy it.', 'Saying no leaves you uneasy for days.', 'Alone time is non-negotiable.'], 'Gallery-level taste, decisions made by others.', 'Stick with one choice you made yourself.'),
  },
  monkey: {
    ko: c(['배우는 속도가 빨라요.', '지루하면 바로 딴짓해요.', '장난이 선을 넘을 때가 가끔 있어요.'], '재주는 서커스인데 공연은 늘 리허설이에요.', '하나를 끝낸 날 나에게 상 주기.'),
    en: c(['You learn things fast.', 'Bored? Instantly doing something else.', 'Jokes sometimes cross the line.'], 'Circus-level talent, always stuck in rehearsal.', 'Reward yourself only on days you finish something.'),
  },
  rooster: {
    ko: c(['남의 실수가 바로 보여요.', '옷차림·정리에 신경을 많이 써요.', '할 말은 해야 속이 풀려요.'], '지적은 정확한데 박수는 아끼다 잃어버려요.', '지적 하나에 칭찬 하나 붙이기.'),
    en: c(["Others' mistakes jump out at you.", 'Appearance and tidiness matter a lot.', 'You have to say it to feel better.'], 'Spot-on critiques, applause saved until it is lost.', 'Pair every critique with one compliment.'),
  },
  dog: {
    ko: c(['한번 믿은 사람은 끝까지 믿어요.', '걱정 목록이 늘 업데이트돼요.', '불의를 보면 남 일도 내 일이 돼요.'], '의리는 평생 보증인데 걱정은 무료 체험이 끝나질 않아요.', '걱정 하나를 적고 "할 수 있는 일"만 남기기.'),
    en: c(['Once you trust someone, it is for life.', 'The worry list is always updating.', "Injustice makes others' problems yours."], 'Loyalty with a lifetime warranty, worry on an endless free trial.', 'Write a worry down and keep only what you can act on.'),
  },
  pig: {
    ko: c(['맛집 정보가 머릿속에 지도로 있어요.', '사람을 잘 믿어서 가끔 손해 봐요.', '마감 직전에 집중력이 폭발해요.'], '마음은 뷔페인데 경계심은 다이어트 중이에요.', '돈 빌려 달라는 말엔 하루 생각하고 답하기.'),
    en: c(['A mental map of every good restaurant.', 'Trusting people sometimes costs you.', 'Focus explodes right before the deadline.'], 'A buffet of kindness, caution on a diet.', 'Sleep on it before lending money.'),
  },
};

export const FUN_TYPE_UI: Record<Locale, { title: string; traitsLabel: string; roastLabel: string; tipLabel: string; aiButton: string; aiCopied: string; aiHint: string; disclaimer: string }> = {
  ko: { title: '이럴 때 있죠?', traitsLabel: '이럴 때 있죠?', roastLabel: '한 줄 매운맛', tipLabel: '살리는 습관', aiButton: 'AI에게 매운맛으로 물어보기 (복사)', aiCopied: '복사했어요! AI 채팅창에 붙여 넣으세요', aiHint: 'ChatGPT·Claude·Gemini에 붙여 넣으면 돼요.', disclaimer: '재미로 보는 이야기예요. 과학적으로 검증된 성격 검사나 미래 예측이 아니에요.' },
  en: { title: 'Sound familiar?', traitsLabel: 'Sound familiar?', roastLabel: 'One-line roast', tipLabel: 'Habit that helps', aiButton: 'Ask AI in roast mode (copy)', aiCopied: 'Copied! Paste it into your AI chat', aiHint: 'Paste into ChatGPT, Claude or Gemini.', disclaimer: 'Just for fun. Not a scientifically validated personality test or a prediction.' },
  ja: { title: 'こんなことありませんか？', traitsLabel: 'こんなことありませんか？', roastLabel: 'ひとことツッコミ', tipLabel: '助けになる習慣', aiButton: 'AIに辛口で聞く（コピー）', aiCopied: 'コピーしました！AIのチャットに貼り付けてください', aiHint: 'ChatGPT・Claude・Geminiに貼り付けてください。', disclaimer: '楽しむための読み物です。科学的に検証された性格検査や未来予測ではありません。' },
  zh: { title: '你是不是这样？', traitsLabel: '你是不是这样？', roastLabel: '一句毒舌', tipLabel: '有帮助的小习惯', aiButton: '让AI毒舌解读（复制）', aiCopied: '已复制！粘贴到AI聊天框', aiHint: '粘贴到 ChatGPT、Claude 或 Gemini。', disclaimer: '仅供娱乐，不是经过科学验证的性格测试，也不能预测未来。' },
  fr: { title: 'Ça vous parle ?', traitsLabel: 'Ça vous parle ?', roastLabel: 'La pique du jour', tipLabel: 'Habitude qui aide', aiButton: "Demander à l'IA en mode piquant (copier)", aiCopied: 'Copié ! Collez-le dans votre chat IA', aiHint: 'Collez-le dans ChatGPT, Claude ou Gemini.', disclaimer: "Pour le plaisir. Ce n'est ni un test validé scientifiquement ni une prédiction." },
  es: { title: '¿Te suena?', traitsLabel: '¿Te suena?', roastLabel: 'Pulla del día', tipLabel: 'Hábito que ayuda', aiButton: 'Preguntar a la IA en modo picante (copiar)', aiCopied: '¡Copiado! Pégalo en tu chat de IA', aiHint: 'Pégalo en ChatGPT, Claude o Gemini.', disclaimer: 'Solo por diversión. No es un test validado científicamente ni una predicción.' },
};

/** ko는 한국어 카드, 그 외는 영어 카드(번역 배치 전까지). */
export function pickFunCard(set: Record<string, Pair>, key: string, locale: Locale): FunTypeCard | null {
  const pair = set[key];
  if (!pair) return null;
  return locale === 'ko' ? pair.ko : pair.en;
}

const LANG: Record<Locale, string> = { ko: '한국어', en: 'English', ja: '日本語', zh: '简体中文', fr: 'français', es: 'español' };

/**
 * 별자리·띠 등 결과 이름만으로 쓰는 매운맛 프롬프트. 사주판(saju-element-fun.ts)과 같은 규칙:
 * 근거 먼저, 바넘 금지, 건강·사망·이혼 단정과 날짜 예언 금지, 오락용 고지.
 */
export function buildTypeRoastPrompt(opts: { locale: Locale; systemName: string; resultName: string; facts: string[]; pageUrl: string }): string {
  const { locale, systemName, resultName, facts, pageUrl } = opts;
  if (locale === 'ko') {
    return [
      `너는 ${systemName}의 전통 해석을 잘 아는 해석가야. 듣기 좋은 말 대신 근거 있는 매운맛으로 말해 줘.`,
      '',
      '## 지킬 것',
      `1. 아래 [내 결과]만 근거로 써. ${systemName}에서 이 결과가 전통적으로 어떤 성향과 연결되는지 먼저 말하고, 행동 패턴, 마지막에 한 줄 독설 순서로.`,
      '2. 누구에게나 맞는 말(바넘 효과)은 빼고, 근거가 약하면 "가설"이라고 붙여.',
      '3. 인신공격, 외모·건강·질병·사망·이혼 단정, 특정 날짜의 사건 예언은 하지 마.',
      '4. 책이나 웹 자료를 읽은 척 인용하지 마.',
      '',
      '## 순서',
      '1. 한 줄 요약  2. 팩폭 5개(근거→행동→독설)  3. 돈과 일  4. 관계(실수 3·고칠 습관 1)  5. 살리는 법 5개  6. 최종 한 방',
      '',
      '## [내 결과] (OIYO에서 확인)',
      `- ${systemName}: ${resultName}`,
      ...facts.map((f) => `- ${f}`),
      '- 특히 궁금한 것: ',
      '',
      `재미로 보는 오락용 해석이야. 출처: ${pageUrl}`,
    ].join('\n');
  }
  return [
    `You know the traditional readings of ${systemName} well. Skip the flattery and give me a roast backed by the system.`,
    '',
    '## Rules',
    `1. Use only [My result] below. First say which traits ${systemName} traditionally links to this result, then the behaviour pattern, then a one-line roast.`,
    '2. No Barnum statements that fit everyone; mark weak points as "hypothesis".',
    '3. No personal attacks, no claims about looks, health, illness, death or divorce, no predictions of events on specific dates.',
    '4. Do not pretend to quote books or websites.',
    '',
    '## Order',
    '1. One-line summary  2. Five roasts (reason → behaviour → roast)  3. Money and work  4. Relationships (3 mistakes, 1 habit)  5. Five practical moves  6. Final one-liner',
    '',
    '## [My result] (from OIYO)',
    `- ${systemName}: ${resultName}`,
    ...facts.map((f) => `- ${f}`),
    '- What I want to know most: ',
    '',
    `Answer in ${LANG[locale]}. This is entertainment, not a scientific reading. Source: ${pageUrl}`,
  ].join('\n');
}

/** 프롬프트에 넣는 체계 이름. ko 프롬프트는 한국어, 그 외는 영어 프롬프트라 영어 이름. */
export const FUN_SYSTEM_NAME = {
  zodiac: { ko: '서양 별자리', en: 'Western astrology (sun sign)' },
  chineseZodiac: { ko: '띠(십이지)', en: 'Chinese zodiac' },
  mbti: { ko: 'MBTI 성격 유형', en: 'MBTI personality type' },
  mayan: { ko: '마야 달력(드림스펠) 인장', en: 'Mayan calendar (Dreamspell) seal' },
  celtic: { ko: '켈트 나무 달력', en: 'Celtic tree calendar' },
} as const;

export function funSystemName(system: keyof typeof FUN_SYSTEM_NAME, locale: Locale): string {
  return locale === 'ko' ? FUN_SYSTEM_NAME[system].ko : FUN_SYSTEM_NAME[system].en;
}

// ─── MBTI 16 ────────────────────────────────────────────────────────────────
export const MBTI_FUN: Record<string, Pair> = {
  INTJ: {
    ko: c(['회의 전에 이미 결론을 정해 두고 가요.', '계획이 틀어지면 말수가 줄어요.', '"그거 비효율적인데"가 입에 붙었어요.'], '머릿속 5개년 계획은 완벽한데 오늘 점심은 못 정해요.', '결론 말하기 전에 질문 하나 먼저 하기.'),
    en: c(['You decide the answer before the meeting starts.', 'When plans break, you go quiet.', '"That is inefficient" is your catchphrase.'], 'A flawless five-year plan, no idea what is for lunch.', 'Ask one question before giving your conclusion.'),
  },
  INTP: {
    ko: c(['궁금한 게 생기면 새벽 3시까지 검색해요.', '답장은 머릿속으로만 했어요.', '정답보다 "왜?"가 더 재밌어요.'], '이론은 노벨상인데 빨래는 3일째 건조대에 있어요.', '생각 하나를 오늘 안에 행동 하나로 바꾸기.'),
    en: c(['One question turns into a 3 a.m. search spiral.', 'You replied to that message, in your head.', '"Why" is more fun than the answer.'], 'Nobel-level theories, laundry still on the rack day three.', 'Turn one idea into one action today.'),
  },
  ENTJ: {
    ko: c(['모임 장소를 아무도 안 정하면 결국 내가 정해요.', '느린 사람을 보면 속으로 타이머가 돌아요.', '휴가에도 할 일 목록이 있어요.'], '팀장 안 시켜 줘도 이미 팀장처럼 굴고 있어요.', '이번 주 한 번은 남의 방식대로 해 보기.'),
    en: c(['If no one picks the place, you do.', 'A timer runs in your head when others are slow.', 'Even your holiday has a to-do list.'], 'Nobody made you the boss; you started anyway.', "Once this week, do it someone else's way."),
  },
  ENTP: {
    ko: c(['반대 의견을 일부러 내 봐요. 재밌으니까.', '아이디어는 10개, 끝낸 건 1개.', '규칙을 들으면 빈틈부터 찾아요.'], '토론은 이겼는데 친구가 줄었어요.', '이번 주 아이디어 하나만 끝까지 밀어 보기.'),
    en: c(["You argue the other side just because it's fun.", 'Ten ideas started, one finished.', 'Hear a rule, look for the loophole.'], 'You won the debate and lost a friend.', 'Push one idea all the way through this week.'),
  },
  INFJ: {
    ko: c(['사람 속마음이 너무 잘 보여서 피곤해요.', '괜찮다고 해 놓고 일기장엔 안 괜찮아요.', '어느 날 갑자기 연락을 끊고 싶어져요.'], '남의 마음은 다 읽는데 내 마음은 읽음 표시도 안 해요.', '서운한 건 쌓이기 전에 한 문장으로 말하기.'),
    en: c(["You read people so well it's exhausting.", 'Say "I\'m fine", write the opposite in your diary.', 'Sometimes you just want to vanish from every chat.'], "You read everyone's mind and leave your own on unread.", 'Say what bothers you in one sentence, early.'),
  },
  INFP: {
    ko: c(['노래 한 곡에 하루 기분이 정해져요.', '상상 속 시나리오가 시즌 3까지 나왔어요.', '거절하고 나서 한 시간 동안 미안해해요.'], '마음은 소설가인데 원고는 0페이지예요.', '상상한 것 중 하나를 오늘 10분만 해 보기.'),
    en: c(['One song sets the mood for the whole day.', 'Your daydream is on season three.', 'Say no, then feel sorry for an hour.'], 'A novelist at heart with zero pages written.', 'Spend ten minutes on one daydream today.'),
  },
  ENFJ: {
    ko: c(['친구 고민 상담하다 내 일은 밀려요.', '분위기가 싸하면 내가 먼저 웃겨요.', '모두가 좋아하는지 계속 확인해요.'], '모두의 응원단장인데 정작 내 경기는 안 봐요.', '이번 주 한 번은 내 부탁을 먼저 말하기.'),
    en: c(["Helping friends pushes your own work aside.", "If the room goes cold, you crack the first joke.", 'You keep checking that everyone is happy.'], "Everyone's cheerleader, never at your own game.", 'Once this week, ask for your favour first.'),
  },
  ENFP: {
    ko: c(['새 취미 장비가 집에 쌓여 있어요.', '처음 만난 사람과 5분 만에 친구가 돼요.', '마감 전날 갑자기 인생을 돌아봐요.'], '열정은 불꽃놀이인데 지속 시간도 불꽃놀이예요.', '새로 시작하기 전에 하던 것 하나 마무리하기.'),
    en: c(['Gear from abandoned hobbies fills a closet.', 'Best friends with a stranger in five minutes.', 'The night before a deadline, you rethink your whole life.'], 'Passion like fireworks, and about as long-lasting.', 'Finish one thing before starting a new one.'),
  },
  ISTJ: {
    ko: c(['약속 시간 10분 전에 도착해 있어요.', '설명서는 끝까지 읽어요.', '갑자기 바뀌는 계획이 제일 싫어요.'], '인생에 업데이트 알림이 오면 일단 "나중에"를 눌러요.', '한 달에 한 번 계획 없는 하루 만들기.'),
    en: c(['Ten minutes early, every time.', 'You read the manual to the end.', 'Last-minute changes are the worst.'], 'Life sends an update and you press "remind me later".', 'Have one unplanned day a month.'),
  },
  ISFJ: {
    ko: c(['남의 생일은 다 기억하는데 내 생일은 조용히 넘겨요.', '부탁을 거절하는 게 제일 어려워요.', '작은 서운함을 오래 기억해요.'], '모두를 챙기다 내 몫의 케이크는 안 남았어요.', '부탁 하나는 "생각해 볼게"로 답하기.'),
    en: c(["You remember everyone's birthday and skip your own.", 'Saying no is the hardest thing.', 'Small hurts stay with you a long time.'], 'You served everyone and there is no cake left for you.', 'Answer one request with "let me think about it".'),
  },
  ESTJ: {
    ko: c(['단톡방 공지는 늘 내가 올려요.', '대충 하는 걸 보면 참기 힘들어요.', '"원래 이렇게 하는 거야"를 자주 말해요.'], '규칙을 지키는 게 아니라 규칙이 걸어 다녀요.', '이번 주 남의 방식 하나를 칭찬해 보기.'),
    en: c(['You post every group-chat announcement.', 'Sloppy work is hard to watch.', '"This is how it\'s done" comes out often.'], "You don't follow the rules; you are the rules.", "Praise one way of doing things that isn't yours."),
  },
  ESFJ: {
    ko: c(['모임 끝나고 다들 잘 들어갔는지 확인해요.', '분위기 안 좋으면 내 탓 같아요.', '남의 반응이 하루 기분을 정해요.'], '모두의 엄마인데 내 숙제는 아무도 안 봐줘요.', '하루 한 번은 남 반응 안 보고 정하기.'),
    en: c(['You check everyone got home safe.', 'A bad mood in the room feels like your fault.', "Other people's reactions set your day."], "Everyone's parent, and no one checks your homework.", "Make one decision a day without checking reactions."),
  },
  ISTP: {
    ko: c(['고장 난 건 일단 뜯어 봐요.', '말보다 손이 먼저 나가요.', '감정 얘기가 길어지면 슬쩍 자리를 떠요.'], '기계는 다 고치는데 단톡방 답장은 고장 났어요.', '고마운 사람에게 이번 주 한 줄 보내기.'),
    en: c(['Broken thing? You take it apart first.', 'Hands move before words do.', 'Long feelings talks make you quietly exit.'], 'You fix every machine; your group-chat replies are broken.', 'Send one thank-you line this week.'),
  },
  ISFP: {
    ko: c(['방 꾸미기에 진심이에요.', '싫은 건 말 대신 표정에 다 나와요.', '마음에 드는 카페는 아무한테도 안 알려 줘요.'], '감성은 갤러리인데 일정표는 백지예요.', '하고 싶은 것 하나에 날짜 붙이기.'),
    en: c(['Decorating your room is serious business.', 'Your face says "no" before your mouth does.', 'Your favourite café stays a secret.'], 'A gallery of taste with a blank calendar.', 'Put a date on one thing you want to do.'),
  },
  ESTP: {
    ko: c(['일단 해 보고 생각해요.', '지루하면 몸이 먼저 근질근질해요.', '위기 상황에서 오히려 침착해요.'], '브레이크는 옵션이라고 생각해요.', '큰 결정은 하룻밤 자고 하기.'),
    en: c(['Act first, think later.', 'Boredom makes you physically restless.', 'Weirdly calm in a crisis.'], 'You think brakes are an optional extra.', 'Sleep on big decisions.'),
  },
  ESFP: {
    ko: c(['사진은 내가 다 찍고 단톡방에 올려요.', '오늘이 즐거우면 내일 걱정은 내일 해요.', '조용한 모임은 내가 살려요.'], '파티는 매일인데 통장은 금식 중이에요.', '즐거운 일정 하나마다 저축 하나 붙이기.'),
    en: c(['You take every photo and post them all.', "Today is fun; tomorrow's worries can wait.", 'You rescue every quiet party.'], 'The party is daily; the bank account is fasting.', 'Pair every fun plan with a small saving.'),
  },
};

// ─── 마야 인장 20 (드림스펠 계열 이름 순서, 1=붉은 용) ───────────────────────
export const MAYAN_SEAL_FUN: Record<string, Pair> = {
  '1': { ko: c(['사람들을 먹이고 챙기는 게 편해요.', '시작하는 힘이 세요.', '내 사람 건드리면 못 참아요.'], '모두에게 밥은 사 주는데 내 밥은 편의점이에요.', '이번 주 한 끼는 나를 위해 제대로 먹기.'), en: c(['Feeding and caring for people feels natural.', 'Strong at starting things.', 'Touch your people and you react.'], 'You treat everyone to dinner and eat convenience food yourself.', 'Have one proper meal just for you this week.') },
  '2': { ko: c(['말 한마디로 분위기를 바꿔요.', '생각이 바람처럼 자주 바뀌어요.', '답답하면 숨부터 막혀요.'], '말은 태풍인데 실천은 산들바람이에요.', '말한 것 하나를 오늘 실행하기.'), en: c(['One sentence changes the room.', 'Your mind shifts like the wind.', 'Feeling stuck makes it hard to breathe.'], 'A hurricane of words, a breeze of action.', 'Act on one thing you said today.') },
  '3': { ko: c(['밤에 아이디어가 쏟아져요.', '혼자만의 공간이 꼭 필요해요.', '꿈은 큰데 말은 잘 안 해요.'], '밤에는 사업가, 아침에는 알람 끄는 사람.', '밤 아이디어는 메모하고 아침에 하나만 고르기.'), en: c(['Ideas flood in at night.', 'You need a space of your own.', 'Big dreams, rarely spoken.'], 'A tycoon at midnight, a snooze-button pro at 7 a.m.', 'Write night ideas down; pick one in the morning.') },
  '4': { ko: c(['한번 시작하면 오래 키워요.', '결과가 늦게 나와도 기다릴 줄 알아요.', '목표를 정하면 잘 안 바꿔요.'], '씨앗은 심었는데 물 주는 걸 자주 잊어요.', '키우는 일 하나에 매주 같은 요일 시간 정하기.'), en: c(['Once started, you grow it for a long time.', 'You can wait for slow results.', 'Goals, once set, stay set.'], 'Seeds planted, watering forgotten.', 'Give one project a fixed weekly slot.') },
  '5': { ko: c(['몸이 먼저 반응해요.', '직감이 잘 맞는 편이에요.', '에너지가 넘치다 갑자기 방전돼요.'], '충전 없이 달리다 길 한복판에서 꺼져요.', '하루 한 번 몸이 쉬는 시간 넣기.'), en: c(['Your body reacts before your mind.', 'Your gut is often right.', 'Full power, then sudden shutdown.'], 'You run without charging and stop mid-road.', 'Add one daily rest break for your body.') },
  '6': { ko: c(['끝내야 할 관계를 잘 정리해요.', '사람과 사람을 잘 이어 줘요.', '내려놓는 게 어려운 척하는데 사실 잘해요.'], '남의 다리는 잘 놓아 주는데 내 짐은 못 내려놔요.', '안 쓰는 물건 하나 오늘 정리하기.'), en: c(['You close chapters cleanly.', 'Good at connecting people.', 'Letting go looks hard for you, but you do it well.'], 'You build bridges for everyone, but still carry all your own bags.', 'Clear out one unused thing today.') },
  '7': { ko: c(['손으로 하는 일에 재주가 있어요.', '아픈 사람을 보면 그냥 못 지나쳐요.', '끝까지 내 손으로 확인해야 해요.'], '남의 일은 다 고쳐 주는데 내 방은 공사 중이에요.', '도움 요청 하나는 "다음에"로 미루기.'), en: c(['Skilled with your hands.', "You can't walk past someone in trouble.", 'You must check everything yourself.'], "You fix everyone's problems; your own room is under construction.", 'Postpone one request for help.') },
  '8': { ko: c(['예쁜 것에 약해요.', '마무리 디테일에 집착해요.', '어설픈 건 안 내보내요.'], '완벽해질 때까지 기다리다 발표 날이 지나요.', '80%에서 한 번 공개해 보기.'), en: c(['Weak for beautiful things.', 'Obsessed with finishing details.', "You won't release anything rough."], 'You wait for perfect and miss the launch date.', 'Share something at 80% once.') },
  '9': { ko: c(['감정의 파도가 커요.', '흐름을 타면 무섭게 몰입해요.', '정해진 틀에 갇히면 답답해요.'], '감정은 바다인데 우산은 늘 집에 두고 와요.', '기분 기록 한 줄 써 보기.'), en: c(['Big emotional waves.', 'In the flow, you go deep.', 'Fixed boxes feel suffocating.'], 'Emotions like an ocean, umbrella always at home.', 'Write one line about your mood each day.') },
  '10': { ko: c(['한번 믿으면 끝까지 믿어요.', '내 사람에게는 무한 충성이에요.', '배신당하면 오래 아파요.'], '충성심은 만렙인데 보는 눈은 수습 기간이에요.', '새 사람은 세 번 만나고 판단하기.'), en: c(['Once you trust, you trust all the way.', 'Endless loyalty to your people.', 'Betrayal stays with you.'], 'Loyalty at max level, judgment still on probation.', 'Meet new people three times before deciding.') },
  '11': { ko: c(['장난으로 분위기를 풀어요.', '심각한 순간에 웃음이 나요.', '지루한 건 못 참아요.'], '인생을 놀이터로 아는데 놀이터에도 마감 시간이 있어요.', '재밌는 일 하나와 해야 할 일 하나 묶기.'), en: c(['Jokes melt the tension.', 'You laugh at serious moments.', 'Boredom is unbearable.'], 'Life is a playground, but even playgrounds close.', 'Pair one fun thing with one chore.') },
  '12': { ko: c(['내 방식대로 하고 싶어요.', '남 얘기를 잘 들어 주는 척하다 내 얘기를 해요.', '자유가 줄면 바로 티가 나요.'], '조언은 잘 듣는데 결국 내 맘대로 해요.', '조언 하나를 이번 주 그대로 따라 해 보기.'), en: c(['You want to do it your way.', 'You listen, then turn it into your story.', 'Less freedom shows on your face fast.'], 'You listen to advice, then do your own thing anyway.', 'Follow one piece of advice exactly this week.') },
  '13': { ko: c(['여행 가고 싶은 곳 목록이 길어요.', '새로운 곳에서 오히려 편해요.', '한곳에 오래 있으면 몸이 근질거려요.'], '마음은 세계 일주인데 오늘도 같은 버스 타요.', '이번 달 안 가 본 동네 한 곳 가 보기.'), en: c(['Long list of places to visit.', 'Oddly at ease somewhere new.', 'Staying put too long makes you restless.'], 'A world tour in your head, the same bus every day.', 'Visit one new neighbourhood this month.') },
  '14': { ko: c(['조용히 있어도 존재감이 있어요.', '시간 감각이 남들과 달라요.', '사람을 홀리는 말재주가 있어요.'], '마법은 부리는데 약속 시간은 못 맞춰요.', '약속 알람을 30분 전에 맞추기.'), en: c(['Presence even in silence.', 'Your sense of time is unusual.', 'A spellbinding way with words.'], 'You can cast spells but not arrive on time.', 'Set reminders 30 minutes before plans.') },
  '15': { ko: c(['큰 그림이 한눈에 보여요.', '남들이 못 본 기회를 먼저 봐요.', '세부 사항은 귀찮아요.'], '하늘에서 다 내려다보는데 발밑 돌부리에 걸려요.', '큰 그림 옆에 다음 한 걸음 적기.'), en: c(['You see the big picture at a glance.', 'You spot chances others miss.', 'Details feel tedious.'], 'You see everything from above and trip on the pebble below.', 'Write the next small step next to the big plan.') },
  '16': { ko: c(['불공평한 걸 보면 못 참아요.', '질문을 많이 해요.', '한번 싸우면 끝까지 가요.'], '정의의 전사인데 상대가 이미 퇴근했어요.', '싸우기 전에 이길 필요가 있는지 한 번 묻기.'), en: c(["Unfairness is hard to ignore.", 'You ask a lot of questions.', 'Once in a fight, you go all the way.'], 'A warrior for justice, and the other side already went home.', 'Before a fight, ask whether you need to win it.') },
  '17': { ko: c(['흐름이나 신호를 잘 알아채요.', '함께 걷는 사람을 중요하게 여겨요.', '길을 잃으면 불안해져요.'], '남의 길은 내비게이션인데 내 길은 아직 경로 탐색 중이에요.', '올해 목표 하나를 한 줄로 적어 두기.'), en: c(['You notice signs and patterns.', 'Who walks with you matters.', 'Feeling lost makes you anxious.'], "A satnav for everyone else's route, still recalculating your own.", "Write this year's one goal in a single line.") },
  '18': { ko: c(['거짓말을 잘 알아봐요.', '정리 정돈이 마음을 편하게 해요.', '남에게 보이는 내 모습이 신경 쓰여요.'], '남의 속은 다 비추는데 내 거울은 안 봐요.', '나한테 칭찬 한 줄 써 보기.'), en: c(['You spot lies easily.', 'Tidying calms your mind.', 'You care how others see you.'], "You reflect everyone's truth and avoid your own mirror.", 'Write one compliment to yourself.') },
  '19': { ko: c(['한번 바꾸기로 하면 다 뒤집어요.', '평소엔 조용하다가 갑자기 몰아쳐요.', '변화가 오면 오히려 힘이 나요.'], '대청소를 하겠다며 방을 폭풍 피해 현장으로 만들어요.', '변화는 한 번에 하나씩만.'), en: c(['When you change, you change everything.', 'Quiet, then suddenly a storm.', 'Change gives you energy.'], 'You start a deep clean and leave a disaster zone.', 'Change one thing at a time.') },
  '20': { ko: c(['있으면 분위기가 밝아져요.', '칭찬받으면 더 잘해요.', '사람들 가운데 있을 때 힘이 나요.'], '모두를 비추는 태양인데 밤에는 충전이 안 돼요.', '혼자 쉬는 저녁 하나를 일정에 넣기.'), en: c(['You brighten the room.', 'Praise makes you better.', 'Being around people charges you.'], 'The sun for everyone, but you never recharge at night.', 'Schedule one evening just to rest alone.') },
};

// ─── 켈트 나무 13 (이름 없는 날은 카드 없음) ─────────────────────────────────
export const CELTIC_TREE_FUN: Record<string, Pair> = {
  birch: { ko: c(['새해 계획을 제일 먼저 세워요.', '첫 시작에 설레요.', '남보다 먼저 해 봐야 직성이 풀려요.'], '1월 1일엔 갓생, 1월 3일엔 원래 생.', '계획 하나를 한 달 동안 유지하기.'), en: c(['First to make new-year plans.', 'Beginnings excite you.', 'You need to try it before anyone else.'], 'A new person on 1 January, the old one by the 3rd.', 'Keep one plan going for a month.') },
  rowan: { ko: c(['남들이 안 하는 생각을 해요.', '틀에 박힌 건 답답해요.', '내 사람은 끝까지 지켜요.'], '독창성은 넘치는데 설명서는 아무도 못 읽어요.', '아이디어를 한 문장으로 설명해 보기.'), en: c(['You think what others don\'t.', 'Routine feels like a cage.', 'You protect your people.'], 'Bursting with originality, and nobody can read your instructions.', 'Explain your idea in one sentence.') },
  ash: { ko: c(['혼자 생각하는 시간이 필요해요.', '이것저것 배우는 걸 좋아해요.', '모두를 이어 주는 역할을 해요.'], '세상과 다 연결돼 있는데 답장만 안 와요.', '미뤄 둔 답장 세 개 오늘 보내기.'), en: c(['You need time alone to think.', 'You like learning a bit of everything.', 'You link people together.'], 'Connected to everything except your unread messages.', 'Send three overdue replies today.') },
  alder: { ko: c(['일단 앞장서요.', '목표가 생기면 눈빛이 달라져요.', '기다리는 걸 못 해요.'], '앞장은 섰는데 뒤를 보니 아무도 없어요.', '출발 전에 같이 갈 사람 확인하기.'), en: c(['You lead from the front.', 'A goal changes the look in your eyes.', "You can't stand waiting."], 'You led the charge and nobody followed.', 'Check who is coming before you set off.') },
  willow: { ko: c(['기억력이 좋아요. 특히 서운한 일.', '감수성이 풍부해요.', '분위기 따라 기분이 흔들려요.'], '추억은 고화질 저장인데 용서는 저화질이에요.', '오래된 서운함 하나 놓아주기.'), en: c(['Great memory, especially for hurts.', 'Deeply sensitive.', 'Your mood sways with the room.'], 'Memories saved in HD, forgiveness in low-res.', 'Let go of one old grudge.') },
  hawthorn: { ko: c(['겉과 속이 많이 달라요.', '처음엔 조용한데 친해지면 웃겨요.', '남 얘기를 잘 들어 줘요.'], '첫인상은 조용한 사람인데 단톡방에선 개그맨이에요.', '처음 보는 사람에게 먼저 한마디 걸기.'), en: c(['Very different inside and out.', 'Quiet at first, funny once close.', 'A good listener.'], 'Quiet at first meeting, the comedian of the group chat.', 'Say the first word to someone new.') },
  oak: { ko: c(['든든하다는 말을 자주 들어요.', '약한 사람 편을 들어요.', '쉽게 흔들리지 않아요.'], '모두의 기둥인데 나는 기댈 데가 없어요.', '이번 주 한 번은 기대 보기.'), en: c(['People call you dependable.', 'You side with the underdog.', 'Hard to shake.'], 'Everyone leans on you; you have nowhere to lean.', 'Let yourself lean on someone this week.') },
  holly: { ko: c(['지는 게 싫어요.', '목표를 정하면 끝까지 가요.', '인정받으면 더 힘이 나요.'], '게임은 재미로 하자면서 혼자 연습해요.', '지는 게임 하나를 웃으면서 끝내기.'), en: c(['You hate losing.', 'Goals get finished.', 'Recognition fuels you.'], 'You say it is just for fun, then practise alone.', 'Lose one game and laugh about it.') },
  hazel: { ko: c(['궁금한 건 바로 찾아봐요.', '정리 노트가 예뻐요.', '틀린 정보를 보면 고쳐 주고 싶어요.'], '지식은 백과사전인데 써먹을 데를 찾고 있어요.', '아는 것 하나를 누군가에게 알려 주기.'), en: c(['You look things up instantly.', 'Your notes are beautiful.', 'Wrong facts make you want to correct them.'], 'An encyclopaedia still looking for a use.', 'Teach someone one thing you know.') },
  vine: { ko: c(['메뉴 고르는 데 10분 걸려요.', '좋은 것과 예쁜 것을 알아봐요.', '두 사람 사이에서 늘 중간이에요.'], '고민은 와인처럼 숙성하는데 결정은 안 익어요.', '작은 선택은 30초 안에 하기.'), en: c(['Ten minutes to choose from a menu.', 'An eye for quality and beauty.', 'Always in the middle of two people.'], 'Your doubts age like wine; your decisions never ripen.', 'Make small choices within 30 seconds.') },
  ivy: { ko: c(['힘든 일이 와도 결국 버텨요.', '조용히 사람을 챙겨요.', '한번 붙잡으면 잘 안 놓아요.'], '끈기는 담쟁이인데 놓아야 할 것도 붙잡고 있어요.', '정리할 일 하나를 오늘 끝내기.'), en: c(['You get through hard times.', 'You quietly look after people.', 'You hold on tight.'], 'Ivy-level persistence, even with things you should drop.', 'Close one thing you should let go today.') },
  reed: { ko: c(['비밀을 잘 알아내요.', '이야기 속 진실을 찾아요.', '대화가 깊어질수록 신나요.'], '남의 비밀은 다 아는데 내 비밀번호는 잊어요.', '들은 비밀은 오늘 안에 잊기.'), en: c(['You uncover secrets.', 'You find the truth inside stories.', 'Deep talks energise you.'], "You know everyone's secrets and forget your own password.", 'Forget one secret you heard today.') },
  elder: { ko: c(['자유롭게 살고 싶어요.', '한 해 끝에 새로 시작하는 걸 좋아해요.', '하고 싶은 말은 해야 해요.'], '자유로운 영혼인데 구독료는 자동 결제예요.', '안 쓰는 구독 하나 해지하기.'), en: c(['You want to live free.', 'You like endings that become fresh starts.', 'You have to say what you think.'], 'A free spirit with auto-renewing subscriptions.', 'Cancel one unused subscription.') },
};
