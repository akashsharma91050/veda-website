import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";
export const ogAlt = `${siteConfig.name} — ${siteConfig.tagline}. Premium streaming for every screen.`;

const chips = ["4K HDR", "Cast to TV", "Offline downloads", "Zero ads"];

/** The app emblem embedded as a data URI so Satori needs no network fetch. */
const emblemSrc = `data:image/png;base64,${readFileSync(
  join(process.cwd(), "public", "icon-192.png"),
).toString("base64")}`;

/**
 * Code-drawn social share card. Built with plain flex boxes so Next's
 * Satori renderer does not need any external fonts or images at build time.
 */
export function createVedaOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#17181a",
          color: "#f4f4f4",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        {/* Warm coral glow, top right */}
        <div
          style={{
            position: "absolute",
            right: -130,
            top: -190,
            width: 680,
            height: 680,
            display: "flex",
            background:
              "radial-gradient(circle, rgba(255,138,128,0.36) 0%, rgba(255,138,128,0) 68%)",
          }}
        />
        {/* Cool cyan whisper, bottom left */}
        <div
          style={{
            position: "absolute",
            left: -230,
            bottom: -280,
            width: 700,
            height: 700,
            display: "flex",
            background:
              "radial-gradient(circle, rgba(108,200,255,0.16) 0%, rgba(108,200,255,0) 68%)",
          }}
        />

        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 68px 48px",
          }}
        >
          {/* Top bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {/* eslint-disable-next-line @next/next/no-img-element -- Satori only renders plain img */}
              <img src={emblemSrc} alt="" width={74} height={74} style={{ objectFit: "contain" }} />
              <div
                style={{
                  display: "flex",
                  fontSize: 40,
                  fontWeight: 700,
                  letterSpacing: -1.2,
                }}
              >
                Veda
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "11px 20px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.04)",
                fontSize: 17,
                letterSpacing: 1.6,
                color: "#cfd1d4",
              }}
            >
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 999,
                  background: "#ff8a80",
                  display: "flex",
                }}
              />
              STREAMING APP · V{siteConfig.release.version}
            </div>
          </div>

          {/* Main row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 44,
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                flex: 1,
                maxWidth: 690,
              }}
            >
              <div
                style={{
                  display: "flex",
                  fontSize: 17,
                  fontWeight: 600,
                  letterSpacing: 2.4,
                  color: "#ff9d95",
                  marginBottom: 18,
                }}
              >
                MOVIES · SERIES · LIVE TV · YOUR LIBRARY
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  fontSize: 92,
                  fontWeight: 800,
                  letterSpacing: -4,
                  lineHeight: 0.98,
                }}
              >
                <span>Every story.</span>
                <span style={{ color: "#ff9c93" }}>Every screen.</span>
              </div>
              <div
                style={{
                  display: "flex",
                  marginTop: 24,
                  fontSize: 24,
                  lineHeight: 1.42,
                  color: "#a9acb1",
                  maxWidth: 590,
                }}
              >
                One private, lightning-fast streaming app for Android, TV, web
                and desktop.
              </div>
            </div>

            {/* Mini cinema player card */}
            <div
              style={{
                width: 336,
                display: "flex",
                flexDirection: "column",
                borderRadius: 24,
                border: "1px solid rgba(255,255,255,0.13)",
                background: "#191a1d",
                padding: 14,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: 176,
                  display: "flex",
                  position: "relative",
                  borderRadius: 16,
                  overflow: "hidden",
                  background:
                    "linear-gradient(160deg, #082632 0%, #1c3a4f 42%, #ff9a90 78%, #ff7065 100%)",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 126,
                    top: 34,
                    width: 100,
                    height: 100,
                    borderRadius: 999,
                    display: "flex",
                    background: "linear-gradient(180deg, #ffd58f 0%, #ff8e85 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: 0,
                    width: 336,
                    height: 74,
                    display: "flex",
                    background: "linear-gradient(180deg, rgba(3,12,16,0) 0%, #031017 100%)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 14,
                    top: 14,
                    display: "flex",
                    padding: "6px 11px",
                    borderRadius: 999,
                    background: "rgba(19,20,24,0.55)",
                    fontSize: 13,
                    letterSpacing: 1.2,
                    color: "#ffe3d7",
                  }}
                >
                  VEDA ORIGINAL
                </div>
                <div
                  style={{
                    position: "absolute",
                    right: 14,
                    top: 14,
                    display: "flex",
                    padding: "6px 11px",
                    borderRadius: 8,
                    background: "rgba(19,20,24,0.55)",
                    fontSize: 13,
                    color: "#f4f4f4",
                  }}
                >
                  4K HDR
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: 16,
                    bottom: 14,
                    display: "flex",
                    fontSize: 25,
                    fontWeight: 700,
                    letterSpacing: -0.6,
                    color: "#ffffff",
                  }}
                >
                  Neon Dhara
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  marginTop: 14,
                }}
              >
                <div
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 999,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#ff8a80",
                  }}
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" style={{ marginLeft: 2 }}>
                    <path d="M7.6 4.9c0-.9 1-1.45 1.75-.98l11 7.1c.7.45.7 1.5 0 1.96l-11 7.1c-.75.47-1.75-.08-1.75-.98V4.9Z" fill="#241a18" />
                  </svg>
                </div>
                <div
                  style={{
                    display: "flex",
                    flex: 1,
                    height: 5,
                    borderRadius: 999,
                    background: "rgba(255,255,255,0.12)",
                  }}
                >
                  <div
                    style={{
                      width: "42%",
                      height: 5,
                      borderRadius: 999,
                      background: "#ff8a80",
                      display: "flex",
                    }}
                  />
                </div>
                <div style={{ display: "flex", fontSize: 14, color: "#8a8d93" }}>
                  54:12
                </div>
              </div>
            </div>
          </div>

          {/* Footer chips */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
              {chips.map((chip) => (
                <div
                  key={chip}
                  style={{ display: "flex", alignItems: "center", gap: 9 }}
                >
                  <div
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: 999,
                      background: "#ff8a80",
                      display: "flex",
                    }}
                  />
                  <span style={{ fontSize: 19, color: "#cfd1d4" }}>{chip}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", fontSize: 18, color: "#7f8288" }}>
              Free to use · Private by design
            </div>
          </div>
        </div>
      </div>
    ),
    ogSize,
  );
}
