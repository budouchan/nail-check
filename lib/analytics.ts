/** GA4 の測定ID（例: G-XXXXXXXXXX）。未設定なら計測タグは出力されない */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";

/** GTM のコンテナID（例: GTM-XXXXXXX）。未設定ならGTMタグは出力されない */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "";

type EventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

/**
 * イベント計測。GA4(gtag)が有効ならgtagへ、GTMのみの場合もdataLayerへ積む。
 * どちらも未設定なら何もしない。
 */
export function trackEvent(name: string, params: EventParams = {}) {
  if (typeof window === "undefined") return;
  if (window.gtag) {
    window.gtag("event", name, params);
  } else if (window.dataLayer) {
    window.dataLayer.push({ event: name, ...params });
  }
}
