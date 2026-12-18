import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { site } from "./site"

/**
 * The 1200×630 share image shown when a link is pasted into WhatsApp, Facebook, LinkedIn or X.
 * Each page's opengraph-image.js passes its own kicker, title and pills.
 * Rendered once at build time, so it costs nothing per visit.
 */
export const ogSize = { width: 1200, height: 630 }
export const ogContentType = "image/png"

const file = (p) => readFile(join(process.cwd(), p))

export async function renderOg({ kicker, title, highlight, pills = [] }) {
    const [regular, bold, logo] = await Promise.all([
        file("lib/fonts/Inter-500.ttf"),
        file("lib/fonts/Inter-800.ttf"),
        file("public/logo-512.png"),
    ])
    const logoSrc = `data:image/png;base64,${logo.toString("base64")}`

    return new ImageResponse(
        (
            <div
                style={{
                    width: "100%",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "56px 72px 60px",
                    background: "#0a0a0a",
                    backgroundImage:
                        "radial-gradient(circle at 88% 8%, rgba(245,166,35,0.38) 0%, rgba(245,166,35,0) 46%), radial-gradient(circle at 0% 100%, rgba(245,166,35,0.12) 0%, rgba(245,166,35,0) 40%)",
                    color: "#fff",
                    fontFamily: "Inter",
                }}
            >
                {/* brand row */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
                        <img src={logoSrc} width={64} height={64} style={{ borderRadius: 999 }} />
                        <div style={{ fontSize: 38, fontWeight: 800, letterSpacing: -1.5 }}>vzualvibe</div>
                    </div>
                    <div style={{ display: "flex", fontSize: 24, color: "rgba(255,255,255,0.55)" }}>Gorakhpur · India</div>
                </div>

                {/* message */}
                <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                        style={{
                            display: "flex",
                            fontSize: 24,
                            fontWeight: 500,
                            letterSpacing: 4,
                            textTransform: "uppercase",
                            color: "#f5a623",
                            marginBottom: 18,
                        }}
                    >
                        {kicker}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, lineHeight: 0.98, letterSpacing: -4.5 }}>
                        <span>{title}</span>
                        <span style={{ color: "#f5a623" }}>{highlight}</span>
                    </div>
                </div>

                {/* pills + domain */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", gap: 12 }}>
                        {pills.map((p) => (
                            <div
                                key={p}
                                style={{
                                    display: "flex",
                                    padding: "11px 22px",
                                    borderRadius: 999,
                                    border: "1.5px solid rgba(255,255,255,0.22)",
                                    fontSize: 22,
                                    color: "rgba(255,255,255,0.85)",
                                }}
                            >
                                {p}
                            </div>
                        ))}
                    </div>
                    <div style={{ display: "flex", fontSize: 26, fontWeight: 800, color: "#f5a623" }}>{site.domain}</div>
                </div>
            </div>
        ),
        {
            ...ogSize,
            fonts: [
                { name: "Inter", data: regular, weight: 500, style: "normal" },
                { name: "Inter", data: bold, weight: 800, style: "normal" },
            ],
        },
    )
}
