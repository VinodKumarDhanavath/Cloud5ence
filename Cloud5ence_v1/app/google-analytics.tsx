"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";

const PRODUCTION_HOSTS = ["cloud5ence.com", "www.cloud5ence.com"];

// The hostname never changes while the page is open, so there is nothing to subscribe to.
const subscribe = () => () => {};
const isProductionHost = () => PRODUCTION_HOSTS.includes(window.location.hostname);
// During the static build there is no window: treat it as "not production" (GA off).
const isProductionHostOnServer = () => false;

/** GA4 is optional and only runs on the public production domain. */
export function GoogleAnalytics({ measurementId }: { measurementId?: string }) {
  const productionHost = useSyncExternalStore(subscribe, isProductionHost, isProductionHostOnServer);
  const id = measurementId?.trim();

  if (!productionHost || !id || !/^G-[A-Z0-9]+$/.test(id)) return null;

  return (
    <>
      <Script
        id="cloud5ence-ga4-config"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){window.dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', '${id}', {
  allow_google_signals: false,
  allow_ad_personalization_signals: false
});`,
        }}
      />
      <Script
        id="cloud5ence-ga4-loader"
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
    </>
  );
}
