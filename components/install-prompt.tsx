"use client";

import { useEffect, useState } from "react";

const DISMISS_KEY = "zaroda-school-app-dismissed";
const DISMISS_DAYS = 14;
const SCHOOL_APP = "https://zarodaschool.com/apps";

function dismissedRecently() {
  try {
    const at = Number(localStorage.getItem(DISMISS_KEY));
    return at > 0 && (Date.now() - at) / 86400000 < DISMISS_DAYS;
  } catch {
    return false;
  }
}

/** Points visitors to the one ZARODA SCHOOL app (School, Sports, KSEF and Books), installed from zarodaschool.com/apps. */
export function InstallPrompt() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches || (navigator as { standalone?: boolean }).standalone === true;
    if (standalone || dismissedRecently()) return;
    const t = setTimeout(() => setShow(true), 4000);
    return () => clearTimeout(t);
  }, []);

  const close = () => {
    setShow(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {}
  };

  if (!show) return null;

  return (
    <div
      role="dialog"
      aria-label="Get the ZARODA SCHOOL app"
      style={{
        position: "fixed", left: 16, right: 16, bottom: 16, zIndex: 1000, maxWidth: 384, marginLeft: "auto",
        background: "#0f1f45", color: "#fff", borderRadius: 16, padding: 16, display: "flex", gap: 12,
        alignItems: "flex-start", boxShadow: "0 12px 32px rgba(0,0,0,.35)", borderTop: "3px solid #d4af37",
        fontFamily: "inherit",
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <p style={{ margin: 0, fontWeight: 700, fontSize: 14 }}>Get the ZARODA SCHOOL app</p>
        <p style={{ margin: "4px 0 0", fontSize: 12, opacity: 0.75 }}>School, Sports, KSEF and Books in one app on your home screen.</p>
        <a
          href={SCHOOL_APP}
          onClick={close}
          style={{ display: "inline-block", marginTop: 8, background: "#d4af37", color: "#0f1f45", borderRadius: 8, padding: "6px 12px", fontWeight: 700, fontSize: 12, textDecoration: "none" }}
        >
          Get the app
        </a>
      </div>
      <button type="button" onClick={close} aria-label="Close" style={{ background: "none", border: 0, color: "rgba(255,255,255,.6)", fontSize: 18, lineHeight: 1, cursor: "pointer" }}>
        ×
      </button>
    </div>
  );
}
