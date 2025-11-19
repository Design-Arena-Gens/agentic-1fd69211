"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

const WIDTH = 1280;
const HEIGHT = 720;
const DURATION_SEC = 20; // total ad duration
const FPS = 30;

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}
function easeInOutQuad(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function drawRoundedRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function renderScene(ctx: CanvasRenderingContext2D, t: number) {
  // Background gradient
  const g = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT);
  g.addColorStop(0, "#0b0d15");
  g.addColorStop(1, "#12182d");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Floating shapes
  for (let i = 0; i < 20; i++) {
    const seed = i * 1337.42;
    const px = (Math.sin(seed + t * 0.6 + i) * 0.5 + 0.5) * WIDTH;
    const py = (Math.cos(seed * 0.7 + t * 0.4) * 0.5 + 0.5) * HEIGHT;
    const sz = ((Math.sin(seed * 0.3 + t) * 0.5 + 0.5) * 40) + 8;
    ctx.fillStyle = `hsla(${(seed % 360 + t * 20) % 360}, 70%, 60%, 0.08)`;
    drawRoundedRect(ctx, px - sz / 2, py - sz / 2, sz, sz, 8);
    ctx.fill();
  }

  // Timeline scenes (seconds)
  // 0-4: Hook
  // 4-10: Features (cycle)
  // 10-16: Trust/Results
  // 16-20: CTA

  ctx.save();
  ctx.translate(WIDTH / 2, HEIGHT / 2);

  const sec = t;

  // Common brand pill
  const pillEnter = Math.min(1, Math.max(0, (sec - 0.2) / 0.8));
  const pillY = -260 + (1 - easeOutCubic(pillEnter)) * -30;
  ctx.globalAlpha = easeOutCubic(pillEnter);
  drawRoundedRect(ctx, -110, pillY, 220, 40, 12);
  ctx.fillStyle = "#0f1324";
  ctx.fill();
  ctx.strokeStyle = "#273055";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#6cf0c2";
  ctx.font = "700 18px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("CareerSure ? SSC GD", 0, pillY + 20);
  ctx.restore();

  ctx.save();
  ctx.translate(WIDTH / 2, HEIGHT / 2);

  if (sec < 4) {
    // Hook
    const p = easeOutCubic(Math.min(1, sec / 1.2));
    ctx.globalAlpha = p;
    ctx.fillStyle = "#f2f5fa";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.font = "800 64px Inter, sans-serif";
    ctx.fillText("Crack SSC GD", 0, -10);

    ctx.fillStyle = "#8ab6ff";
    ctx.font = "700 28px Inter, sans-serif";
    ctx.fillText("with CareerSure's Complete Prep", 0, 50);
  } else if (sec < 10) {
    // Features cycling every 2 seconds
    const idx = Math.floor((sec - 4) / 2) % 3;
    const features = [
      { h: "Daily Live Classes", s: "Concept-to-practice with top mentors" },
      { h: "Mock Tests & PYQs", s: "Exam-level drills and analytics" },
      { h: "Bilingual Notes", s: "English + ?????, quick revision" }
    ];
    const localT = ((sec - 4) % 2) / 2;
    const fade = easeInOutQuad(localT < 0.5 ? localT * 2 : 1 - (localT - 0.5) * 2);

    ctx.globalAlpha = 0.95;
    drawRoundedRect(ctx, -520, -140, 1040, 280, 22);
    ctx.fillStyle = "#11162a";
    ctx.fill();
    ctx.strokeStyle = "#253055";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.globalAlpha = 0.6 + 0.4 * fade;
    ctx.fillStyle = "#6cf0c2";
    ctx.font = "800 48px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(features[idx].h, 0, -20);

    ctx.globalAlpha = 0.7 + 0.3 * fade;
    ctx.fillStyle = "#c5d1ff";
    ctx.font = "600 26px Inter, sans-serif";
    ctx.fillText(features[idx].s, 0, 46);
  } else if (sec < 16) {
    // Trust/Results
    const p = Math.min(1, (sec - 10) / 1.2);
    const fade = easeOutCubic(p);

    ctx.globalAlpha = 0.95;
    drawRoundedRect(ctx, -520, -160, 1040, 320, 22);
    ctx.fillStyle = "#0f1324";
    ctx.fill();
    ctx.strokeStyle = "#273055";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.globalAlpha = fade;
    ctx.fillStyle = "#f2f5fa";
    ctx.font = "800 50px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Results that speak", 0, -28);

    ctx.globalAlpha = 0.9 * fade;
    ctx.fillStyle = "#6cf0c2";
    ctx.font = "700 28px Inter, sans-serif";
    ctx.fillText("10,000+ learners ? 4.8? rated ? Exam-focused curriculum", 0, 34);
  } else {
    // CTA
    const p = Math.min(1, (sec - 16) / 1.2);
    const y = (1 - easeOutCubic(p)) * 40;

    drawRoundedRect(ctx, -560, -180 + y, 1120, 360, 26);
    ctx.fillStyle = "#10162b";
    ctx.fill();
    ctx.strokeStyle = "#2a3663";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#f2f5fa";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.font = "800 56px Inter, sans-serif";
    ctx.fillText("Join CareerSure SSC GD", 0, -24 + y);

    ctx.fillStyle = "#c5d1ff";
    ctx.font = "700 26px Inter, sans-serif";
    ctx.fillText("Limited-time launch offer ? Enroll today", 0, 36 + y);

    // CTA button visual
    const btnW = 380;
    const btnH = 64;
    drawRoundedRect(ctx, -btnW / 2, 100 + y, btnW, btnH, 16);
    const ctaG = ctx.createLinearGradient(-btnW / 2, 0, btnW / 2, 0);
    ctaG.addColorStop(0, "#6cf0c2");
    ctaG.addColorStop(1, "#39d9a6");
    ctx.fillStyle = ctaG;
    ctx.fill();

    ctx.fillStyle = "#0a0b0f";
    ctx.font = "800 26px Inter, sans-serif";
    ctx.fillText("Enroll Now ? Start Free Trial", 0, 100 + y + btnH / 2);
  }

  ctx.restore();
}

