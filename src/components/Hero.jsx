import {
  FaGithub,
  FaLinkedin,
  FaArrowDown,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";
import { useRef, useEffect, useState } from "react";
import useReveal from "../hooks/useReveal";

import DeveloperImage from "/Profile.png";

const CHAR_RAMP =
  " .'`^\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function computeCoverCrop(sourceWidth, sourceHeight, targetWidth, targetHeight) {
  if (sourceWidth <= 0 || sourceHeight <= 0 || targetWidth <= 0 || targetHeight <= 0) {
    return {
      sx: 0,
      sy: 0,
      sw: Math.max(1, sourceWidth),
      sh: Math.max(1, sourceHeight),
    };
  }

  const sourceRatio = sourceWidth / sourceHeight;
  const targetRatio = targetWidth / targetHeight;

  let sw = sourceWidth;
  let sh = sourceHeight;

  if (sourceRatio > targetRatio) {
    sw = sourceHeight * targetRatio;
  } else {
    sh = sourceWidth / targetRatio;
  }

  return {
    sx: (sourceWidth - sw) / 2,
    sy: (sourceHeight - sh) / 2,
    sw,
    sh,
  };
}

function AsciiReveal({
  src,
  alt,
  cellSize = 3,
  lensRadius = 0.38,
  speed = 1,
  colorMode = "lime",
  accentColor = "rgba(163, 230, 53, 0.6)",
  className = "",
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  const [hovered, setHovered] = useState(false);
  const [toggled, setToggled] = useState(false);
  const [loadState, setLoadState] = useState("loading");

  const propsRef = useRef({ cellSize, lensRadius, speed, colorMode, accentColor });
  propsRef.current = { cellSize, lensRadius, speed, colorMode, accentColor };

  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const pointerRef = useRef({ x: 0.5, y: 0.5 });
  const targetPointerRef = useRef({ x: 0.5, y: 0.5 });
  const imageRef = useRef(null);
  const asciiCacheRef = useRef(null);
  const scheduleRenderRef = useRef(() => {});
  const reducedMotionRef = useRef(false);

  const isRevealed = hovered || toggled;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;
    const handleChange = (e) => {
      reducedMotionRef.current = e.matches;
    };
    mq.addEventListener("change", handleChange);
    return () => mq.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    targetRef.current = isRevealed ? 1 : 0;
    scheduleRenderRef.current();
  }, [isRevealed]);

  useEffect(() => {
    asciiCacheRef.current = null;
    scheduleRenderRef.current();
  }, [cellSize, colorMode, lensRadius, accentColor, src]);

  useEffect(() => {
    let active = true;
    setLoadState("loading");
    asciiCacheRef.current = null;

    const img = new Image();
    if (!src.startsWith("data:") && !src.startsWith("blob:")) {
      img.crossOrigin = "anonymous";
    }
    img.onload = () => {
      if (!active) return;
      imageRef.current = img;
      setLoadState("ready");
      scheduleRenderRef.current();
    };
    img.onerror = () => {
      if (!active) return;
      imageRef.current = null;
      setLoadState("error");
    };
    img.src = src;

    return () => {
      active = false;
    };
  }, [src]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sampleCanvas = document.createElement("canvas");
    const sampleCtx = sampleCanvas.getContext("2d", { willReadFrequently: true });
    const layerCanvas = document.createElement("canvas");

    let rafId = 0;
    let running = false;
    let disposed = false;

    const buildAsciiCache = (img, w, h, dpr) => {
      if (!sampleCtx) return null;
      const cfg = propsRef.current;
      const safeCell = clamp(cfg.cellSize, 4, 22);
      const cols = Math.max(16, Math.min(220, Math.floor(w / safeCell)));
      const rows = Math.max(10, Math.min(180, Math.floor(h / safeCell)));
      const cellW = w / cols;
      const cellH = h / rows;

      sampleCanvas.width = cols;
      sampleCanvas.height = rows;

      const crop = computeCoverCrop(img.naturalWidth, img.naturalHeight, w, h);
      sampleCtx.clearRect(0, 0, cols, rows);
      sampleCtx.drawImage(img, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, cols, rows);

      const pixels = sampleCtx.getImageData(0, 0, cols, rows).data;

      const asciiCanvas = document.createElement("canvas");
      asciiCanvas.width = Math.max(1, Math.round(w * dpr));
      asciiCanvas.height = Math.max(1, Math.round(h * dpr));
      const aCtx = asciiCanvas.getContext("2d");
      if (!aCtx) return null;

      aCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      aCtx.fillStyle = "#09090b";
      aCtx.fillRect(0, 0, w, h);

      const fontSize = Math.max(4, Math.round(Math.min(cellW, cellH) * 1.18));
      aCtx.font = `500 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;
      aCtx.textAlign = "center";
      aCtx.textBaseline = "middle";

      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const p = (row * cols + col) * 4;
          const r = pixels[p];
          const g = pixels[p + 1];
          const b = pixels[p + 2];
          const rawLum = clamp((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255, 0, 1);
          const lum = clamp((rawLum - 0.5) * 1.14 + 0.5, 0, 1);

          const ch =
            CHAR_RAMP[Math.min(CHAR_RAMP.length - 1, Math.floor(lum * CHAR_RAMP.length))];
          if (ch === " ") continue;

          if (cfg.colorMode === "color") {
            aCtx.fillStyle = `rgb(${Math.min(255, Math.round(r * 1.12 + 10))}, ${Math.min(
              255,
              Math.round(g * 1.12 + 10)
            )}, ${Math.min(255, Math.round(b * 1.12 + 10))})`;
          } else if (cfg.colorMode === "lime") {
            aCtx.fillStyle =
              lum > 0.62
                ? `rgba(255, 255, 255, ${clamp(lum * 0.95, 0.25, 1).toFixed(2)})`
                : `rgba(255, 255, 255, ${clamp(lum * 0.85 + 0.1, 0.1, 0.9).toFixed(2)})`;
          } else {
            const v = Math.round(clamp(lum * 235 + 22, 22, 248));
            aCtx.fillStyle = `rgb(${v}, ${v}, ${v})`;
          }

          aCtx.fillText(ch, col * cellW + cellW / 2, row * cellH + cellH / 2 + 0.5);
        }
      }

      return { width: w, height: h, canvas: asciiCanvas };
    };

    const drawFrame = () => {
      running = false;
      if (disposed) return;

      const img = imageRef.current;
      const rect = container.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width));
      const h = Math.max(1, Math.round(rect.height));
      if (!img || w < 4 || h < 4) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const targetW = Math.round(w * dpr);
      const targetH = Math.round(h * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
        asciiCacheRef.current = null;
      }

      const cfg = propsRef.current;
      const ease = reducedMotionRef.current ? 1 : clamp(0.085 * cfg.speed, 0.03, 0.35);

      const nextP = progressRef.current + (targetRef.current - progressRef.current) * ease;
      progressRef.current = Math.abs(targetRef.current - nextP) < 0.002 ? targetRef.current : nextP;

      const ptrEase = reducedMotionRef.current ? 1 : 0.22;
      pointerRef.current.x += (targetPointerRef.current.x - pointerRef.current.x) * ptrEase;
      pointerRef.current.y += (targetPointerRef.current.y - pointerRef.current.y) * ptrEase;

      let cache = asciiCacheRef.current;
      if (!cache || cache.width !== w || cache.height !== h) {
        cache = buildAsciiCache(img, w, h, dpr);
        asciiCacheRef.current = cache;
      }
      if (!cache) return;

      const p = progressRef.current;
      const cx = pointerRef.current.x * w;
      const cy = pointerRef.current.y * h;
      const crop = computeCoverCrop(img.naturalWidth, img.naturalHeight, w, h);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (p <= 0.001) {
        ctx.drawImage(cache.canvas, 0, 0, w, h);
      } else {
        ctx.drawImage(img, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, w, h);
        const radiusPx = Math.max(w, h) * cfg.lensRadius * p;

        if (layerCanvas.width !== targetW || layerCanvas.height !== targetH) {
          layerCanvas.width = targetW;
          layerCanvas.height = targetH;
        }
        const lCtx = layerCanvas.getContext("2d");
        if (lCtx) {
          lCtx.setTransform(1, 0, 0, 1, 0, 0);
          lCtx.clearRect(0, 0, targetW, targetH);
          lCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          lCtx.globalCompositeOperation = "source-over";
          lCtx.drawImage(cache.canvas, 0, 0, w, h);

          if (radiusPx > 1) {
            lCtx.globalCompositeOperation = "destination-out";
            const hole = lCtx.createRadialGradient(cx, cy, radiusPx * 0.56, cx, cy, radiusPx);
            hole.addColorStop(0, "rgba(0,0,0,1)");
            hole.addColorStop(0.68, "rgba(0,0,0,0.88)");
            hole.addColorStop(1, "rgba(0,0,0,0)");
            lCtx.fillStyle = hole;
            lCtx.beginPath();
            lCtx.arc(cx, cy, radiusPx, 0, Math.PI * 2);
            lCtx.fill();
            lCtx.globalCompositeOperation = "source-over";
          }

          ctx.drawImage(layerCanvas, 0, 0, w, h);
        }

        if (radiusPx > 12) {
          ctx.save();
          ctx.strokeStyle = cfg.accentColor;
          ctx.globalAlpha = Math.min(1, p * 1.4);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(cx, cy, radiusPx * 0.88, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      const pointerDelta = Math.hypot(
        targetPointerRef.current.x - pointerRef.current.x,
        targetPointerRef.current.y - pointerRef.current.y
      );
      if (Math.abs(targetRef.current - progressRef.current) > 0.002 || pointerDelta > 0.002) {
        running = true;
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const scheduleRender = () => {
      if (disposed || running) return;
      running = true;
      rafId = requestAnimationFrame(drawFrame);
    };
    scheduleRenderRef.current = scheduleRender;

    const resizeObserver = new ResizeObserver(() => {
      asciiCacheRef.current = null;
      scheduleRender();
    });
    resizeObserver.observe(container);
    scheduleRender();

    return () => {
      disposed = true;
      resizeObserver.disconnect();
      cancelAnimationFrame(rafId);
    };
  }, []);

  const updatePointer = (clientX, clientY) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    targetPointerRef.current = {
      x: clamp((clientX - rect.left) / rect.width, 0, 1),
      y: clamp((clientY - rect.top) / rect.height, 0, 1),
    };
    scheduleRenderRef.current();
  };

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={alt}
      tabIndex={0}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") {
          setHovered(true);
          updatePointer(e.clientX, e.clientY);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") {
          setHovered(false);
        }
      }}
      onPointerMove={(e) => {
        if (e.pointerType === "mouse") {
          updatePointer(e.clientX, e.clientY);
        }
      }}
      onClick={(e) => {
        if (e.nativeEvent.pointerType === "touch") {
          updatePointer(e.clientX, e.clientY);
          setToggled((prev) => !prev);
        }
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setToggled((prev) => !prev);
        }
      }}
      className={`relative overflow-hidden bg-[#09090B] outline-none focus-visible:ring-2 focus-visible:ring-lime-400/80 ${className}`}
    >
      <img src={src} alt="" aria-hidden="true" referrerPolicy="no-referrer" className="sr-only" />
      <canvas
        ref={canvasRef}
        className={`block h-full w-full transition-opacity duration-300 ${
          loadState === "ready" ? "opacity-100" : "opacity-0"
        }`}
      />
      {loadState === "loading" && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center bg-[#111114]"
        >
          <span className="font-mono text-xs text-zinc-500">Rendering glyphs…</span>
        </div>
      )}
    </div>
  );
}

function Cube3D({ size = 60, className = "" }) {
  const faces = ["front", "back", "right", "left", "top", "bottom"];
  return (
    <div className={`cube-3d ${className}`} style={{ width: size, height: size }}>
      {faces.map((face) => (
        <div key={face} className="face" style={{ width: size, height: size }} data-face={face} />
      ))}
    </div>
  );
}

function OrbitRing({ children }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 110, height: 110 }}>
      <div
        className="absolute rounded-full border border-lime-400/20"
        style={{ width: 110, height: 110 }}
      />
      <div
        className="absolute rounded-full border border-lime-400/10"
        style={{ width: 78, height: 78 }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="orbit-dot w-2 h-2 rounded-full bg-lime-400" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="orbit-dot-reverse w-1.5 h-1.5 rounded-full bg-purple-400" />
      </div>
      {children}
    </div>
  );
}

