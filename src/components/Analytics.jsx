'use client';

import { useEffect } from 'react';

const GA_ID = 'G-YXW8W4E0SV';
const DELAY_MS = 3500;

// Google Analytics is loaded off the critical path: on the visitor's first
// scroll/click/key/touch, or a few seconds after the page has loaded,
// whichever comes first. Keeping the gtag bundle out of initial load removes
// ~185 KB of third-party JavaScript and its main-thread work from FCP/LCP/TBT.
export default function Analytics() {
  useEffect(() => {
    let loaded = false;
    let timer;

    const events = ['pointerdown', 'keydown', 'touchstart', 'scroll'];

    const load = () => {
      if (loaded) return;
      loaded = true;
      window.removeEventListener('load', schedule);
      events.forEach((name) => window.removeEventListener(name, load));
      window.clearTimeout(timer);

      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(script);

      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA_ID);
    };

    const schedule = () => {
      timer = window.setTimeout(load, DELAY_MS);
    };

    events.forEach((name) => window.addEventListener(name, load, { passive: true, once: true }));
    if (document.readyState === 'complete') schedule();
    else window.addEventListener('load', schedule, { once: true });

    return () => {
      events.forEach((name) => window.removeEventListener(name, load));
      window.removeEventListener('load', schedule);
      window.clearTimeout(timer);
    };
  }, []);

  return null;
}
