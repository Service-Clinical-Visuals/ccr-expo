"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * YouTube player that fills its (positioned) parent.
 *
 * Some environments give the embedded player a smaller viewport than its
 * iframe, so the video draws at 1/2–1/3 size in the top-left corner. Chrome's
 * phone emulation does this (by host display scale ÷ emulated pixel ratio).
 * Through the official player API messages, the player reports the size it
 * actually sees. If that's smaller than the box, the iframe is enlarged by
 * box ÷ reported so the player fills the box exactly, and the parent crops the
 * excess. Where the sizes already match (real phones, desktop), nothing changes.
 */
export default function CardPlayer({ id, title }: { id: string; title: string }) {
  const frameRef = useRef<HTMLIFrameElement>(null);
  const scaleRef = useRef(1);
  const [scale, setScale] = useState(1);
  const [origin, setOrigin] = useState("");

  useEffect(() => setOrigin(window.location.origin), []);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const frame = frameRef.current;
      if (!frame || e.source !== frame.contentWindow || typeof e.data !== "string") return;
      let data: { info?: { size?: { width?: number } } };
      try {
        data = JSON.parse(e.data);
      } catch {
        return;
      }
      const reported = data.info?.size?.width;
      const box = frame.parentElement?.clientWidth;
      if (!reported || !box) return;
      // The player sees `reported` px in an iframe that is box × scale wide.
      const next = (box * scaleRef.current) / reported;
      if (Math.abs(next - scaleRef.current) / scaleRef.current > 0.03) {
        scaleRef.current = next;
        setScale(next);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Subscribe to the player's info messages (they carry its size).
  const onLoad = () => {
    const win = frameRef.current?.contentWindow;
    if (!win) return;
    const send = (msg: object) => win.postMessage(JSON.stringify(msg), "*");
    send({ event: "listening", id, channel: "widget" });
    send({ event: "command", func: "addEventListener", args: ["onReady"], id, channel: "widget" });
  };

  if (!origin) return null;

  const corrected = Math.abs(scale - 1) > 0.03;

  return (
    <div className={`absolute inset-0 ${corrected ? "overflow-hidden" : ""}`}>
      <iframe
        ref={frameRef}
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(origin)}`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
        onLoad={onLoad}
        style={corrected ? { width: `${scale * 100}%`, height: `${scale * 100}%` } : undefined}
        className={`absolute top-0 left-0 w-full h-full border-0 ${
          corrected ? "" : "rounded-t-[10px] xl:rounded-t-[0.9vw]"
        }`}
      />
    </div>
  );
}
