import "./globals.css";
import AdCanvas from "../components/AdCanvas";

export default function Page() {
  return (
    <div className="container">
      <header className="header">
        <div className="brand">
          <div className="brand-logo" />
          <div>
            <div className="brand-name">CareerSure</div>
            <small style={{ color: "var(--muted)" }}>SSC GD Exam Prep</small>
          </div>
        </div>
        <div className="actions">
          <a className="button secondary" href="#ad">Jump to Ad</a>
          <a className="button" href="#make">Generate Video</a>
        </div>
      </header>

      <section className="hero">
        <div className="card">
          <h1 className="title">High-converting ad for SSC GD by CareerSure</h1>
          <p className="subtitle">
            Animated web ad with one-click recording to downloadable video (webm).
          </p>

          <div className="meta">
            <div className="pill">Duration: ~20s</div>
            <div className="pill">Resolution: 1280x720 (HD)</div>
            <div className="pill">FPS: 30</div>
            <div className="pill">Audio: Synth background</div>
          </div>

          <p className="notice">
            Tip: Click "Generate Video" below to render and download the ad as a video file.
          </p>
        </div>

        <div className="card" id="ad">
          <AdCanvas />
          <div className="footer">? {new Date().getFullYear()} CareerSure. All rights reserved.</div>
        </div>
      </section>
    </div>
  );
}
