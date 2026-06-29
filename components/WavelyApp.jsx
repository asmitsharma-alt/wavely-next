"use client";

import { useEffect, useRef } from "react";

/**
 * WavelyApp
 * Faithfully mounts the original Wavely single-file player inside Next.js.
 * - The original body markup is injected verbatim.
 * - The original scripts (window/Tauri shell + the main app engine) are loaded
 *   exactly once, after the markup exists in the DOM, so every API, event
 *   binding and layout behaves identically to the standalone HTML build.
 */
export default function WavelyApp() {
  const hostRef = useRef(null);
  const bootedRef = useRef(false);

  useEffect(() => {
    if (bootedRef.current) return;
    bootedRef.current = true;

    let cancelled = false;

    async function boot() {
      const host = hostRef.current;
      if (!host) return;

      // 1) Inject the original markup verbatim.
      const markup = await fetch("/app/markup.html").then((r) => r.text());
      if (cancelled) return;
      host.innerHTML = markup;

      // 2) Load the original scripts in order, only once for the whole document.
      const loadScript = (src) =>
        new Promise((resolve, reject) => {
          if (document.querySelector(`script[data-wavely="${src}"]`)) {
            resolve();
            return;
          }
          const s = document.createElement("script");
          s.src = src;
          s.async = false; // preserve execution order
          s.dataset.wavely = src;
          s.onload = () => resolve();
          s.onerror = reject;
          document.body.appendChild(s);
        });

      // shell.js = desktop/Tauri window shell, main.js = the full player engine.
      await loadScript("/app/shell.js");
      if (cancelled) return;
      await loadScript("/app/main.js");
      if (cancelled) return;
      await loadScript("/app/lyrics-redesign.js");
    }

    boot();
    return () => {
      cancelled = true;
    };
  }, []);

  // The original app expects to own the whole viewport; this host is transparent.
  return <div ref={hostRef} id="wavely-host" suppressHydrationWarning />;
}
