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
} as const;

export function funSystemName(system: keyof typeof FUN_SYSTEM_NAME, locale: Locale): string {
  return locale === 'ko' ? FUN_SYSTEM_NAME[system].ko : FUN_SYSTEM_NAME[system].en;
}
