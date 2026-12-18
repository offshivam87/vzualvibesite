"use client"

import { useRef } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowUpRight, Check } from "lucide-react"
import { websites } from "../portfolio/data"

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** The live client sites that have a full-page capture. */
const sites = websites.filter((w) => w.full)

const hostOf = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")

/**
 * "Our Website Work" on the home page. Each site sits in a browser frame; while it passes through the
 * viewport the full-page capture inside the frame scrolls from header to footer, so the whole site is seen.
 * Older demo sites: WebsiteCard.jsx (no longer used here).
 */
export default function HomeWebsites() {
    const root = useRef(null)

    useGSAP(
        () => {
            const mm = gsap.matchMedia()
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.from(".hw-head [data-up]", {
                    y: 30,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.08,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".hw-head", start: "top 85%", once: true },
                })

                gsap.utils.toArray(".hw-item", root.current).forEach((item) => {
                    const view = item.querySelector(".hw-view")
                    const img = item.querySelector(".hw-view img")

                    gsap.from(item.querySelectorAll("[data-up]"), {
                        y: 40,
                        opacity: 0,
                        duration: 0.8,
                        stagger: 0.08,
                        ease: "power3.out",
                        scrollTrigger: { trigger: item, start: "top 85%", once: true },
                    })

                    // scroll the page capture inside the frame, top to bottom
                    gsap.fromTo(
                        img,
                        { y: 0 },
                        {
                            y: () => -Math.max(0, img.offsetHeight - view.offsetHeight),
                            ease: "none",
                            scrollTrigger: {
                                trigger: view,
                                start: "top 85%",
                                end: "bottom 15%",
                                scrub: 0.6,
                                invalidateOnRefresh: true,
                                onUpdate: (self) => item.style.setProperty("--hw-p", self.progress.toFixed(3)),
                            },
                        },
                    )
                    // the capture is lazy: measure again once it has its real height
                    if (!img.complete) img.addEventListener("load", () => ScrollTrigger.refresh(), { once: true })
                })
            })
        },
        { scope: root },
    )

    return (
        <section ref={root} className="hw" aria-labelledby="hw-title">
            <div className="hw-head">
                <span className="video-slider-label" data-up>
                    Website work
                </span>
                <h2 id="hw-title" className="hw-title" data-up>
                    Websites that <em>bring enquiries.</em>
                </h2>
                <p className="hw-sub" data-up>
                    Live sites we designed and built for real businesses. Scroll to see each one, top to bottom.
                </p>
            </div>

            <ol className="hw-list">
                {sites.map((w, i) => (
                    <li key={w.name} className="hw-item" style={{ "--hw-accent": w.accent }}>
                        <a href={w.link} target="_blank" rel="noopener noreferrer" className="hw-browser" data-up aria-label={`Open ${w.name} in a new tab`}>
                            <span className="hw-bar" aria-hidden>
                                <span className="hw-dots">
                                    <i />
                                    <i />
                                    <i />
                                </span>
                                <span className="hw-url">{hostOf(w.link)}</span>
                                <span className="hw-live">Live</span>
                            </span>
                            <span className="hw-view">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={w.full} alt={`${w.name} website, full page`} loading="lazy" decoding="async" />
                            </span>
                            <span className="hw-progress" aria-hidden />
                        </a>

                        <div className="hw-info">
                            <div className="hw-meta" data-up>
                                <span className="hw-no">{String(i + 1).padStart(2, "0")}</span>
                                <span className="hw-kind">{w.kind}</span>
                            </div>
                            <h3 className="hw-name" data-up>
                                {w.name}
                            </h3>
                            <p className="hw-desc" data-up>
                                {w.desc}
                            </p>
                            <ul className="hw-points" data-up>
                                {w.points.map((p) => (
                                    <li key={p}>
                                        <Check size={15} /> {p}
                                    </li>
                                ))}
                            </ul>
                            <a href={w.link} target="_blank" rel="noopener noreferrer" className="hw-visit" data-up>
                                Visit {hostOf(w.link)} <ArrowUpRight size={17} />
                            </a>
                        </div>
                    </li>
                ))}
            </ol>

            <div className="hw-foot">
                <Link href="/portfolio" className="why-btn">
                    See all websites <ArrowUpRight size={18} />
                </Link>
                <Link href="/contact" className="hh-link">
                    Get your website built
                </Link>
            </div>
        </section>
    )
}
