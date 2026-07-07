export type Category = "healthy" | "dry" | "brittle" | "aging";

export type Option = {
  label: string;
  category: Category;
};

export type Question = {
  id: number;
  title: string;
  subtitle?: string;
  options: Option[];
};

export const QUESTIONS: Question[] = [
  {
    id: 1,
    title: "爪の先端は、どんな状態ですか？",
    subtitle: "指先をよく見て、いちばん近いものを選んでください",
    options: [
      { label: "なめらかで、自然なツヤがある", category: "healthy" },
      { label: "白っぽく乾いて見える", category: "dry" },
      { label: "二枚爪になったり、欠けやすい", category: "brittle" },
      { label: "縦筋が目立ってきた", category: "aging" },
    ],
  },
  {
    id: 2,
    title: "甘皮まわりの状態は？",
    options: [
      { label: "きれいに整っている", category: "healthy" },
      { label: "ささくれができやすい", category: "dry" },
      { label: "めくれたり、切れやすい", category: "brittle" },
      { label: "硬くなって、ハリがない", category: "aging" },
    ],
  },
  {
    id: 3,
    title: "水仕事や手洗いの頻度は？",
    options: [
      { label: "少なめ。手袋も使っている", category: "healthy" },
      { label: "多い。洗ったあと手がつっぱる", category: "dry" },
      { label: "多く、洗剤を素手で扱うことも", category: "brittle" },
      { label: "ふつうだが、手荒れが治りにくい", category: "aging" },
    ],
  },
  {
    id: 4,
    title: "ジェルネイルやマニキュアの頻度は？",
    options: [
      { label: "ほとんどしない／オフも丁寧", category: "healthy" },
      { label: "たまにする。除光液を使うと乾燥が気になる", category: "dry" },
      { label: "常にしている。オフのあと爪が薄い気がする", category: "brittle" },
      { label: "昔からずっとしていて、最近爪の変化を感じる", category: "aging" },
    ],
  },
  {
    id: 5,
    title: "最近の生活リズムは？",
    subtitle: "爪は食事と睡眠の状態を映す鏡です",
    options: [
      { label: "睡眠も食事も、わりと整っている", category: "healthy" },
      { label: "水分をあまり摂らない日が多い", category: "dry" },
      { label: "食事が偏りがち。ダイエット中", category: "brittle" },
      { label: "睡眠不足ぎみで、疲れが抜けない", category: "aging" },
    ],
  },
];

export type ResultType = {
  category: Category;
  name: string;
  tagline: string;
  description: string;
  advice: string[];
};

export const RESULTS: Record<Category, ResultType> = {
  healthy: {
    category: "healthy",
    name: "健康キープタイプ",
    tagline: "いまのケアが、ちゃんと届いています",
    description:
      "爪の状態はとても良好です。うるおいとツヤがあり、生活リズムも爪に優しい状態。この調子を保つことが、5年後・10年後の美しい指先につながります。",
    advice: [
      "ハンドクリームは手だけでなく爪先まで塗り込む習慣を続ける",
      "月に一度は爪の形と甘皮を整えるセルフメンテナンスを",
      "季節の変わり目は乾燥しやすいので、ネイルオイルをプラス",
    ],
  },
  dry: {
    category: "dry",
    name: "うるおい不足タイプ",
    tagline: "爪が「水分と油分」を欲しがっています",
    description:
      "爪や指先の乾燥サインが出ています。爪は皮膚の一部。水分と油分が不足すると、白っぽさ・ささくれ・ツヤのなさとなって現れます。保湿を最優先にしましょう。",
    advice: [
      "1日3回、ネイルオイルやバームを甘皮まわりに塗る",
      "手を洗ったら、その都度ハンドクリームで油分を補う",
      "除光液はアセトンフリーのものに切り替える",
    ],
  },
  brittle: {
    category: "brittle",
    name: "ダメージケアタイプ",
    tagline: "まずは「補強と休息」を",
    description:
      "二枚爪や欠けなど、爪が弱っているサインが見られます。外からのダメージ（水仕事・オフの負担）と、内側の栄養不足が重なっている可能性も。爪を休ませながら立て直しましょう。",
    advice: [
      "水仕事はゴム手袋で。爪先を道具代わりに使わない",
      "ジェルやマニキュアは一度お休みして、補強ベースコートに",
      "タンパク質・ビタミン・亜鉛など、爪を作る栄養を意識する",
    ],
  },
  aging: {
    category: "aging",
    name: "エイジングサインタイプ",
    tagline: "縦筋は、ケアを変えるタイミングのお知らせ",
    description:
      "縦筋やハリの低下など、年齢や疲れによる変化のサインが出ています。焦る必要はありません。保湿と血行ケア、そして睡眠の質を上げることで、爪は必ず応えてくれます。",
    advice: [
      "ネイルオイルを塗るとき、指先を1本ずつマッサージして血行促進",
      "縦筋はバッファーで磨きすぎない。保湿でなめらかに整える",
      "睡眠時間の確保と、鉄分・ビオチンを含む食事を意識する",
    ],
  },
};

export const CATEGORY_LABELS: Record<Category, string> = {
  healthy: "健康",
  dry: "乾燥",
  brittle: "ダメージ",
  aging: "エイジング",
};

/** 同点時はケアの緊急度が高い順に採用する */
const PRIORITY: Category[] = ["brittle", "dry", "aging", "healthy"];

export function computeResult(answers: Category[]): {
  result: ResultType;
  counts: Record<Category, number>;
  score: number;
} {
  const counts: Record<Category, number> = {
    healthy: 0,
    dry: 0,
    brittle: 0,
    aging: 0,
  };
  for (const a of answers) counts[a] += 1;

  const winner = PRIORITY.reduce((best, c) =>
    counts[c] > counts[best] ? c : best
  );

  // 健康な回答の割合をベースに 40〜100 点のスコアへ変換
  const score = Math.round(40 + (counts.healthy / answers.length) * 60);

  return { result: RESULTS[winner], counts, score };
}
