import { CirclePlay, Download, ShieldCheck } from "lucide-react";
import type { FeatureId } from "@/data/content";

/**
 * Code-drawn vignette for each Veda pillar. Shared by the home bento grid
 * and the dedicated feature detail pages.
 */
export function FeatureVisual({ id }: { id: FeatureId }) {
  if (id === "streaming") {
    return (
      <div className="feature-visual fv-zero" aria-hidden="true">
        <div className="fv-zero-label">
          <span>₹</span> every month
        </div>
        <div className="fv-zero-number">0</div>
        <div className="fv-zero-foot">
          <span className="fv-zero-chip">No subscription</span>
          <span className="fv-zero-chip">No hidden fees</span>
        </div>
      </div>
    );
  }

  if (id === "privacy") {
    return (
      <div className="feature-visual fv-privacy" aria-hidden="true">
        <div className="fv-privacy-orbit">
          <span className="fv-privacy-ring fv-privacy-ring--outer" />
          <span className="fv-privacy-ring fv-privacy-ring--inner" />
          <span className="fv-privacy-core">
            <ShieldCheck size={24} strokeWidth={1.8} />
          </span>
          <i className="fv-privacy-dot fv-privacy-dot--a" />
          <i className="fv-privacy-dot fv-privacy-dot--b" />
        </div>
        <div className="fv-privacy-tags">
          <span>0 trackers</span>
          <span>No ad ID</span>
          <span>On-device</span>
        </div>
      </div>
    );
  }

  if (id === "cast") {
    return (
      <div className="feature-visual fv-cast" aria-hidden="true">
        <div className="fv-cast-screen">
          <div className="fv-cast-art" />
          <span className="fv-cast-play">
            <CirclePlay size={22} />
          </span>
          <div className="fv-cast-waves">
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="fv-cast-pill">
          <span className="status-dot" />
          Living Room TV · Connected
        </div>
      </div>
    );
  }

  if (id === "plugins") {
    return (
      <div className="feature-visual fv-code" aria-hidden="true">
        <div className="fv-code-head">
          <span />
          <span />
          <span />
          <em>my-library.plugin</em>
        </div>
        <pre>
          <code>
            <span className="fv-code-coral">veda</span>
            <span className="fv-code-white">.</span>
            <span className="fv-code-amber">addSource</span>
            <span className="fv-code-white">{"({"}</span>
            {"\n  "}
            <span className="fv-code-cyan">name</span>
            <span className="fv-code-white">: </span>
            <span className="fv-code-muted">&quot;my-library&quot;</span>
            <span className="fv-code-white">,</span>
            {"\n  "}
            <span className="fv-code-cyan">play</span>
            <span className="fv-code-white">: () =&gt; </span>
            <span className="fv-code-coral">veda</span>
            <span className="fv-code-white">.</span>
            <span className="fv-code-amber">play</span>
            <span className="fv-code-white">()</span>
            {"\n"}
            <span className="fv-code-white">{"})"}</span>
          </code>
        </pre>
      </div>
    );
  }

  if (id === "offline") {
    return (
      <div className="feature-visual fv-offline" aria-hidden="true">
        <div className="fv-offline-ring">
          <div className="fv-offline-core">
            <Download size={20} />
          </div>
        </div>
        <div className="fv-offline-copy">
          <span className="fv-offline-kicker">Saved for offline</span>
          <strong>Neon Dhara · 4K</strong>
          <div className="fv-offline-bar">
            <span />
          </div>
          <span className="fv-offline-meta">2.4 GB of 3.1 GB · resumes automatically</span>
        </div>
      </div>
    );
  }

  return (
    <div className="feature-visual fv-community" aria-hidden="true">
      <div className="fv-avatars">
        <span style={{ background: "linear-gradient(145deg,#ffb36b,#ff6b4b)" }}>A</span>
        <span style={{ background: "linear-gradient(145deg,#67c9d8,#3b7ea8)" }}>R</span>
        <span style={{ background: "linear-gradient(145deg,#b0a2ff,#6f65d8)" }}>M</span>
        <span style={{ background: "linear-gradient(145deg,#ffd17a,#e99038)" }}>S</span>
        <span className="fv-avatars-more">+2.4k</span>
      </div>
      <div className="fv-chat">
        <span className="fv-chat-dot" />
        <div>
          <strong>Built together.</strong>
          <span>Share setups, swap picks, shape what&apos;s next.</span>
        </div>
      </div>
    </div>
  );
}