function startSynthBackground(context: AudioContext) {
  const dest = context.createMediaStreamDestination();

  // Simple chord pad using 3 oscillators
  const baseFreq = 196.0; // G3 base
  const freqs = [baseFreq, baseFreq * 5/4, baseFreq * 3/2];

  freqs.forEach((f, i) => {
    const osc = context.createOscillator();
    osc.type = "sine";
    osc.frequency.value = f;

    const gain = context.createGain();
    gain.gain.value = 0.0;

    // Fade in/out envelope across the ad duration
    const now = context.currentTime;
    const fadeIn = 2.0 + i * 0.2;
    const hold = DURATION_SEC - 3.0;

    gain.gain.setValueAtTime(0.0, now);
    gain.gain.linearRampToValueAtTime(0.08, now + fadeIn);
    gain.gain.setValueAtTime(0.08, now + hold);
    gain.gain.linearRampToValueAtTime(0.0, now + DURATION_SEC - 0.2);

    osc.connect(gain).connect(dest);
    osc.start();
    osc.stop(context.currentTime + DURATION_SEC + 0.3);
  });

  // Gentle sidechain pulse to add movement
  const pulse = context.createOscillator();
  pulse.type = "sine";
  pulse.frequency.value = 1.0; // 60 bpm
  const pGain = context.createGain();
  pGain.gain.value = 0.15;
  pulse.connect(pGain.gain);
  pulse.start();
  pulse.stop(context.currentTime + DURATION_SEC + 0.3);

  return dest.stream;
}

export default function AdCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [recording, setRecording] = useState(false);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  // Render loop for preview and for recording
  useEffect(() => {
    let raf = 0;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const start = performance.now();
    const loop = () => {
      const now = performance.now();
      const t = (now - start) / 1000; // seconds
      const tt = t % DURATION_SEC;
      renderScene(ctx, tt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  const record = useCallback(async () => {
    if (!canvasRef.current) return;

    setRecording(true);
    setBlobUrl(null);
    setProgress(0);

    // Ensure AudioContext starts on user gesture
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const audioStream = startSynthBackground(audioContext);

    const canvasStream = canvasRef.current.captureStream(FPS);
    const stream = new MediaStream([
      ...canvasStream.getVideoTracks(),
      ...audioStream.getAudioTracks(),
    ]);

    const chunks: BlobPart[] = [];
    const rec = new MediaRecorder(stream, {
      mimeType: "video/webm;codecs=vp9,opus",
      videoBitsPerSecond: 5_000_000,
      audioBitsPerSecond: 128_000,
    });

    const startTime = performance.now();
    const progressTimer = setInterval(() => {
      const elapsed = (performance.now() - startTime) / 1000;
      setProgress(Math.min(100, Math.round((elapsed / DURATION_SEC) * 100)));
    }, 100);

    rec.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    rec.onstop = () => {
      clearInterval(progressTimer);
      const blob = new Blob(chunks, { type: "video/webm" });
      setBlobUrl(URL.createObjectURL(blob));
      setRecording(false);
      audioContext.close().catch(() => {});
    };

    rec.start(250); // gather data in chunks

    // Let the ad run for DURATION_SEC, then stop
    await new Promise((res) => setTimeout(res, DURATION_SEC * 1000));
    rec.stop();
  }, []);

  const downloadName = useMemo(() => {
    return `careersure-ssc-gd-ad-${Date.now()}.webm`;
  }, [blobUrl]);

  return (
    <div>
      <div className="canvas-wrap">
        <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} style={{ width: "100%", height: "auto", display: "block" }} />
      </div>

      <div id="make" style={{ display: "flex", gap: 12, marginTop: 12, alignItems: "center", flexWrap: "wrap" }}>
        <button className="button" onClick={record} disabled={recording}>
          {recording ? `Rendering? ${progress}%` : "Generate Video (20s)"}
        </button>
        {blobUrl && (
          <a className="button secondary" href={blobUrl} download={downloadName}>
            Download Video
          </a>
        )}
        <span className="notice">Video records the live animation with background audio.</span>
      </div>
    </div>
  );
}
