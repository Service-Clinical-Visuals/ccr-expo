"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";

/**
 * CursorGlow
 *
 * Renders a subtle green radial glow that follows the cursor inside its
 * parent `relative overflow-hidden` section, updating on both `mousemove` and `scroll`.
 */
export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);
  const lastClientRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const [cursor, setCursor] = useState({ x: 0, y: 0, visible: false });

  const updateCursorFromClient = useCallback((clientX: number, clientY: number) => {
    const parent = glowRef.current?.parentElement;
    if (!parent) return;
    const rect = parent.getBoundingClientRect();
    const inside =
      clientX >= rect.left &&
      clientX <= rect.right &&
      clientY >= rect.top &&
      clientY <= rect.bottom;

    setCursor({
      x: clientX - rect.left,
      y: clientY - rect.top,
      visible: inside,
    });
  }, []);

  useEffect(() => {
    const handleWindowMouseMove = (e: MouseEvent) => {
      lastClientRef.current = { x: e.clientX, y: e.clientY, active: true };
      updateCursorFromClient(e.clientX, e.clientY);
    };
    const handleScroll = () => {
      if (!lastClientRef.current.active) return;
      updateCursorFromClient(lastClientRef.current.x, lastClientRef.current.y);
    };
    window.addEventListener("mousemove", handleWindowMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleWindowMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [updateCursorFromClient]);

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className={`pointer-events-none absolute z-0 w-24 h-24 sm:w-28 sm:h-28 2k:w-44 2k:h-44 4k:w-64 4k:h-64 -translate-x-1/2 -translate-y-1/2 rounded-full blur-xl transition-opacity duration-300 ${
        cursor.visible ? "opacity-100" : "opacity-0"
      }`}
      style={{
        left: cursor.x,
        top: cursor.y,
        background:
          "radial-gradient(circle, rgba(158, 240, 26, 0.55) 0%, rgba(126, 163, 15, 0.28) 45%, transparent 75%)",
      }}
    />
  );
}
