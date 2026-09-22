import { useEffect } from "react";

/**
 * Lightweight, client-only deterrent layer against casual DevTools use,
 * right-click copying and view-source snooping.
 *
 * This is explicitly NOT a security boundary — any code shipped to the
 * browser can ultimately be read by a determined user. All real protection
 * (secrets, auth, authorization) must live server-side. This module only
 * raises the friction for casual inspection/copying without harming normal
 * site usage (forms, scrolling, links, mobile, accessibility).
 */

const BLOCKED_KEY_COMBOS = (event: KeyboardEvent): boolean => {
  const key = event.key?.toUpperCase();
  const ctrlOrCmd = event.ctrlKey || event.metaKey;

  // F12
  if (key === "F12") return true;

  // Ctrl/Cmd + Shift + I / J / C  (DevTools panels — Windows/Linux/Chrome/Edge/Firefox)
  if (ctrlOrCmd && event.shiftKey && (key === "I" || key === "J" || key === "C")) {
    return true;
  }

  // Cmd + Option(Alt) + I / J / C  (DevTools panels — macOS)
  if (event.metaKey && event.altKey && (key === "I" || key === "J" || key === "C")) {
    return true;
  }

  // Ctrl/Cmd + U (view-source)
  if (ctrlOrCmd && !event.shiftKey && key === "U") return true;

  // Ctrl/Cmd + S (save page)
  if (ctrlOrCmd && !event.shiftKey && key === "S") return true;

  return false;
};

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

let devtoolsWarned = false;

function showDevtoolsWarning() {
  if (devtoolsWarned || typeof document === "undefined") return;
  devtoolsWarned = true;

  const overlay = document.createElement("div");
  overlay.setAttribute("data-devtools-notice", "true");
  overlay.style.cssText =
    "position:fixed;inset:auto 16px 16px auto;z-index:2147483647;max-width:320px;" +
    "background:rgba(10,10,10,0.92);color:#f4e6c1;font-family:'Manrope',system-ui,sans-serif;" +
    "text-align:left;padding:16px 18px;border-radius:10px;pointer-events:none;" +
    "box-shadow:0 10px 30px rgba(0,0,0,0.4);";
  overlay.innerHTML =
    '<p style="font-size:14px;line-height:1.6;margin:0;">' +
    "Developer tools detected. This content is protected." +
    "</p>";

  document.body.appendChild(overlay);

  // Auto-remove after a few seconds so it never permanently blocks a user
  // who keeps DevTools open for legitimate reasons (devs, QA, accessibility).
  window.setTimeout(() => {
    overlay.remove();
    devtoolsWarned = false;
  }, 4000);
}

export function AntiInspect() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleContextMenu = (event: MouseEvent) => {
      if (isEditableTarget(event.target)) return;
      event.preventDefault();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (BLOCKED_KEY_COMBOS(event)) {
        event.preventDefault();
        event.stopPropagation();
      }
    };

    const handleDragStart = (event: DragEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.tagName === "IMG") {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("dragstart", handleDragStart);

    // Lightweight DevTools-open heuristic: compares the outer/inner window
    // size gap, which grows when a docked DevTools panel is open. Purely a
    // deterrent — cheap, non-blocking, never crashes/freezes the page, and
    // skipped on touch devices / narrow viewports where docked panels and
    // legitimate split-screen/multi-window layouts are indistinguishable.
    const threshold = 220;
    const isLikelyTouchDevice =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;
    let lastState = false;
    const checkDevtools = () => {
      if (isLikelyTouchDevice || window.innerWidth < 900) return;
      const widthGap = window.outerWidth - window.innerWidth;
      const heightGap = window.outerHeight - window.innerHeight;
      const open = widthGap > threshold || heightGap > threshold;
      if (open && !lastState) {
        showDevtoolsWarning();
      }
      lastState = open;
    };

    const intervalId = window.setInterval(checkDevtools, 2000);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("dragstart", handleDragStart);
      window.clearInterval(intervalId);
    };
  }, []);

  return null;
}

export default AntiInspect;
