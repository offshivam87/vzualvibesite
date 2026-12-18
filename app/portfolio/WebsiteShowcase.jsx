"use client"

import { useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowUpRight, Check } from "lucide-react"
import { websites } from "./data"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const host = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

export default function WebsiteShowcase() {
    const root = useRef(null)

    // one gentle rise-in per card, played once; nothing fades or hides on the way back
    useGSAP(
        () => {
            const mm = gsap.matchMedia()
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.utils.toArray(".ws-card", root.current).forEach((card) => {
                    gsap.from(card, {
                        y: 50,
                        opacity: 0,
                        duration: 0.9,
                        ease: "power3.out",
                        scrollTrigger: { trigger: card, start: "top 90%", once: true },
                    })
                })
            })
        },
        { scope: root },
    )

    return (
        <section ref={root} className="ws" aria-labelledby="ws-title">
            <div className="pf-sec-head ws-head">
                <span className="pf-sec-no">WEB</span>
                <h2 id="ws-title" className="pf-sec-title">
                    Websites
                </h2>
                <p className="pf-sec-line">Designed and built in-house: fast, mobile-first and made to bring enquiries.</p>
                <span className="pf-sec-count">{String(websites.length).padStart(2, "0")} live projects</span>
            </div>

            <ol className="ws-list">
                {websites.map((w, i) => (
                    <li key={w.name} className={`ws-card${i === 0 ? " is-featured" : ""}`} style={{ "--ws-accent": w.accent }}>
                        <a href={w.link} target="_blank" rel="noopener noreferrer" className="ws-browser" aria-label={`Open the ${w.name} website`}>
                            <span className="ws-bar">
                                <span className="ws-dots" aria-hidden>
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <span className="ws-url">{host(w.link)}</span>
                                <span className="ws-live">
                                    <span className="ws-pulse" aria-hidden /> Live
                                </span>
                            </span>
                            <span className="ws-shot">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={w.image} alt={`${w.name}: ${w.kind.toLowerCase()} home page`} loading="lazy" />
                                <span className="ws-visit" aria-hidden>
                                    Visit site <ArrowUpRight size={16} />
                                </span>
                            </span>
                        </a>

                        <div className="ws-info">
                            <div className="ws-top">
                                <span className="ws-no">{String(i + 1).padStart(2, "0")}</span>
                                <span className="ws-kind">{w.kind}</span>
                            </div>
                            <h3 className="ws-name">{w.name}</h3>
                            <p className="ws-desc">{w.desc}</p>
                            <ul className="ws-points">
                                {w.points.map((p) => (
                                    <li key={p}>
                                        <Check size={15} /> {p}
                                    </li>
                                ))}
                            </ul>
                            <div className="ws-tags">
                                {w.tags.map((t) => (
                                    <span key={t}>{t}</span>
                                ))}
                            </div>
                            <a href={w.link} target="_blank" rel="noopener noreferrer" className="ws-cta">
                                Visit live website <ArrowUpRight size={17} />
                            </a>
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    )
}
