import type { Locale } from '../../i18n';

type Copy = {
  title: string; lead: string; eyebrow: string; places: Record<'montblanc-midi' | 'montblanc-summit' | 'balwang-summit', string>;
  start: string; again: string; choose: string; loading: string; noWebgl: string; left: string; right: string; brake: string;
  keys: string; alt: string; speed: string; time: string; resultTitle: string; resultEdge: string; resultStopped: string;
  dist: string; drop: string; top: string; how: string; about: string; data: string; safety: string; back: string;
};

export const skiCopy: Record<Locale, Copy> = {
  ko: {
    title: '실제 지형 스키', lead: '몽블랑과 용평 발왕산의 진짜 높이 자료 위에서 정상부터 미끄러져 내려가요.', eyebrow: 'OIYO 실험실',
    places: { 'montblanc-midi': '몽블랑 · 에귀 뒤 미디(약 3,700m)', 'montblanc-summit': '몽블랑 · 정상(4,806m)', 'balwang-summit': '용평 · 발왕산 정상(1,458m)' },
    start: '출발', again: '다시 타기', choose: '출발할 곳', loading: '지형을 불러오고 있어요', noWebgl: '이 기기에서는 3D 화면을 그릴 수 없어요.',
    left: '왼쪽', right: '오른쪽', brake: '감속', keys: '← → 방향, ↓ 또는 스페이스 감속. 휴대폰은 아래 버튼을 눌러요.',
    alt: '고도', speed: '속도', time: '시간', resultTitle: '도착했어요', resultEdge: '지도 끝에 닿았어요.', resultStopped: '평평한 곳에서 멈췄어요.',
    dist: '달린 거리', drop: '내려온 높이', top: '최고 속도',
    how: '지형은 위성·측량으로 만든 공개 높이 자료를 30~40m 간격 격자로 줄여 그렸어요. 스키 움직임은 경사에 따른 중력, 눈 마찰, 공기 저항만 넣은 놀이용 계산이에요.',
    about: 'Claude로 만든 "실제 몽블랑 지형 스키 시뮬레이터" 사례를 따라 만들어 본 실험이에요.',
    data: '높이 자료: AWS Terrain Tiles(Mapzen), 원자료 SRTM·EU-DEM 등. 눈·바위 색은 경사와 높이로 칠한 것이고 실제 눈 상태나 스키 코스가 아니에요.',
    safety: '실제 몽블랑 정상 활강은 전문 산악인만 하는 위험한 길이에요. 여기서는 화면 속에서만 즐겨 주세요.', back: 'OIYO로 돌아가기',
  },
  en: {
    title: 'Real-terrain ski', lead: 'Ski down from the top on real elevation data of Mont Blanc and Balwangsan (Yongpyong, Korea).', eyebrow: 'OIYO labs',
    places: { 'montblanc-midi': 'Mont Blanc · Aiguille du Midi (~3,700 m)', 'montblanc-summit': 'Mont Blanc · summit (4,806 m)', 'balwang-summit': 'Yongpyong · Balwangsan summit (1,458 m)' },
    start: 'Drop in', again: 'Ski again', choose: 'Start from', loading: 'Loading terrain', noWebgl: 'This device cannot draw the 3D view.',
    left: 'Left', right: 'Right', brake: 'Slow', keys: '← → to steer, ↓ or Space to slow down. On a phone, use the buttons below.',
    alt: 'Altitude', speed: 'Speed', time: 'Time', resultTitle: 'Run complete', resultEdge: 'You reached the edge of the map.', resultStopped: 'You came to a stop on flat ground.',
    dist: 'Distance', drop: 'Vertical drop', top: 'Top speed',
    how: 'The terrain is public elevation data from satellites and surveys, resampled to a 30–40 m grid. The skiing uses only slope gravity, snow friction and air drag: a toy model, not a real simulator.',
    about: 'An experiment inspired by a "ski simulator on real Mont Blanc terrain" built with Claude.',
    data: 'Elevation: AWS Terrain Tiles (Mapzen), from SRTM, EU-DEM and others. Snow and rock colours come from slope and height; they are not real snow conditions or ski runs.',
    safety: 'Skiing from the real Mont Blanc summit is a dangerous descent for expert mountaineers. Enjoy it on screen only.', back: 'Back to OIYO',
  },
  ja: {
    title: '本物の地形でスキー', lead: 'モンブランと韓国・龍平の発旺山の実際の標高データの上を、山頂から滑り降ります。', eyebrow: 'OIYO ラボ',
    places: { 'montblanc-midi': 'モンブラン・エギーユ・デュ・ミディ(約3,700m)', 'montblanc-summit': 'モンブラン・山頂(4,806m)', 'balwang-summit': '龍平・発旺山 山頂(1,458m)' },
    start: 'スタート', again: 'もう一度', choose: 'スタート地点', loading: '地形を読み込んでいます', noWebgl: 'この端末では3D表示ができません。',
    left: '左', right: '右', brake: '減速', keys: '← → で方向、↓ かスペースで減速。スマホは下のボタンを押します。',
    alt: '標高', speed: '速度', time: '時間', resultTitle: 'ゴール', resultEdge: '地図の端に着きました。', resultStopped: '平らな所で止まりました。',
    dist: '滑った距離', drop: '下った高さ', top: '最高速度',
    how: '地形は衛星・測量による公開標高データを30〜40m間隔の格子にして描いています。スキーの動きは斜面の重力・雪の摩擦・空気抵抗だけの遊び用の計算です。',
    about: 'Claudeで作られた「本物のモンブラン地形のスキーシミュレーター」の事例をまねた実験です。',
    data: '標高データ:AWS Terrain Tiles(Mapzen)、元データはSRTM・EU-DEMなど。雪と岩の色は傾きと高さで塗ったもので、実際の積雪やコースではありません。',
    safety: '実際のモンブラン山頂からの滑降は熟練登山家だけが行う危険なルートです。画面の中だけで楽しんでください。', back: 'OIYOへ戻る',
  },
  zh: {
    title: '真实地形滑雪', lead: '在勃朗峰和韩国龙平发旺山的真实高程数据上，从山顶一路滑下。', eyebrow: 'OIYO 实验室',
    places: { 'montblanc-midi': '勃朗峰 · 南针峰(约3,700米)', 'montblanc-summit': '勃朗峰 · 峰顶(4,806米)', 'balwang-summit': '龙平 · 发旺山顶(1,458米)' },
    start: '出发', again: '再滑一次', choose: '出发地点', loading: '正在加载地形', noWebgl: '此设备无法绘制3D画面。',
    left: '左', right: '右', brake: '减速', keys: '← → 转向，↓ 或空格减速。手机请按下方按钮。',
    alt: '海拔', speed: '速度', time: '时间', resultTitle: '到达', resultEdge: '到达地图边缘。', resultStopped: '在平地停下了。',
    dist: '滑行距离', drop: '下降高度', top: '最高速度',
    how: '地形来自卫星和测量的公开高程数据，重采样为30–40米网格。滑雪动作只计算坡度重力、雪面摩擦和空气阻力，是娱乐用的近似。',
    about: '模仿用Claude制作的“基于真实勃朗峰地形的滑雪模拟器”案例做的实验。',
    data: '高程数据：AWS Terrain Tiles(Mapzen)，原始数据来自SRTM、EU-DEM等。雪和岩石的颜色按坡度和高度着色，并非真实雪况或雪道。',
    safety: '真实的勃朗峰顶滑降是只有专业登山者才走的危险路线，请只在屏幕上体验。', back: '返回OIYO',
  },
  fr: {
    title: 'Ski sur relief réel', lead: 'Descendez depuis le sommet, sur les vraies données d’altitude du mont Blanc et du Balwangsan (Yongpyong, Corée).', eyebrow: 'OIYO labs',
    places: { 'montblanc-midi': 'Mont Blanc · Aiguille du Midi (~3 700 m)', 'montblanc-summit': 'Mont Blanc · sommet (4 806 m)', 'balwang-summit': 'Yongpyong · sommet du Balwangsan (1 458 m)' },
    start: 'C’est parti', again: 'Recommencer', choose: 'Départ', loading: 'Chargement du relief', noWebgl: 'Cet appareil ne peut pas afficher la vue 3D.',
    left: 'Gauche', right: 'Droite', brake: 'Freiner', keys: '← → pour tourner, ↓ ou Espace pour freiner. Sur téléphone, utilisez les boutons.',
    alt: 'Altitude', speed: 'Vitesse', time: 'Temps', resultTitle: 'Arrivée', resultEdge: 'Vous avez atteint le bord de la carte.', resultStopped: 'Vous vous êtes arrêté sur du plat.',
    dist: 'Distance', drop: 'Dénivelé', top: 'Vitesse max',
    how: 'Le relief vient de données d’altitude publiques (satellites, relevés), rééchantillonnées en grille de 30 à 40 m. La glisse ne tient compte que de la pente, du frottement de la neige et de la traînée : un modèle-jouet.',
    about: 'Une expérience inspirée d’un « simulateur de ski sur le vrai relief du mont Blanc » réalisé avec Claude.',
    data: 'Altitudes : AWS Terrain Tiles (Mapzen), d’après SRTM, EU-DEM, etc. Les couleurs neige et roche viennent de la pente et de l’altitude, pas de l’enneigement ni des pistes réels.',
    safety: 'Descendre à ski depuis le vrai sommet du mont Blanc est réservé aux alpinistes expérimentés. Restez à l’écran.', back: 'Retour à OIYO',
  },
  es: {
    title: 'Esquí en relieve real', lead: 'Baja desde la cima sobre datos reales de altitud del Mont Blanc y del Balwangsan (Yongpyong, Corea).', eyebrow: 'OIYO labs',
    places: { 'montblanc-midi': 'Mont Blanc · Aiguille du Midi (~3.700 m)', 'montblanc-summit': 'Mont Blanc · cima (4.806 m)', 'balwang-summit': 'Yongpyong · cima del Balwangsan (1.458 m)' },
    start: 'Salir', again: 'Otra bajada', choose: 'Salida', loading: 'Cargando el relieve', noWebgl: 'Este dispositivo no puede dibujar la vista 3D.',
    left: 'Izquierda', right: 'Derecha', brake: 'Frenar', keys: '← → para girar, ↓ o Espacio para frenar. En el móvil, usa los botones.',
    alt: 'Altitud', speed: 'Velocidad', time: 'Tiempo', resultTitle: 'Llegada', resultEdge: 'Llegaste al borde del mapa.', resultStopped: 'Te detuviste en terreno llano.',
    dist: 'Distancia', drop: 'Desnivel', top: 'Velocidad máx.',
    how: 'El relieve son datos públicos de altitud (satélites y levantamientos) remuestreados a una malla de 30–40 m. El esquí solo usa gravedad de la pendiente, fricción de la nieve y resistencia del aire: un modelo de juguete.',
    about: 'Un experimento inspirado en un «simulador de esquí sobre el relieve real del Mont Blanc» hecho con Claude.',
    data: 'Altitudes: AWS Terrain Tiles (Mapzen), a partir de SRTM, EU-DEM y otros. Los colores de nieve y roca salen de la pendiente y la altura; no son el estado real de la nieve ni pistas.',
    safety: 'Bajar esquiando desde la cima real del Mont Blanc es una ruta peligrosa para alpinistas expertos. Disfrútalo solo en pantalla.', back: 'Volver a OIYO',
  },
};
