"use client";

import { useEffect, useState } from "react";

const DISMISS_KEY = "zaroda-install-dismissed";
const DISMISS_DAYS = 14;

type Prompt = { prompt: () => void; userChoice: Promise<unknown> };

function dismissedRecently() {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY));
    return at > 0 && (Date.now() - at) / 86400000 < DISMISS_DAYS;
  } catch {
    return false;
  }
}

/** Registers the service worker and offers to install the app; on iPhone it shows the Add to Home Screen steps. */
export function InstallPrompt({ name }: { name: string }) {
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const [ios, setIos] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(() => {});
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone === true;
    if (standalone || dismissedRecently()) return;
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setPrompt(e as unknown as Prompt);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    const t = /iphone|ipad|ipod/i.test(navigator.userAgent) ? setTimeout(() => setIos(true), 15000) : undefined;
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      clearTimeout(t);
    };
  }, []);

  const close = () => {
    setPrompt(null);
    setIos(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {}
  };

  const install = async () => {
    if (!prompt) return;
    prompt.prompt();
    await prompt.userChoice.catch(() => {});
    close();
  };

  if (!prompt && !ios) return null;

  return (
    <div
      role="dialog"
      aria-label={`Install ${name}`}
      style={{
        position: "fixed", left: 16, right: 16, bottom: 16, zIndex: 1000, maxWidth: 384, marginLeft: "auto",
        background: "#0f1f45", color: "#fff", borderRadius: 16, padding: 16, display: "flex", gap: 12,
        alignItems: "flex-start", boxShadow: "0 12px 32px rgba(0,0,0,.35)", borderTop: "3px solid #d4af37",
        fontFamily: "inherit",
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: 14 }}>Install {name}</p>
        <p style={{ margin: "4px 0 0", fontSize: 12, opacity: 0.75 }}>
          {ios ? 'Tap the Share icon, then "Add to Home Screen".' : "Add it to your home screen and open it with one tap, like any other app."}
        </p>
        {prompt && (
          <button
            type="button"
            onClick={install}
            style={{ marginTop: 8, background: "#d4af37", color: "#0f1f45", border: 0, borderRadius: 8, padding: "6px 12px", fontWeight: 700, fontSize: 12, cursor: "pointer" }}
          >
            Install
          </button>
        )}
      </div>
      <button type="button" onClick={close} aria-label="Close" style={{ background: "none", border: 0, color: "rgba(255,255,255,.6)", fontSize: 18, lineHeight: 1, cursor: "pointer" }}>
        ×
      </button>
    </div>
  );
}
