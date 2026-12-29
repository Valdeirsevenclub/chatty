"use client";

import { useEffect } from "react";

const HOSTS = new Set(["chatty.apps.7club.com.br", "chatty.7club.com.br"]);

type ObserveRum = {
  q: Array<() => void>;
  onReady: (cb: () => void) => void;
  init: (opts: Record<string, unknown>) => void;
};

export function OpenObserveRum() {
  useEffect(() => {
    if (!HOSTS.has(window.location.hostname)) {
      return;
    }
    const w = window as Window & { O2_RUM?: ObserveRum };
    if (!w.O2_RUM) {
      w.O2_RUM = {
        q: [],
        onReady(cb) {
          this.q.push(cb);
        },
        init() {},
      };
      const script = document.createElement("script");
      script.async = true;
      script.src = "https://browsersdk.openobserve.ai/0.4.4/openobserve-rum.js";
      document.head.appendChild(script);
    }
    w.O2_RUM.onReady(() => {
      w.O2_RUM?.init({
        applicationId: "chatty",
        clientToken: "rumNmXMHtBpcEC8m2hW",
        site: "observe.7club.com.br",
        organizationIdentifier: "default",
        service: "chatty",
        env: "production",
        version: "0.1.0",
        sessionSampleRate: 100,
        sessionReplaySampleRate: 0,
        defaultPrivacyLevel: "mask-user-input",
        trackResources: true,
        trackLongTasks: true,
        trackUserInteractions: true,
      });
    });
  }, []);

  return null;
}
