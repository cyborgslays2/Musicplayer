"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import MiniPlayer from "./MiniPlayer";

// Minimal type for the Document Picture-in-Picture API (Chrome and Edge only).
interface PictureInPictureApi {
  requestWindow: (options?: { width?: number; height?: number }) => Promise<Window>;
}

// Opens the mini player in a small always-on-top window: a desktop-style widget.
export default function PopOutPlayer() {
  const [pipWindow, setPipWindow] = useState<Window | null>(null);
  const [message, setMessage] = useState("");

  async function toggleWidget() {
    if (pipWindow) {
      pipWindow.close();
      return;
    }
    const api = (window as unknown as { documentPictureInPicture?: PictureInPictureApi }).documentPictureInPicture;
    if (!api) {
      setMessage("Pop-out needs Chrome or Edge.");
      return;
    }
    try {
      const win = await api.requestWindow({ width: 340, height: 170 });
      // Copy this page's CSS into the new window so Tailwind classes still work there.
      for (const sheet of Array.from(document.styleSheets)) {
        try {
          const css = Array.from(sheet.cssRules).map((r) => r.cssText).join("\n");
          const style = win.document.createElement("style");
          style.textContent = css;
          win.document.head.appendChild(style);
        } catch {
          if (sheet.href) {
            const link = win.document.createElement("link");
            link.rel = "stylesheet";
            link.href = sheet.href;
            win.document.head.appendChild(link);
          }
        }
      }
      win.document.body.style.margin = "0";
      win.addEventListener("pagehide", () => setPipWindow(null));
      setPipWindow(win);
      setMessage("");
    } catch {
      setMessage("The pop-out window could not open.");
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={toggleWidget}
        className="rounded-full border border-line px-3 py-1.5 text-xs text-fog hover:border-accent hover:text-white"
      >
        {pipWindow ? "Close widget" : "Pop out"}
      </button>
      {message && <span role="status" className="text-xs text-fog">{message}</span>}
      {/* A portal draws React content inside the other window's document */}
      {pipWindow && createPortal(<MiniPlayer />, pipWindow.document.body)}
    </>
  );
}