export default function Hero({ onVisible }) {
  const [ref, visible] = useReveal((isVisible) => {
    if (isVisible && onVisible) onVisible();
  });

  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${
        -y * 14
      }deg) scale3d(1.02,1.02,1.02) rotate(0deg)`;
    };

    const handleMouseLeave = () => {
      card.style.transform =
        "perspective(800px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1) rotate(0deg)";
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen overflow-hidden bg-transparent text-white flex items-center px-6 py-28 md:px-12"
    >
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-lime-400/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none" />

      <div
        className="absolute top-20 right-[8%] opacity-60 pointer-events-none"
        style={{ perspective: "600px" }}
      >
        <Cube3D size={60} />
      </div>

      <div
        className="absolute bottom-16 left-[4%] opacity-30 pointer-events-none"
        style={{ perspective: "800px" }}
      >
        <div className="cube-3d-lg">
          {["front", "back", "right", "left", "top", "bottom"].map((f) => (
            <div key={f} className="face" data-face={f} />
          ))}
        </div>
      </div>

      <div className="absolute top-[45%] left-[3%] opacity-50 pointer-events-none">
        <OrbitRing>
          <div className="w-3 h-3 bg-lime-400 rounded" />
        </OrbitRing>
      </div>

      <div className="absolute top-32 right-[15%] w-3 h-3 bg-lime-400 animate-pulse" />
      <div className="absolute bottom-32 left-[12%] w-2 h-2 bg-purple-400 animate-pulse" />

      <div className="relative z-10 max-w-7xl w-full mx-auto grid md:grid-cols-[1.2fr_0.8fr] gap-16 items-center">
        <div
          className={`transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h1 className="text-[clamp(3.2rem,7vw,6.5rem)] leading-[0.95] font-bold tracking-tight">
            Building
            <br />
            <span className="text-gray-500">ideas into</span>
            <br />
            <span className="text-lime-400">digital</span>
            <br />
            experiences<span className="text-lime-400">.</span>
          </h1>

          <p className="mt-8 max-w-xl text-gray-400 text-base md:text-lg leading-relaxed">
            I'm a developer passionate about creating{" "}
            <span className="text-white">interactive experiences</span>, building modern full-stack
            web applications, and turning creative ideas into reality using{" "}
            <span className="text-lime-400">React, Node.js, and modern web technologies.</span>
          </p>

          <div className="flex flex-wrap gap-2 mt-7">
            {[
              "React.js",
              "Node.js",
              "Express.js",
              "MongoDB",
              "JavaScript",
              "PHP",
              "MySQL",
              "Python",
              "C++",
              "Tailwind CSS",
            ].map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 text-xs text-gray-300 border border-white/10 bg-white/3 hover:border-lime-400/60 hover:text-lime-400 transition-colors duration-300"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-10">
            <a
              href="#projects"
              className="btn-3d group flex items-center gap-3 px-6 py-3.5 bg-lime-400 text-black font-semibold hover:bg-lime-300 transition-all duration-300"
            >
              Explore my work
              <FaArrowDown className="group-hover:translate-y-1 transition-transform" />
            </a>

            <a
              href="https://drive.google.com/file/d/1c85uG8ect6_8u6VCnD_BBCu2hdtoRvDP/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d flex items-center gap-2 px-6 py-3.5 border border-white/20 text-white hover:border-lime-400 hover:text-lime-400 transition-all duration-300"
            >
              Resume
              <FaArrowUpRightFromSquare size={12} />
            </a>
          </div>

          <div className="flex items-center gap-6 mt-12">
            <span className="text-xs uppercase tracking-widest text-gray-500">Find me on</span>

            <a
              href="https://github.com/SutharPramod"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-gray-400 hover:text-lime-400 hover:-translate-y-1 transition-all text-xl"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/sutharpramod"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 hover:text-lime-400 hover:-translate-y-1 transition-all text-xl"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>

        <div
          className={`relative mx-auto w-full max-w-97.5 transition-all duration-1000 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <div className="group relative">
            <div className="absolute inset-1 rounded-full bg-green-900 blur-[100px] opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="absolute -top-7 -left-8 z-20 border border-white/10 bg-[#000000] px-4 py-3 shadow-xl animate-float transition-colors duration-300 group-hover:border-lime-400/40">
              <p className="text-[10px] tracking-widest text-gray-300">CURRENTLY</p>
              <p className="mt-1 text-sm font-bold text-lime-400">Building cool stuff.</p>
            </div>

            <div
              ref={cardRef}
              className="relative rounded border border-white/15 bg-white/3 p-3 transition-colors duration-300 group-hover:border-lime-400/35"
              style={{
                transition: "transform 0.3s ease, border-color 0.3s ease",
                transform: "perspective(800px) rotateY(0deg) rotateX(0deg) rotate(0deg)",
                transformStyle: "preserve-3d",
              }}
            >
              <div className="relative aspect-4/5 overflow-hidden bg-[#18181b]">
                <AsciiReveal
                  src={DeveloperImage}
                  alt="Pramod - Web Developer"
                  cellSize={10}
                  lensRadius={0.28}
                  accentColor="rgba(0, 0, 0, 0)"
                  className="h-full w-full"
                />

                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />

                <div
                  className="scan-line pointer-events-none absolute left-0 right-0 h-px bg-lime-400/30 transition-opacity duration-300 group-hover:opacity-0"
                  style={{ top: 0 }}
                />

                <div className="pointer-events-none absolute top-4 right-4 h-8 w-8 border-t-2 border-r-2 border-lime-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <div className="pointer-events-none absolute bottom-4 left-4 h-8 w-8 border-b-2 border-l-2 border-lime-400 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5" />
              </div>

              <div
                className="pointer-events-none absolute inset-0 border border-lime-400/10 transition-colors duration-300 group-hover:border-lime-400/25"
                style={{ transform: "translateZ(8px)" }}
              />
            </div>

            <div className="absolute -bottom-5 -right-5 grid h-16 w-16 rotate-12 grid-cols-4 gap-1 transition-transform duration-500 group-hover:rotate-6">
              {Array.from({ length: 16 }).map((_, i) => (
                <div
                  key={i}
                  className={
                    [1, 4, 6, 9, 11, 14].includes(i)
                      ? "bg-lime-400 transition-opacity duration-300 group-hover:opacity-90"
                      : "bg-white/10"
                  }
                />
              ))}
            </div>

            <div
              className="pointer-events-none absolute -top-4 -right-10 opacity-70 animate-float-slow transition-opacity duration-300 group-hover:opacity-100"
              style={{ perspective: "400px" }}
            >
              <Cube3D size={32} />
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 hover:text-lime-400 transition-colors"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll to explore</span>
        <FaArrowDown className="animate-bounce text-xs" />
      </a>
    </section>
  );
}