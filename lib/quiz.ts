export type Option = {
  label: string;
  emoji: string;
  points: number;
};

export type Question = {
  id: number;
  title: string;
  note?: string;
  options: Option[];
};

export const QUESTIONS: Question[] = [
  {
    id: 1,
    title: "年齢を教えてください",
    options: [
      { label: "60代", emoji: "🧓", points: 0 },
      { label: "70代", emoji: "🧓", points: 1 },
      { label: "80代", emoji: "🧓", points: 1 },
      { label: "90代以上", emoji: "🧓", points: 2 },
    ],
  },
  {
    id: 2,
    title: "どのくらいの頻度で爪を切っていますか？",
    options: [
      { label: "2週間に1回", emoji: "✂️", points: 0 },
      { label: "1ヶ月に1回", emoji: "📅", points: 0 },
      { label: "数ヶ月に1回", emoji: "😅", points: 1 },
      { label: "ほとんど切れていない", emoji: "😨", points: 2 },
    ],
  },
  {
    id: 3,
    title: "ご自身（またはご家族）で爪を切ることはできますか？",
    options: [
      { label: "問題なくできる", emoji: "👍", points: 0 },
      { label: "少し難しい", emoji: "😐", points: 1 },
      { label: "全くできない", emoji: "😖", points: 2 },
    ],
  },
  {
    id: 4,
    title: "爪が「割れやすい」と感じますか？",
    options: [
      { label: "はい", emoji: "😅", points: 2 },
      { label: "いいえ", emoji: "😊", points: 0 },
    ],
  },
  {
    id: 5,
    title: "爪の「色」に変化はありますか？",
    options: [
      { label: "透明・ピンク色（正常）", emoji: "💅", points: 0 },
      { label: "白・黄色っぽくなっている", emoji: "🟡", points: 1 },
      { label: "茶・黒っぽくなっている", emoji: "🟤", points: 2 },
    ],
  },
  {
    id: 6,
    title: "爪が「厚くなっている」と感じますか？",
    options: [
      { label: "ふつう", emoji: "👌", points: 0 },
      { label: "少し厚くなっている", emoji: "😅", points: 1 },
      { label: "かなり分厚い（普通の爪切りでは切れない）", emoji: "😨", points: 2 },
    ],
  },
  {
    id: 7,
    title: "「巻き爪」になっていますか？",
    note: "（爪が丸まって両端が皮膚に食い込んでいる）",
    options: [
      { label: "はい", emoji: "😖", points: 2 },
      { label: "いいえ", emoji: "😊", points: 0 },
    ],
  },
  {
    id: 8,
    title: "「巻き込み爪」になっていますか？",
    note: "（爪が皮膚に食い込んで炎症や腫れがある）",
    options: [
      { label: "はい", emoji: "😖", points: 3 },
      { label: "いいえ", emoji: "😊", points: 0 },
    ],
  },
  {
    id: 9,
    title: "爪に「痛み」はありますか？",
    options: [
      { label: "いいえ（元気に歩いている）", emoji: "😄", points: 0 },
      { label: "たまに痛がる", emoji: "😐", points: 2 },
      { label: "痛くて歩きたがらない", emoji: "😖", points: 3 },
    ],
  },
  {
    id: 10,
    title: "現在、病院に通う頻度はどのくらいですか？",
    options: [
      { label: "通っていない", emoji: "🏠", points: 0 },
      { label: "月に数回", emoji: "🏥", points: 1 },
      { label: "毎週通っている", emoji: "🚑", points: 1 },
    ],
  },
];

export const MAX_POINTS = QUESTIONS.reduce(
  (sum, q) => sum + Math.max(...q.options.map((o) => o.points)),
  0
);

export type Severity = "low" | "mid" | "high";

export type ResultType = {
  severity: Severity;
  emoji: string;
  label: string;
  name: string;
  description: string;
  advice: { emoji: string; text: string }[];
};

export const RESULTS: Record<Severity, ResultType> = {
  low: {
    severity: "low",
    emoji: "😊",
    label: "安心レベル",
    name: "いまは大きなトラブルなし",
    description:
      "おばあちゃんの爪は、いまのところ良い状態です。このまま「切る・保湿する・観察する」の習慣を続けることが、転倒予防にもつながります。",
    advice: [
      { emoji: "✂️", text: "2週間〜1ヶ月に1回のペースで、爪を切る習慣を続けましょう" },
      { emoji: "🧴", text: "お風呂上がりに、爪まわりの保湿（クリームやオイル）を" },
      { emoji: "👀", text: "月に1回は爪の色・厚さ・形の変化をチェックしましょう" },
    ],
  },
  mid: {
    severity: "mid",
    emoji: "🌼",
    label: "注意レベル",
    name: "気になるサインがあります",
    description:
      "爪のトラブルが始まっているサインが見られます。放置すると巻き爪や痛みにつながることも。切り方とケアを見直して、変化を記録しておきましょう。",
    advice: [
      { emoji: "✂️", text: "深爪を避けて、爪の先を四角め（スクエアオフ）に切りましょう" },
      { emoji: "🧴", text: "毎日の保湿で、爪の割れ・乾燥を防ぎましょう" },
      { emoji: "📷", text: "気になる部分は写真で記録し、変化があれば専門家へ相談を" },
    ],
  },
  high: {
    severity: "high",
    emoji: "🚨",
    label: "相談レベル",
    name: "早めに専門家へ相談を",
    description:
      "痛みや変形など、放置すると歩行困難や転倒のリスクにつながるサインが出ています。無理にご自宅で切ろうとせず、早めに専門家に相談しましょう。",
    advice: [
      { emoji: "🙅", text: "厚い爪・巻き爪を無理に自分で切るのはやめましょう" },
      { emoji: "👩‍⚕️", text: "フットケア外来・皮膚科・介護美容の専門家に相談を" },
      { emoji: "🚶", text: "歩き方や外出の頻度に変化がないか、見守りましょう" },
    ],
  },
};

/** 結果に応じた無料相談への導線（公開時に実際の相談先URLへ差し替えてください） */
export const CONSULT_URL = "#";

export function computeResult(totalPoints: number): {
  result: ResultType;
  ratio: number;
} {
  const severity: Severity =
    totalPoints <= 5 ? "low" : totalPoints <= 12 ? "mid" : "high";
  return {
    result: RESULTS[severity],
    ratio: Math.min(totalPoints / MAX_POINTS, 1),
  };
}
