"use client";

import { Plus, Share2, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import type { City } from "@/lib/ontology/natal/signs";
import CityField from "@/components/shared/CityField";
import { loadCircleDraft, saveCircleDraft } from "@/lib/symbolic-tradition/circle-draft";
import { comparisonFromCivil } from "@/lib/symbolic-tradition/circle-input";
import { CITIES } from "@/lib/ontology/natal/signs";
import { resolveBirthRecord } from "@/lib/user/birth-record";
import { useProfilePrefill } from "@/lib/user/useProfilePrefill";
import { listStoredTestResults } from "@/lib/user/test-results";
import { collectMyTastes, type SharedTaste } from "@/lib/symbolic-tradition/shared-tastes";
import {
  allPairEdges,
  createSymbolicGroupSnapshot,
  decodeSymbolicGroupSnapshot,
  resolveGroupCenterId,
  symbolicGroupFragment,
  type SymbolicGroupParticipant,
} from "@/lib/symbolic-tradition/group-snapshot";
import { readSymbolicShareFragment } from "@/lib/symbolic-tradition/share-artifact";
import { readEncryptedShortShare } from "@/lib/symbolic-tradition/short-share";
import { createEncryptedResultPermalink, readEncryptedResultPermalink } from "@/lib/encrypted-result-permalink";
import { FRIEND_BIRTH_SHARE_TOOL_ID, parseFriendBirthShare, type FriendBirthShare } from "@/lib/symbolic-tradition/friend-birth-share";
import ConstellationLines from "@/components/profile/ConstellationLines";
import { LENS_NAME as LENS } from "@/lib/symbolic-tradition/lens-names";
import { fill, PAIR_COPY_FULL } from "@/lib/symbolic-tradition/pair-reading-copy";
import { dayMasterLinks, dayMasterOf, signatureOrbit } from "@/lib/symbolic-tradition/group-flow";
import { groupEpithet } from "@/lib/symbolic-tradition/group-epithet";
import GatheringScene from "@/components/profile/GatheringScene";
import SignatureCard from "@/components/profile/SignatureCard";
import CircleSynthesis from "@/components/profile/CircleSynthesis";
import CircleToday from "@/components/profile/CircleToday";
import { synthesizeGroup } from "@/lib/symbolic-tradition/group-synthesis";
import { gaEvent } from "@/lib/analytics/ga-event";
import { PAIR_COPY } from "@/lib/symbolic-tradition/pair-copy";
import type { CompatibilityLensId, SymbolicComparisonProfile } from "@/lib/symbolic-tradition";

type Lang = "ko" | "en" | "ja" | "zh" | "fr" | "es";

const COPY = {
  ko: {
    focusHint: "이름을 누르면 그 사람의 선만 남아요. 한 번 더 누르면 모두 보여요.",
    gathered: "{n}명이 모였어요",
    oneMore: "한 명만 더 오면 지도가 그려져요",
    sigHeading: "우리의 무늬",
    sigLead: "각자의 좌표를 궤도 하나로 옮겨 꼬리를 남겼어요. 색에는 일간 오행·별자리 원소·마야 색 계열을 담았어요. 같은 사람들이 모이면 늘 같은 무늬가 나와요.",
    sigSave: "이미지로 저장",
    sigSaved: "이미지를 저장했어요",
    sigBrand: "OIYO · 우리의 지도",
    constellationAria: "관점별로 사람 사이를 이은 별자리",
    lineLegend: "빛이 흐르는 선은 잘 맞물리는 사이, 떨리는 점선은 부딪히는 사이예요.",
    dmLegend: "일간 관점에서는 빛이 기운을 주는 쪽에서 받는 쪽으로 흘러요.",
    title: "우리의 지도",
    sub: "2명부터 10명까지. 생년월일을 적거나 친구 링크를 넣으면 이 브라우저에서만 원이 그려져요.",
    me: "나",
    friend: "친구",
    alias: "별칭",
    date: "생년월일",
    time: "시각 · 모르면 비움",
    city: "도시 · 모르면 비움",
    add: "원에 넣기",
    addMore: "사람 더 넣기",
    useMine: "내 정보로 채우기",
    link: "또는 친구 공유 링크",
    need: "원이 그려지려면 2명이 필요합니다.",
    star: "나 중심",
    all: "전체 연결",
    share: "이 원 공유",
    copied: "원 링크를 복사했어요",
    pair: "이 둘",
    help: "서로 돕는 점",
    care: "조심할 점",
    ask: "오늘 물어볼 것",
    disclaimer: "전통 상징을 대화 소재로 보는 놀이예요. 관계의 성공을 예측하지 않아요.",
    error: "날짜를 확인해 주세요.",
    locationError: "태어난 시각을 입력했다면 출생도시도 선택해 주세요.",
  },
  en: {
    focusHint: "Tap a name to keep only that person’s lines. Tap again to see everyone.",
    gathered: "{n} of you are here",
    oneMore: "One more person and the map appears",
    sigHeading: "Our pattern",
    sigLead: "Each person’s coordinates become an orbit with a trail. Colors weave together day-master, zodiac element, and Maya color families. The same people make the same pattern.",
    sigSave: "Save as image",
    sigSaved: "Image saved",
    sigBrand: "OIYO · Our map",
    constellationAria: "A constellation linking everyone under this lens",
    lineLegend: "Lines with flowing light mesh well; trembling dashed lines rub against each other.",
    dmLegend: "Under the day-master lens, light flows from the one who gives energy to the one who receives it.",
    title: "Our map",
    sub: "Two to ten people. Add a birth date or a friend link. The circle stays in this browser.",
    me: "You",
    friend: "Friend",
    alias: "Nickname",
    date: "Birth date",
    time: "Time · leave blank if unknown",
    city: "City · leave blank if unknown",
    add: "Add to the circle",
    addMore: "Add another person",
    useMine: "Fill in my saved info",
    link: "Or a friend share link",
    need: "The circle needs 2 people to draw.",
    star: "Centered on you",
    all: "All links",
    share: "Share this circle",
    copied: "Circle link copied",
    pair: "These two",
    help: "How they help",
    care: "Watch for",
    ask: "Ask today",
    disclaimer: "A playful reading of traditional symbols. It does not predict a relationship.",
    error: "Check the date.",
    locationError: "If you enter a birth time, choose the birth city too.",
  },
  ja: {
    focusHint: "名前を押すとその人の線だけが残ります。もう一度押すと全員に戻ります。",
    gathered: "{n}人が集まりました",
    oneMore: "あと一人来ると地図が描かれます",
    sigHeading: "わたしたちの模様",
    sigLead: "それぞれの座標を軌道に移し、軌跡を残しました。色には日干の五行・星座のエレメント・マヤの色の系統を重ねています。同じ顔ぶれならいつも同じ模様になります。",
    sigSave: "画像で保存",
    sigSaved: "画像を保存しました",
    sigBrand: "OIYO · 私たちの地図",
    constellationAria: "視点ごとに人と人をつないだ星座",
    lineLegend: "光が流れる線はよくかみ合う間柄、震える点線はぶつかる間柄です。",
    dmLegend: "日干の視点では、光が気を与える側から受け取る側へ流れます。",
    title: "私たちの地図",
    sub: "2人から10人まで。生年月日を入れるか友だちのリンクを貼ると、このブラウザの中だけで円が描かれます。",
    me: "わたし",
    friend: "友だち",
    alias: "ニックネーム",
    date: "生年月日",
    time: "時刻 · わからなければ空欄",
    city: "都市 · わからなければ空欄",
    add: "円に入れる",
    addMore: "もう一人入れる",
    useMine: "保存した自分の情報で入力",
    link: "または友だちの共有リンク",
    need: "円を描くには2人が必要です。",
    star: "わたし中心",
    all: "すべてのつながり",
    share: "この円を共有",
    copied: "円のリンクをコピーしました",
    pair: "この二人",
    help: "支え合えるところ",
    care: "気をつけるところ",
    ask: "今日たずねてみること",
    disclaimer: "伝統的な象徴を話のきっかけとして楽しむものです。関係の成否を予測するものではありません。",
    error: "日付を確認してください。",
    locationError: "出生時刻を入力した場合は、出生都市も選んでください。",
  },
  zh: {
    focusHint: "点一下名字，只留下这个人的连线。再点一下显示全部。",
    gathered: "{n}人已到齐",
    oneMore: "再来一个人就能画出地图",
    sigHeading: "我们的纹样",
    sigLead: "把每个人的坐标化成轨道并留下轨迹。颜色结合了日干五行、星座元素和玛雅颜色类别。同样的人总会形成同样的纹样。",
    sigSave: "保存为图片",
    sigSaved: "图片已保存",
    sigBrand: "OIYO · 我们的地图",
    constellationAria: "按视角连接每个人的星座",
    lineLegend: "有光流动的线表示彼此契合，颤动的虚线表示容易碰撞。",
    dmLegend: "在日干视角下，光从给出能量的人流向接收的人。",
    title: "我们的地图",
    sub: "两人到十人。填写出生日期或粘贴朋友的链接，圆只会画在这个浏览器里。",
    me: "我",
    friend: "朋友",
    alias: "昵称",
    date: "出生日期",
    time: "时间 · 不清楚可留空",
    city: "城市 · 不清楚可留空",
    add: "加入圆中",
    addMore: "再添加一人",
    useMine: "用我保存的信息填写",
    link: "或朋友的分享链接",
    need: "要画出圆需要两个人。",
    star: "以我为中心",
    all: "全部连线",
    share: "分享这个圆",
    copied: "已复制圆的链接",
    pair: "这两位",
    help: "彼此帮得上的地方",
    care: "需要留意的地方",
    ask: "今天可以问问看",
    disclaimer: "这是把传统象征当作聊天话题的玩法，并不预测关系的成败。",
    error: "请检查日期。",
    locationError: "如果填写了出生时间，也请选择出生城市。",
  },
  fr: {
    focusHint: "Touchez un nom pour ne garder que ses lignes. Touchez à nouveau pour tout voir.",
    gathered: "Vous êtes {n}",
    oneMore: "Encore une personne et la carte apparaît",
    sigHeading: "Notre motif",
    sigLead: "Les coordonnées de chacun tracent une orbite. Les couleurs mêlent l’élément du maître du jour, celui du zodiaque et la famille de couleurs maya. Les mêmes personnes donnent le même motif.",
    sigSave: "Enregistrer l’image",
    sigSaved: "Image enregistrée",
    sigBrand: "OIYO · Notre carte",
    constellationAria: "Une constellation qui relie chacun selon cette perspective",
    lineLegend: "Les lignes où la lumière circule s’accordent bien ; les pointillés tremblants se heurtent.",
    dmLegend: "Avec le maître du jour, la lumière va de celui qui donne l’énergie à celui qui la reçoit.",
    title: "Notre carte",
    sub: "De deux à dix personnes. Saisissez une date de naissance ou collez le lien d'un ami : le cercle reste dans ce navigateur.",
    me: "Moi",
    friend: "Ami",
    alias: "Surnom",
    date: "Date de naissance",
    time: "Heure · laissez vide si inconnue",
    city: "Ville · laissez vide si inconnue",
    add: "Ajouter au cercle",
    addMore: "Ajouter une autre personne",
    useMine: "Remplir avec mes infos",
    link: "Ou le lien partagé d'un ami",
    need: "Il faut deux personnes pour tracer le cercle.",
    star: "Centré sur moi",
    all: "Tous les liens",
    share: "Partager ce cercle",
    copied: "Lien du cercle copié",
    pair: "Ces deux-là",
    help: "Ce qu'ils s'apportent",
    care: "À surveiller",
    ask: "À demander aujourd'hui",
    disclaimer: "Une lecture ludique de symboles traditionnels. Elle ne prédit pas une relation.",
    error: "Vérifiez la date.",
    locationError: "Si vous indiquez l’heure de naissance, choisissez aussi la ville de naissance.",
  },
  es: {
    focusHint: "Toca un nombre para dejar solo sus líneas. Tócalo otra vez para ver a todos.",
    gathered: "Sois {n}",
    oneMore: "Una persona más y aparece el mapa",
    sigHeading: "Nuestro patrón",
    sigLead: "Las coordenadas de cada persona trazan una órbita. Los colores combinan el elemento del día, el zodiacal y la familia de color maya. Las mismas personas crean el mismo patrón.",
    sigSave: "Guardar imagen",
    sigSaved: "Imagen guardada",
    sigBrand: "OIYO · Nuestro mapa",
    constellationAria: "Una constelación que une a todos según esta perspectiva",
    lineLegend: "Las líneas con luz que fluye encajan bien; las punteadas que tiemblan chocan.",
    dmLegend: "Con el tronco del día, la luz fluye de quien da la energía a quien la recibe.",
    title: "Nuestro mapa",
    sub: "De dos a diez personas. Escribe una fecha de nacimiento o pega el enlace de una amistad: el círculo se queda en este navegador.",
    me: "Yo",
    friend: "Amistad",
    alias: "Apodo",
    date: "Fecha de nacimiento",
    time: "Hora · déjalo vacío si no la sabes",
    city: "Ciudad · déjalo vacío si no la sabes",
    add: "Añadir al círculo",
    addMore: "Añadir otra persona",
    useMine: "Rellenar con mis datos",
    link: "O el enlace compartido de una amistad",
    need: "Hacen falta dos personas para dibujar el círculo.",
    star: "Centrado en mí",
    all: "Todas las conexiones",
    share: "Compartir este círculo",
    copied: "Enlace del círculo copiado",
    pair: "Estas dos",
    help: "En qué se apoyan",
    care: "Qué vigilar",
    ask: "Qué preguntar hoy",
    disclaimer: "Una lectura lúdica de símbolos tradicionales. No predice una relación.",
    error: "Revisa la fecha.",
    locationError: "Si introduces la hora de nacimiento, elige también la ciudad de nacimiento.",
  },
} as const;

const FALLBACK = COPY.en;

// 2026-09-30 P13: 취향 결과를 함께 보내는 선택 문구. 기본은 꺼 둔다.
const TASTE_SHARE_UI: Record<Lang, { send: (n: number) => string; none: string; received: string }> = {
  ko: { send: (n) => `내 취향 검사 결과 ${n}개도 함께 보내기(음악·우정·가치관)`, none: "함께 보낼 취향 검사 결과가 아직 없어요", received: "함께 온 취향 결과" },
  en: { send: (n) => `Also send my ${n} taste result${n === 1 ? "" : "s"} (music, friendship, values)`, none: "No taste results to send yet", received: "Taste results included" },
  ja: { send: (n) => `私の好みの検査結果 ${n}件も一緒に送る(音楽・友情・価値観)`, none: "一緒に送れる好みの検査結果はまだありません", received: "一緒に届いた好みの結果" },
  zh: { send: (n) => `同时发送我的 ${n} 项喜好测试结果(音乐·友情·价值观)`, none: "还没有可一起发送的喜好测试结果", received: "一同收到的喜好结果" },
  fr: { send: (n) => `Envoyer aussi mes ${n} résultat${n === 1 ? "" : "s"} de goûts (musique, amitié, valeurs)`, none: "Aucun résultat de goûts à envoyer pour l’instant", received: "Résultats de goûts reçus" },
  es: { send: (n) => `Enviar también mis ${n} resultado${n === 1 ? "" : "s"} de gustos (música, amistad, valores)`, none: "Aún no hay resultados de gustos para enviar", received: "Resultados de gustos incluidos" },
};

// 2026-12-15 (고찰 R2): 빈 화면에 예시가 없어 무엇을 얻는지 입력 전에 안 보였고,
// 한 사람이 친구 생일을 전부 넣는 흐름이라 단톡방으로 퍼지지 않았다.
// 예시 모임(가상의 5명, 저장하지 않음) + 초대 링크(개인정보 없이 ?invite=1)를 둔다.
// 친구는 자기 정보만 넣어 기존 암호화·7일 만료 링크로 돌려보낸다 — 서버에 모이는 방은 만들지 않는다.
const INVITE_UI: Record<Lang, { example: string; exampleNote: string; exampleClear: string; invite: string; inviteText: string; inviteCopied: string; joinTitle: string; joinSteps: string[]; joinSend: string; joinSent: string; steps: string[] }> = {
  ko: { example: "예시 모임 5명으로 먼저 보기", exampleNote: "가상의 독서모임 5명으로 그린 예시예요. 저장되지 않아요.", exampleClear: "지우고 우리 모임 그리기", invite: "단톡방에 초대 링크 보내기", inviteText: "우리 모임 원 그려 보자! 링크 열고 내 생일만 넣어서 '내 정보 링크 보내기' 눌러 줘.", inviteCopied: "초대 링크를 복사했어요", joinTitle: "친구가 우리의 지도에 초대했어요", joinSteps: ["아래에 내 별칭·생일·태어난 도시를 넣어요 (시각은 선택)", "'내 정보 링크 보내기'를 눌러 초대한 친구에게 보내요", "링크는 암호화되고 7일 뒤 사라져요"], joinSend: "내 정보 링크 보내기", joinSent: "내 정보 링크를 복사했어요. 초대한 친구에게 붙여 넣어 주세요", steps: ["1. 내 생일 넣기", "2. 초대 링크 보내기", "3. 친구 링크가 오면 원 완성"] },
  en: { example: "See an example group of 5 first", exampleNote: "An example drawn from 5 imaginary book-club members. Nothing is saved.", exampleClear: "Clear and draw our group", invite: "Send an invite link to your group chat", inviteText: "Let's draw our group circle! Open the link, enter just your birthday, and tap 'Send my info link'.", inviteCopied: "Invite link copied", joinTitle: "A friend invited you to Our Map", joinSteps: ["Enter your nickname, birthday and birth city below (time optional)", "Tap 'Send my info link' and send it to the friend who invited you", "The link is encrypted and disappears after 7 days"], joinSend: "Send my info link", joinSent: "Your info link is copied. Paste it to the friend who invited you", steps: ["1. Add your birthday", "2. Send the invite link", "3. Friends' links complete the circle"] },
  ja: { example: "まず5人の例を見る", exampleNote: "架空の読書会5人で描いた例です。保存されません。", exampleClear: "消して私たちの円を描く", invite: "グループチャットに招待リンクを送る", inviteText: "みんなの円を描こう！リンクを開いて誕生日だけ入れて「自分の情報リンクを送る」を押してね。", inviteCopied: "招待リンクをコピーしました", joinTitle: "友だちが「私たちの地図」に招待しました", joinSteps: ["下にニックネーム・誕生日・出生都市を入力（時刻は任意）", "「自分の情報リンクを送る」を押して招待した友だちに送る", "リンクは暗号化され7日後に消えます"], joinSend: "自分の情報リンクを送る", joinSent: "情報リンクをコピーしました。招待した友だちに貼り付けてください", steps: ["1. 自分の誕生日を入れる", "2. 招待リンクを送る", "3. 友だちのリンクが届けば完成"] },
  zh: { example: "先看一个5人示例", exampleNote: "用5位虚构的读书会成员画的示例，不会保存。", exampleClear: "清除并画我们的圈", invite: "把邀请链接发到群聊", inviteText: "一起画我们的圈吧！打开链接，只填自己的生日，再点「发送我的信息链接」。", inviteCopied: "已复制邀请链接", joinTitle: "朋友邀请你加入「我们的地图」", joinSteps: ["在下面填昵称、生日和出生城市（时间可选）", "点「发送我的信息链接」发给邀请你的朋友", "链接经过加密，7天后失效"], joinSend: "发送我的信息链接", joinSent: "已复制信息链接，请粘贴给邀请你的朋友", steps: ["1. 填自己的生日", "2. 发送邀请链接", "3. 朋友的链接回来就画好圈"] },
  fr: { example: "Voir d’abord un exemple à 5", exampleNote: "Exemple tracé avec 5 membres imaginaires d’un club de lecture. Rien n’est enregistré.", exampleClear: "Effacer et dessiner notre groupe", invite: "Envoyer un lien d’invitation au groupe", inviteText: "Dessinons le cercle du groupe ! Ouvre le lien, entre seulement ta date de naissance et touche « Envoyer mon lien ».", inviteCopied: "Lien d’invitation copié", joinTitle: "Un ami vous invite dans Notre carte", joinSteps: ["Entrez votre surnom, votre date et votre ville de naissance (heure facultative)", "Touchez « Envoyer mon lien » et envoyez-le à l’ami qui vous a invité", "Le lien est chiffré et disparaît après 7 jours"], joinSend: "Envoyer mon lien", joinSent: "Votre lien est copié. Collez-le à l’ami qui vous a invité", steps: ["1. Ajoutez votre date", "2. Envoyez le lien d’invitation", "3. Les liens des amis complètent le cercle"] },
  es: { example: "Ver primero un ejemplo de 5", exampleNote: "Ejemplo con 5 miembros imaginarios de un club de lectura. No se guarda nada.", exampleClear: "Borrar y dibujar nuestro grupo", invite: "Enviar enlace de invitación al grupo", inviteText: "¡Dibujemos el círculo del grupo! Abre el enlace, pon solo tu cumpleaños y toca «Enviar mi enlace».", inviteCopied: "Enlace de invitación copiado", joinTitle: "Un amigo te invitó a Nuestro mapa", joinSteps: ["Pon abajo tu apodo, cumpleaños y ciudad de nacimiento (hora opcional)", "Toca «Enviar mi enlace» y envíalo a quien te invitó", "El enlace va cifrado y desaparece a los 7 días"], joinSend: "Enviar mi enlace", joinSent: "Tu enlace está copiado. Pégalo a quien te invitó", steps: ["1. Pon tu cumpleaños", "2. Envía el enlace de invitación", "3. Los enlaces de tus amigos completan el círculo"] },
};

// Imaginary members — fixed so the example always draws the same circle.
const EXAMPLE_MEMBERS: Record<Lang, string[]> = {
  ko: ["민지", "도윤", "서연", "하준", "지아"],
  en: ["Mina", "Leo", "Sara", "Noah", "Ivy"],
  ja: ["ミナ", "レオ", "サラ", "ハル", "アイ"],
  zh: ["小敏", "小乐", "小雅", "小诺", "小艾"],
  fr: ["Mina", "Léo", "Sara", "Noé", "Ivy"],
  es: ["Mina", "Leo", "Sara", "Noé", "Ivy"],
};
const EXAMPLE_DATES = ["1994-03-12", "1991-08-27", "1996-11-03", "1993-01-19", "1997-06-08"];

function examplePeople(lang: Lang): SymbolicGroupParticipant[] {
  return EXAMPLE_DATES.map((date, index) => ({
    ...person(EXAMPLE_MEMBERS[lang][index], comparisonFromCivil({ date }, { astro: true })),
    id: `example-${index + 1}`,
  }));
}

const FRIEND_SHARE_UI: Record<Lang, { accept: string; copied: string; failed: string; inviteBody: string; inviteTitle: string; share: string }> = {
  ko: { share: "이 친구 정보 암호화 링크", copied: "친구 링크를 복사했어요", failed: "암호화 링크를 만들지 못했어요", inviteTitle: "친구가 출생정보를 공유했어요", inviteBody: "별칭·생년월일·시각·출생도시가 암호화되어 전달됐어요. 확인하면 이 브라우저의 원에 추가됩니다.", accept: "확인하고 원에 추가" },
  en: { share: "Copy encrypted friend link", copied: "Friend link copied", failed: "Could not create the encrypted link", inviteTitle: "A friend shared birth details", inviteBody: "A nickname, birth date, time, and city arrived encrypted. Accepting adds them to this browser's circle.", accept: "Review and add to circle" },
  ja: { share: "友だち情報の暗号化リンク", copied: "友だちリンクをコピーしました", failed: "暗号化リンクを作成できませんでした", inviteTitle: "友だちが出生情報を共有しました", inviteBody: "ニックネーム・生年月日・時刻・出生都市が暗号化されています。確認するとこのブラウザの円に追加されます。", accept: "確認して円に追加" },
  zh: { share: "复制好友信息加密链接", copied: "已复制好友链接", failed: "无法创建加密链接", inviteTitle: "好友分享了出生信息", inviteBody: "昵称、出生日期、时间和城市已加密传送。确认后会加入此浏览器中的关系圈。", accept: "确认并加入关系圈" },
  fr: { share: "Copier le lien chiffré de l’ami", copied: "Lien de l’ami copié", failed: "Impossible de créer le lien chiffré", inviteTitle: "Un ami a partagé ses données de naissance", inviteBody: "Un surnom, la date, l’heure et la ville de naissance ont été transmis chiffrés. Accepter les ajoute au cercle de ce navigateur.", accept: "Vérifier et ajouter au cercle" },
  es: { share: "Copiar enlace cifrado del amigo", copied: "Enlace del amigo copiado", failed: "No se pudo crear el enlace cifrado", inviteTitle: "Un amigo compartió datos de nacimiento", inviteBody: "El apodo, la fecha, la hora y la ciudad de nacimiento llegaron cifrados. Al aceptar se añaden al círculo de este navegador.", accept: "Revisar y añadir al círculo" },
};



function person(label: string, profile: SymbolicComparisonProfile): SymbolicGroupParticipant {
  return { id: `p-${Math.random().toString(36).slice(2, 8)}`, label: label.trim().slice(0, 24) || "?", profile };
}

/**
 * 별칭은 선택 입력이다. 비우면 예전에는 전원이 같은 말("친구")이 됐고,
 * 원에도 궤도에도 범례에도 "친구 친구 친구 친구"가 늘어서서 누가 누구인지
 * 알 수 없었다 — 2026-09-21 세운 지적. 비워 두더라도 서로 구분되게 짓는다.
 * 원을 만드는 사람이 보통 자기부터 넣으므로 첫 자리는 "나"다.
 */
function defaultLabel(copy: { friend: string; me: string }, index: number): string {
  if (index === 0) return copy.me;
  return `${copy.friend} ${index}`;
}

export default function CircleGathering({ locale }: { locale: string }) {
  const lang = (["ko", "en", "ja", "zh", "fr", "es"].includes(locale) ? locale : "en") as Lang;
  // 2026-09-04: `lang === "ko" ? COPY.ko : FALLBACK` 이었다. COPY 에 ko·en 만
  // 있던 시절의 분기라, ja·zh·fr·es 를 채워도 영어가 나갔다. 이제 로케일을
  // 그대로 찾고, 없는 것만 영어로 떨군다.
  const copy = COPY[lang] ?? FALLBACK;
  const [people, setPeople] = useState<SymbolicGroupParticipant[]>([]);
  const [centerId, setCenterId] = useState("");
  const [lens, setLens] = useState<CompatibilityLensId>("five-elements");
  const [alias, setAlias] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [cityId, setCityId] = useState("");
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  // 2026-09-28 O5 감사: 나의 지도에 생년월일·시각·도시를 저장해 둬도 원에 나를 넣으려면 다시 적어야 했다.
  // 친구 입력칸이기도 해서 자동으로 채우지 않고, 저장된 내 정보를 한 번에 옮기는 버튼만 둔다.
  const { parsed: myBirth, profile: myProfile } = useProfilePrefill();
  const fillMine = () => {
    if (!myBirth) return;
    const pad = (n: number) => String(n).padStart(2, "0");
    setAlias(copy.me);
    setDate(`${myBirth.year}-${pad(myBirth.month)}-${pad(myBirth.day)}`);
    setTime(myBirth.hour === null ? "" : `${pad(myBirth.hour)}:${pad(myBirth.minute ?? 0)}`);
    const record = resolveBirthRecord(myProfile);
    const city = CITIES.find((candidate) => candidate.id === myProfile.birthCityId)
      ?? CITIES.find((candidate) => candidate.zoneId === record?.zoneId && candidate.lon === record?.longitude)
      ?? null;
    setCityId(city?.id ?? "");
    setSelectedCity(city);
    setError("");
  };
  const [link, setLink] = useState("");
  const [error, setError] = useState("");
  const [picked, setPicked] = useState<null | { from: string; to: string }>(null);
  const [copied, setCopied] = useState(false);
  const [friendShareState, setFriendShareState] = useState<"copied" | "failed" | "idle">("idle");
  const [sendTastes, setSendTastes] = useState(false);
  const [myTastes, setMyTastes] = useState<SharedTaste[]>([]);
  useEffect(() => setMyTastes(collectMyTastes(listStoredTestResults())), []);
  const [pendingFriend, setPendingFriend] = useState<FriendBirthShare | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const invite = INVITE_UI[lang];
  // 예시 모임은 보여 주기만 하고 저장하지 않는다(아래 저장 effect).
  const [example, setExample] = useState(false);
  // ?invite=1 로 들어온 친구 — 자기 정보만 넣어 돌려보내는 화면을 먼저 보여 준다.
  const [joining, setJoining] = useState(false);
  const [inviteState, setInviteState] = useState<"copied" | "idle">("idle");
  useEffect(() => {
    if (new URL(window.location.href).searchParams.get("invite") === "1") setJoining(true);
  }, []);
  const showExample = () => {
    setPeople(examplePeople(lang));
    setExample(true);
    gaEvent("circle_example_open", { locale: lang });
  };
  const clearExample = () => {
    setPeople([]);
    setExample(false);
  };
  const sendInvite = async () => {
    const url = `${window.location.origin}/${lang}/circle/?invite=1`;
    gaEvent("circle_invite_send", { locale: lang });
    if (navigator.share) {
      try {
        await navigator.share({ title: copy.title, text: invite.inviteText, url });
        return;
      } catch (shareError) {
        if (shareError instanceof DOMException && shareError.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(`${invite.inviteText} ${url}`);
      setInviteState("copied");
      window.setTimeout(() => setInviteState("idle"), 2500);
    } catch {
      setError(copy.error);
    }
  };
  // 공유 링크가 실어 온 날 — "오늘의 우리"가 여는 날이 아니라 공유한 날을 먼저 보여 준다.
  const [sharedDay, setSharedDay] = useState<string | null>(null);

  useEffect(() => {
    const boot = async () => {
      try {
        const hash = window.location.hash;
        const params = new URLSearchParams(hash.replace(/^#/, ""));
        const group = params.get("group");
        if (group) {
          const snapshot = decodeSymbolicGroupSnapshot(group);
          if (snapshot) {
            setPeople(snapshot.participants);
            setCenterId(snapshot.centerId);
            const day = params.get("day");
            if (day && /^\d{4}-\d{2}-\d{2}$/.test(day)) setSharedDay(day);
            return;
          }
        }
        const direct = readSymbolicShareFragment(hash);
        let profile: SymbolicComparisonProfile | null = direct?.ok ? direct.artifact.profile : null;
        if (!profile) {
          const share = new URL(window.location.href).searchParams.get("share");
          if (share) {
            const encrypted = await readEncryptedShortShare(share, hash);
            if (encrypted.ok) profile = encrypted.artifact.profile;
          }
        }
        if (profile) {
          setPeople([person(copy.me, profile)]);
          return;
        }
        const encryptedResultId = new URL(window.location.href).searchParams.get("result");
        if (encryptedResultId) {
          const encryptedResult = await readEncryptedResultPermalink(encryptedResultId, hash);
          if (encryptedResult.ok && encryptedResult.result.toolId === FRIEND_BIRTH_SHARE_TOOL_ID) {
            const friend = parseFriendBirthShare(encryptedResult.result.state);
            if (friend) {
              setPendingFriend(friend);
              return;
            }
          }
        }
        const draft = loadCircleDraft(window.localStorage);
        if (draft) {
          setPeople(draft.participants);
          setCenterId(draft.centerId);
        }
      } finally {
        setHydrated(true);
      }
    };
    void boot();
  }, [copy.me]);

  useEffect(() => {
    if (!hydrated || pendingFriend || example) return;
    try {
      saveCircleDraft(window.localStorage, { centerId, participants: people });
    } catch {
      // Private browsing and storage quotas may reject writes. The circle still
      // works for this session, so persistence remains a progressive feature.
    }
  }, [centerId, example, hydrated, pendingFriend, people]);

  const activeCenterId = resolveGroupCenterId(people, centerId);
  const snapshot = useMemo(
    () => (people.length >= 2 ? createSymbolicGroupSnapshot(people, { centerId: activeCenterId }) : null),
    [activeCenterId, people],
  );
  // 쌍 해설은 목록으로 고른다. 예전에는 2D 노드 그래프의 간선을 눌러 골랐는데,
  // 그 그래프가 궤도와 같은 것을 두 번 그리고 있어 걷어냈다. "나 중심 / 전체
  // 연결" 토글도 그 그래프의 간선 범위만 바꾸던 것이라 함께 없앴다.
  const edges = snapshot ? allPairEdges(snapshot, lens) : [];
  const synthesis = useMemo(
    () => (people.length >= 2 ? synthesizeGroup(people) : null),
    [people],
  );

  const addByDate = () => {
    if (time && !selectedCity && !cityId) {
      setError(copy.locationError);
      return;
    }
    try {
      const profile = comparisonFromCivil({ city: selectedCity ?? undefined, cityId: cityId || undefined, date, time: time || undefined }, { astro: true });
      const base = person(alias || defaultLabel(copy, people.length), profile);
      // 2026-09-30 P13: 내 출생 정보와 같으면 이 사람은 나다 — 두 사람 보기에서 저장된 내 취향을 쓴다.
      const two = (n: number) => String(n).padStart(2, "0");
      const myDate = myBirth ? `${myBirth.year}-${two(myBirth.month)}-${two(myBirth.day)}` : "";
      const next = myDate && date === myDate ? { ...base, self: true } : base;
      const wasExample = example;
      setExample(false);
      setPeople((current) => {
        const base = wasExample ? [] : current;
        if (base.length >= 10) return base;
        const list = [...base, next];
        if (!centerId) setCenterId(next.id);
        return list;
      });
      setAlias("");
      setDate("");
      setTime("");
      setCityId("");
      setSelectedCity(null);
      setError("");
    } catch {
      setError(copy.error);
    }
  };

  const shareFriendBirth = async () => {
    setFriendShareState("idle");
    const friend = parseFriendBirthShare({ alias, city: selectedCity, date, schemaVersion: 1, time: time || null, tastes: sendTastes ? myTastes : undefined });
    if (!friend) {
      setError(copy.error);
      return;
    }
    try {
      const { url } = await createEncryptedResultPermalink(FRIEND_BIRTH_SHARE_TOOL_ID, friend, { pageUrl: window.location.href });
      if (joining) gaEvent("circle_invite_reply", { locale: lang });
      if (joining && navigator.share) {
        try {
          await navigator.share({ title: copy.title, url });
          return;
        } catch (shareError) {
          if (shareError instanceof DOMException && shareError.name === "AbortError") return;
        }
      }
      await navigator.clipboard.writeText(url);
      setFriendShareState("copied");
      window.setTimeout(() => setFriendShareState("idle"), 2500);
    } catch {
      setFriendShareState("failed");
    }
  };

  const acceptPendingFriend = () => {
    if (!pendingFriend) return;
    if (pendingFriend.time && !pendingFriend.city) {
      setError(copy.locationError);
      return;
    }
    try {
      const profile = comparisonFromCivil({ city: pendingFriend.city, date: pendingFriend.date, time: pendingFriend.time || undefined }, { astro: true });
      const friend = { ...person(pendingFriend.alias, profile), ...(pendingFriend.tastes?.length ? { tastes: pendingFriend.tastes } : {}) };
      setPeople((current) => current.length >= 10 ? current : [...current, friend]);
      setPendingFriend(null);
      setError("");
    } catch {
      setError(copy.error);
    }
  };

  const addByLink = async () => {
    try {
      const url = new URL(link);
      const direct = readSymbolicShareFragment(url.hash);
      let profile: SymbolicComparisonProfile | null = direct?.ok ? direct.artifact.profile : null;
      if (!profile) {
        const id = url.searchParams.get("share") ?? url.pathname.match(/\/c\/([A-Za-z0-9_-]{22})/)?.[1];
        if (id) {
          const encrypted = await readEncryptedShortShare(id, url.hash);
          if (encrypted.ok) profile = encrypted.artifact.profile;
        }
      }
      if (!profile) throw new Error("bad");
      const next = person(alias || defaultLabel(copy, people.length), profile);
      setPeople((current) => (current.length >= 10 ? current : [...current, next]));
      setAlias("");
      setLink("");
      setError("");
    } catch {
      setError(copy.error);
    }
  };

  const share = async () => {
    gaEvent("circle_share", { people: String(people.length) });
    if (!snapshot) return;
    // 공유한 사람의 오늘(로컬 날짜)을 함께 싣는다. 받는 사람이 다른 날 열어도 같은 "오늘의 우리"를 먼저 본다.
    const now = new Date();
    const day = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const url = `${window.location.origin}/${locale}/circle/${symbolicGroupFragment(snapshot)}&day=${day}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: copy.title, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
      }
    }
    await navigator.clipboard.writeText(url);
    setCopied(true);
  };

  const pickedEdge = picked && snapshot
    ? snapshot.edges.find((edge) => edge.lens === lens && ((edge.from === picked.from && edge.to === picked.to) || (edge.from === picked.to && edge.to === picked.from)))
    : null;
  const pairCopy = pickedEdge
    ? PAIR_COPY[lang][`${pickedEdge.lens}:${pickedEdge.relation}`] ?? PAIR_COPY[lang]["sun-sign:distinct"]
    : null;

  const field = "h-12 w-full rounded-2xl border border-border bg-surface-subtle px-4 text-base font-semibold text-foreground";

  return <main>
    {/* 2026-09-30 2-15: 머리 그림 한 자리에서 상태를 보여 준다 — 아직 아무도 없으면 빈 자리가
        있는 궤도(초대 전), 한 명이라도 들어오면 모임 궤도. 두 장을 따로 쌓지 않는다. */}
    <img
      src={people.length === 0 ? "/images/oiyo-imagegen/hero/invite-empty-orbit.webp" : "/images/oiyo-imagegen/hero/group-circle-orbit.webp"}
      alt="" width={1200} height={675} decoding="async"
      className={`mb-6 block h-auto w-full rounded-2xl border border-border object-cover ${people.length === 0 ? "max-h-56" : "max-h-24 sm:max-h-40"}`}
    />
    <header className="text-center">
      <h1 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl">{copy.title}</h1>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{copy.sub}</p>
    </header>

    {/* A6 모이는 순간 — 사람이 들어올 때마다 날아와 궤도에 앉는다. */}
    {people.length > 0 && (
      <GatheringScene
        people={people.map((item) => ({ id: item.id, label: item.label, element: dayMasterOf(item.profile) }))}
        caption={people.length < 2 ? copy.oneMore : copy.gathered.replace("{n}", String(people.length))}
      />
    )}

    {joining && !pendingFriend && <section className="mt-5 rounded-3xl border border-primary bg-card p-4">
      <h2 className="text-base font-black text-foreground">🫂 {invite.joinTitle}</h2>
      <ol className="mt-2 space-y-1 text-sm leading-6 text-foreground">
        {invite.joinSteps.map((step, index) => <li key={step}><span className="font-black text-primary">{index + 1}.</span> {step}</li>)}
      </ol>
    </section>}

    {/* 빈 화면: 무엇을 얻는지 먼저 보여 주는 예시와 세 걸음 */}
    {people.length === 0 && !joining && !pendingFriend && <section className="mt-5 rounded-3xl border border-border bg-card p-4 text-center">
      <p className="text-xs font-bold text-muted-foreground">{invite.steps.join(" · ")}</p>
      <button type="button" onClick={showExample} className="mt-3 min-h-11 w-full rounded-2xl border border-primary text-sm font-black text-primary">{invite.example}</button>
    </section>}

    {example && <div role="status" className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-surface-subtle px-4 py-3 text-sm">
      <span className="font-bold text-foreground">{invite.exampleNote}</span>
      <button type="button" onClick={clearExample} className="min-h-11 shrink-0 font-black text-primary underline underline-offset-2">{invite.exampleClear}</button>
    </div>}

    <ul className="mt-5 flex flex-wrap gap-2">{people.map((item) => (
      <li key={item.id} className="flex min-h-11 max-w-full items-center rounded-full border border-border bg-card pl-4">
        {/* 중심 인물 개념은 2026-09-21 에 걷어냈다. 스냅숏 형식의 centerId 자리만 남는다. */}
        <span className="min-w-0 truncate text-sm font-black text-foreground">{item.label}</span>
        <button type="button" aria-label={`${item.label} ✕`} onClick={() => setPeople((current) => current.filter((row) => row.id !== item.id))} className="h-11 w-11 shrink-0 text-muted-foreground"><Trash2 className="mx-auto h-4 w-4" /></button>
      </li>
    ))}</ul>

    {/* 2026-12-14: 사람 목록과 넣는 칸을 결과 위로 올렸다. 예전엔 결과(4명이면 만 픽셀)
        아래에 있어 누가 들어 있는지, 어디서 더 넣는지 찾기 어려웠다. 2명이 차면 접어 둔다. */}
    {people.length < 10 && <details open={people.length < 2 || joining || undefined} className="group mt-4 rounded-3xl border border-border bg-card">
      <summary className={`min-h-12 cursor-pointer list-none items-center justify-center gap-2 px-4 text-sm font-black text-primary [&::-webkit-details-marker]:hidden ${people.length < 2 || joining ? "hidden" : "flex"}`}><Plus className="h-4 w-4" />{copy.addMore}</summary>
      <div className={`space-y-3 px-4 pb-4 ${people.length < 2 || joining ? "pt-4" : ""}`}>
      {myBirth && !date && !people.some((row) => row.label === copy.me) && <button type="button" onClick={fillMine} className="min-h-11 w-full rounded-2xl border border-primary text-sm font-black text-primary">{copy.useMine}</button>}
      <label className="block text-sm font-bold text-foreground">{copy.alias}<input placeholder={copy.alias} value={alias} maxLength={24} onChange={(event) => setAlias(event.target.value)} className={`mt-1 ${field}`} /></label>
      <label className="block text-sm font-bold text-foreground">{copy.date}<input type="date" value={date} onChange={(event) => setDate(event.target.value)} className={`mt-1 ${field}`} /></label>
      <label className="block text-sm font-bold text-foreground">{copy.time}<input type="time" value={time} onChange={(event) => setTime(event.target.value)} className={`mt-1 ${field}`} /></label>
      <CityField
        id="circle-city"
        locale={lang}
        value={cityId}
        selected={selectedCity}
        onChange={(id, city) => { setCityId(id); setSelectedCity(city); }}
        copy={{ label: copy.city }}
      />
      {/* 초대받은 친구에게는 「원에 추가」보다 「내 정보 보내기」가 본론이다 */}
      {joining ? (
        <button type="button" onClick={() => void shareFriendBirth()} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary-strong text-sm font-black text-white"><Share2 className="h-4 w-4" />{friendShareState === "copied" ? invite.joinSent : invite.joinSend}</button>
      ) : (
        <button type="button" onClick={addByDate} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary-strong text-sm font-black text-white"><Plus className="h-4 w-4" />{copy.add}</button>
      )}
      <label className={`flex items-start gap-2 text-xs leading-5 ${myTastes.length ? "text-foreground" : "text-muted-foreground"}`}>
        <input type="checkbox" className="mt-0.5 h-4 w-4 accent-green-700" checked={sendTastes && myTastes.length > 0} disabled={!myTastes.length} onChange={(event) => setSendTastes(event.target.checked)} />
        <span>{myTastes.length ? TASTE_SHARE_UI[lang].send(myTastes.length) : TASTE_SHARE_UI[lang].none}</span>
      </label>
      {joining ? (
        <button type="button" onClick={addByDate} className="min-h-11 w-full rounded-2xl border border-primary text-sm font-black text-primary">{copy.add}</button>
      ) : (
        <button type="button" onClick={() => void shareFriendBirth()} className="min-h-11 w-full rounded-2xl border border-primary text-sm font-black text-primary">
          {friendShareState === "copied" ? FRIEND_SHARE_UI[lang].copied : FRIEND_SHARE_UI[lang].share}
        </button>
      )}
      {friendShareState === "failed" && <p role="alert" className="text-xs text-red-700">{FRIEND_SHARE_UI[lang].failed}</p>}
      <input aria-label={copy.link} placeholder={copy.link} value={link} onChange={(event) => setLink(event.target.value)} className={field} />
      <button type="button" onClick={() => void addByLink()} className="min-h-11 w-full rounded-2xl border border-primary text-sm font-black text-primary">{copy.link}</button>
      {error && <p role="alert" className="text-sm font-bold text-red-700">{error}</p>}
      </div>
    </details>}


    {!snapshot && !joining && <p className="mt-4 rounded-2xl bg-surface-subtle px-4 py-3 text-center text-sm font-bold text-foreground">{copy.need}</p>}

    {!joining && !example && <button type="button" onClick={() => void sendInvite()} className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-primary bg-card text-sm font-black text-primary">
      <Share2 className="h-4 w-4" />{inviteState === "copied" ? invite.inviteCopied : invite.invite}
    </button>}

    {pendingFriend && <div className="mt-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950" role="alert">
      <p className="font-black">{FRIEND_SHARE_UI[lang].inviteTitle}</p>
      <p className="mt-1 text-sm leading-6">{FRIEND_SHARE_UI[lang].inviteBody}</p>
      <dl className="mt-3 grid gap-1 text-sm sm:grid-cols-2">
        <div><dt className="inline font-bold">{copy.alias}: </dt><dd className="inline">{pendingFriend.alias}</dd></div>
        <div><dt className="inline font-bold">{copy.date}: </dt><dd className="inline">{pendingFriend.date}</dd></div>
        <div><dt className="inline font-bold">{copy.time}: </dt><dd className="inline">{pendingFriend.time ?? "—"}</dd></div>
        <div><dt className="inline font-bold">{copy.city}: </dt><dd className="inline">{pendingFriend.city.label[lang]}</dd></div>
      </dl>
      {pendingFriend.tastes?.length ? (
        <div className="mt-3 text-sm">
          <p className="font-bold">{TASTE_SHARE_UI[lang].received}</p>
          <ul className="mt-1 list-disc pl-5">
            {pendingFriend.tastes.map((taste) => <li key={taste.testId}>{taste.title} — {taste.label}</li>)}
          </ul>
        </div>
      ) : null}
      <button type="button" onClick={acceptPendingFriend} className="mt-3 min-h-11 rounded-xl bg-amber-800 px-4 py-2 text-sm font-black text-white">
        {FRIEND_SHARE_UI[lang].accept}
      </button>
    </div>}

    {synthesis && <CircleSynthesis locale={locale} synthesis={synthesis} members={people} />}
    {/* 두 명뿐이면 두 사람 보기가 이 원의 본론이다 — 바로 들어갈 수 있게 */}
    {people.length === 2 && (
      <a
        href={`/${locale}/circle/pair/?a=${encodeURIComponent(people[0].id)}&b=${encodeURIComponent(people[1].id)}`}
        className="mt-6 flex items-center justify-between gap-3 rounded-[2rem] bg-[#141c16] px-5 py-5 text-white transition-transform hover:-translate-y-0.5"
      >
        <span>
          <span className="block text-[11px] font-bold uppercase tracking-wide text-white/60">{PAIR_COPY_FULL[lang].pageTitle}</span>
          <span className="mt-1 block text-lg font-black">{fill(PAIR_COPY_FULL[lang].ctaPair, { a: people[0].label, b: people[1].label })}</span>
        </span>
        <span aria-hidden="true" className="text-2xl">→</span>
      </a>
    )}
    {synthesis && <CircleToday locale={locale} members={people} synthesis={synthesis} sharedDate={sharedDay} />}

    {snapshot && <section className="mt-8 rounded-[2rem] border border-border bg-[var(--surface-subtle)] p-4 sm:p-7">
      <div className="flex gap-2 overflow-x-auto pb-1">{(Object.keys(LENS[lang]) as CompatibilityLensId[]).map((id) => (
        <button key={id} type="button" onClick={() => { setLens(id); gaEvent("circle_lens_select", { lens: id }); }} className={`min-h-11 shrink-0 rounded-full px-4 text-xs font-black ${lens === id ? "bg-primary-strong text-white" : "border border-border bg-card text-foreground"}`}>{LENS[lang][id]}</button>
      ))}</div>
      {/* 쌍 목록 — 누르면 아래에 그 둘의 해설이 열린다. */}
      <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
        {edges.map((edge) => {
          const isPicked = picked && ((picked.from === edge.from && picked.to === edge.to) || (picked.from === edge.to && picked.to === edge.from));
          const copyFor = PAIR_COPY[lang][`${edge.lens}:${edge.relation}`];
          return (
            <li key={`${edge.from}-${edge.to}`}>
              <button
                type="button"
                onClick={() => { setPicked({ from: edge.from, to: edge.to }); gaEvent("circle_pair_open", { lens: edge.lens, relation: edge.relation }); }}
                className={`flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border px-3 text-left text-xs ${isPicked ? "border-primary bg-primary/10" : "border-border bg-card"}`}
              >
                <span className="min-w-0 truncate font-bold text-foreground">
                  {people.find((item) => item.id === edge.from)?.label} · {people.find((item) => item.id === edge.to)?.label}
                </span>
                <span className="shrink-0 font-black text-primary-strong">{copyFor?.label ?? edge.relation}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {/* A2 별자리 선 — 고른 관점의 관계를 선의 모양으로. 총점을 만들지 않는다. */}
      <div className="mt-4">
        <ConstellationLines
          people={people.map((item) => ({ id: item.id, label: item.label }))}
          edges={edges}
          directions={lens === "day-master" ? dayMasterLinks(people) : null}
          picked={picked}
          ariaLabel={copy.constellationAria}
          focusHint={copy.focusHint}
        />
        <p className="mt-2 text-center text-xs leading-relaxed text-muted-foreground">
          {copy.lineLegend}{lens === "day-master" ? ` ${copy.dmLegend}` : ""}
        </p>
      </div>
      {pairCopy && pickedEdge && <article className="mt-4 rounded-3xl bg-card p-4">
        <p className="text-xs font-black uppercase tracking-wider text-primary">{copy.pair} · {pickedEdge.harmonyIndex}</p>
        <h2 className="mt-1 text-lg font-black text-foreground">{pairCopy.label}</h2>
        <p className="mt-2 text-sm"><span className="font-black">{copy.help}.</span> {pairCopy.help}</p>
        <p className="mt-1 text-sm"><span className="font-black">{copy.care}.</span> {pairCopy.care}</p>
        <p className="mt-1 text-sm"><span className="font-black">{copy.ask}.</span> {pairCopy.ask}</p>
        {/* 두 사람 보기로 — 이름·장면·달력·아홉 관점을 한 장에서 */}
        <a
          href={`/${locale}/circle/pair/?a=${encodeURIComponent(pickedEdge.from)}&b=${encodeURIComponent(pickedEdge.to)}`}
          className="mt-3 flex min-h-11 items-center justify-center rounded-2xl border border-primary text-sm font-black text-primary"
        >
          {fill(PAIR_COPY_FULL[lang].ctaPair, { a: people.find((item) => item.id === pickedEdge.from)?.label ?? "", b: people.find((item) => item.id === pickedEdge.to)?.label ?? "" })} →
        </a>
      </article>}
      <button type="button" onClick={() => void share()} className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary-strong text-sm font-black text-white"><Share2 className="h-4 w-4" />{copy.share}</button>
      {copied && <p className="mt-2 text-center text-xs font-black text-primary">{copy.copied}</p>}
    </section>}

    {/* A5 궤적 서명 — 모임마다 다른 무늬. 공유 이미지로 저장할 수 있다. */}
    {synthesis && snapshot && (
      <SignatureCard
        people={people.map((item) => ({ id: item.id, label: item.label, element: dayMasterOf(item.profile), sunElement: item.profile.sunSign.element, mayanColor: item.profile.mayanKin?.color, orbit: signatureOrbit(item.profile) }))}
        title={groupEpithet(synthesis, lang).title}
        copy={{ heading: copy.sigHeading, lead: copy.sigLead, save: copy.sigSave, saved: copy.sigSaved, brand: copy.sigBrand }}
      />
    )}

    <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-5 text-muted-foreground">{copy.disclaimer}</p>
  </main>;
}
