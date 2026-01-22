import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CanvasFrame({
  manifestUrl = "/frames/frames-manifest.json",
  scrollLength = 2000, // how long (px) the pinned scroll should be
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);

  const [frames, setFrames] = useState([]);
  const [images, setImages] = useState([]);
  const [readyCount, setReadyCount] = useState(0);

  // Load manifest (dynamic)
  useEffect(() => {
    (async () => {
      const res = await fetch(manifestUrl, { cache: "no-store" });
      const data = await res.json();
      setFrames(data.frames || []);
    })().catch(console.error);
  }, [manifestUrl]);

  // Preload images (MVP: all)
  useEffect(() => {
    if (!frames.length) return;

    setReadyCount(0);
    const imgs = new Array(frames.length);
    let loaded = 0;

    frames.forEach((src, i) => {
      const img = new Image();
      img.decoding = "async";
      img.src = src;
      img.onload = () => {
        loaded += 1;
        setReadyCount(loaded);
        if (loaded === frames.length) setImages(imgs);
      };
      img.onerror = () => console.warn("Failed to load:", src);
      imgs[i] = img;
    });
  }, [frames]);

  // Draw helper
  const draw = (i) => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const img = images[i];
    if (!wrap || !canvas || !img) return;

    const ctx = canvas.getContext("2d");
    const cw = wrap.clientWidth;
    const ch = wrap.clientHeight;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(cw * dpr);
    canvas.height = Math.floor(ch * dpr);
    canvas.style.width = `${cw}px`;
    canvas.style.height = `${ch}px`;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);

    // cover-fit
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(cw / iw, ch / ih);
    const w = iw * scale;
    const h = ih * scale;
    const x = (cw - w) / 2;
    const y = (ch - h) / 2;

    ctx.drawImage(img, x, y, w, h);
  };

  // ScrollTrigger drives frame index
  useEffect(() => {
    if (!images.length || !wrapRef.current) return;

    // draw first frame once
    draw(0);

    const obj = { frame: 0 };
    const max = images.length - 1;

    const st = ScrollTrigger.create({
      trigger: wrapRef.current,
      start: "top top",
      end: `+=${scrollLength}`,
      scrub: true,
      pin: true,
      onUpdate: (self) => {
        const next = Math.round(self.progress * max);
        if (next !== obj.frame) {
          obj.frame = next;
          draw(obj.frame);
        }
      },
    });

    return () => st.kill();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.length, scrollLength]);

  // Re-draw on resize (keeps proper sizing)
  useEffect(() => {
    if (!images.length) return;
    const onResize = () => {
      // redraw current frame based on scroll position
      const st = ScrollTrigger.getAll()[0];
      if (st) {
        const max = images.length - 1;
        const next = Math.round(st.progress * max);
        draw(next);
      } else {
        draw(0);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.length]);

  const total = frames.length;

  return (
    <div style={{ position: "relative" }}>
      <div ref={wrapRef} style={{ width: "100%", height: "100vh" }}>
        <canvas ref={canvasRef} style={{ display: "block" }} />
      </div>

      {/* small loading indicator */}
      {!images.length && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "grid",
            placeItems: "center",
            fontFamily: "system-ui",
          }}
        >
          Loading frames… {readyCount}/{total || 0}
        </div>
      )}
    </div>
  );
}
