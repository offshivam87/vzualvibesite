"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowUpRight, ArrowDown, Play } from "lucide-react"
import { posterOf, Lightbox } from "./VideoWork"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const C = "https://res.cloudinary.com/e6z7hcao/video/upload"

/**
 * Three real reels, shown as a fanned hand of cards. Each card plays an 8-second, silent, 320px loop
 * (~130–250 KB) that starts loading only after the page has finished loading, so the hero text paints first.
 */
const reels = [
    { id: "v1797510629/expanse_final", label: "Motion graphics", title: "The $14.1M Reel" },
    { id: "v1797511196/Dhairya_gala", label: "Talking head", title: "Building Boss Glasses" },
    { id: "v1797511676/Adobe_Express_-_Karman_video", label: "Typography", title: "What His Mom Would Say" },
]

// the full videos, with sound, for the player that opens on tap
const fullReels = reels.map((r) => ({ id: r.id, title: r.title, src: `${C}/${r.id}.mp4` }))

const proof = [
    { n: "500+", label: "videos edited" },
    { n: "40+", label: "happy clients" },
    { n: "07", label: "websites live" },
]

export default function HomeHero() {
    const root = useRef(null)
    const [open, setOpen] = useState(null)
    const close = useCallback(() => setOpen(null), [])
    const step = useCallback((d) => setOpen((i) => (i + d + reels.length) % reels.length), [])

    // start the card videos once the page is idle; posters show until then.
    // Skipped when the visitor asked to save data or prefers reduced motion.
    useEffect(() => {
        const saveData = navigator.connection?.saveData
        if (saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        let idle
        const start = () => {
            idle = (window.requestIdleCallback || ((cb) => setTimeout(cb, 300)))(() => {
                root.current?.querySelectorAll("video[data-src]").forEach((v) => {
                    v.src = v.dataset.src
                    v.play().catch(() => {})
                })
            })
        }
        if (document.readyState === "complete") start()
        else window.addEventListener("load", start, { once: true })
        return () => {
            window.removeEventListener("load", start)
            if (idle && window.cancelIdleCallback) window.cancelIdleCallback(idle)
        }
    }, [])

    useGSAP(
        () => {
            const mm = gsap.matchMedia()
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.timeline({ delay: 0.1 })
                    .from(".hh-line > span", { yPercent: 115, duration: 1.1, stagger: 0.1, ease: "power4.out" })
                    .from(".hh [data-up]", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.08, ease: "power3.out" }, "-=0.7")
                    .from(
                        ".hh-reel",
                        { y: 160, rotation: 0, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: "power4.out" },
                        0.25,
                    )

                // the cards drift apart as the page scrolls away
                gsap.to(".hh-reels", {
                    yPercent: -12,
                    ease: "none",
                    scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
                })
            })

            // desktop: the hand of cards leans toward the pointer
            mm.add("(hover: hover) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
                const cards = gsap.utils.toArray(".hh-reel-in", root.current)
                const movers = cards.map((c) => ({
                    x: gsap.quickTo(c, "x", { duration: 0.8, ease: "power3.out" }),
                    y: gsap.quickTo(c, "y", { duration: 0.8, ease: "power3.out" }),
                }))
                const move = (e) => {
                    const px = e.clientX / window.innerWidth - 0.5
                    const py = e.clientY / window.innerHeight - 0.5
                    movers.forEach((m, i) => {
                        const depth = [14, 26, 18][i] ?? 16
                        m.x(px * depth)
                        m.y(py * depth)
                    })
                }
                window.addEventListener("pointermove", move)
                return () => window.removeEventListener("pointermove", move)
            })
        },
        { scope: root },
    )

    return (
        <section ref={root} className="hh" aria-labelledby="hh-h1">
            <div className="hh-bg" aria-hidden />
            <div className="hh-grid">
                <div className="hh-copy">
                    <p className="hh-kicker" data-up>
                        <span className="hh-dot" aria-hidden /> Creative agency · Gorakhpur
                    </p>

                    <p className="hh-title">
                        <span className="hh-line">
                            <span>Don&apos;t just</span>
                        </span>
                        <span className="hh-line">
                            <span>exist online.</span>
                        </span>
                        <span className="hh-line">
                            <span>
                                <em>Dominate.</em>
                            </span>
                        </span>
                    </p>

                    <h1 id="hh-h1" className="hh-h1" data-up>
                        Social media marketing, video editing &amp; website development agency in Gorakhpur, built to turn your viewers
                        into loyal customers.
                    </h1>

                    <div className="hh-cta" data-up>
                        <Link href="/portfolio" className="why-btn">
                            View our work <ArrowUpRight size={18} />
                        </Link>
                        <a href="#contact" className="hh-link">
                            Get in touch
                        </a>
                    </div>

                    <ul className="hh-proof" data-up>
                        {proof.map((p) => (
                            <li key={p.label}>
                                <strong>{p.n}</strong> {p.label}
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="hh-reels">
                    {reels.map((r, i) => (
                        <div key={r.id} className="hh-reel">
                            <button type="button" className="hh-reel-in" onClick={() => setOpen(i)} aria-label={`Watch ${r.title} with sound`}>
                                <video
                                    data-src={`${C}/q_auto:eco,w_320,du_8,ac_none/${r.id}.mp4`}
                                    poster={posterOf(`${C}/${r.id}.mp4`, 360)}
                                    muted
                                    loop
                                    playsInline
                                    preload="none"
                                />
                                <span className="hh-reel-label">{r.label}</span>
                                <span className="hh-reel-play" aria-hidden>
                                    <Play size={14} fill="currentColor" />
                                </span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {open !== null ? <Lightbox videos={fullReels} index={open} onClose={close} onStep={step} /> : null}

            <a href="#work" className="hh-scroll" aria-label="Scroll to our work">
                <ArrowDown size={14} /> Scroll
            </a>
        </section>
    )
}
