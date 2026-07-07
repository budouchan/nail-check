import { MAX_POINTS } from "./questions";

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

/** LINE などの無料相談リンク。Vercel の環境変数 NEXT_PUBLIC_CONSULT_URL で設定する */
export const CONSULT_URL = process.env.NEXT_PUBLIC_CONSULT_URL || "#";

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
