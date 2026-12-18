"use client"

import { useRef } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { Clapperboard, Film, Sparkles, Code, ArrowRight } from "lucide-react"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const services = [
    {
        no: "01",
        title: "Short-Form",
        Icon: Clapperboard,
        tag: "Reels · Shorts · TikTok",
        points: ["Hook-first editing", "Word-by-word captions", "Trending SFX & music", "Retention pacing"],
    },
    {
        no: "02",
        title: "Long-Form",
        Icon: Film,
        tag: "YouTube · Podcasts",
        points: ["Story-driven cuts", "Talking-head edits", "Color grading", "Sound design"],
    },
    {
        no: "03",
        title: "Motion",
        Icon: Sparkles,
        tag: "Graphics · Ads",
        points: ["Animated titles", "Explainer videos", "Kinetic typography", "Logo animation"],
    },
    {
        no: "04",
        title: "Websites",
        Icon: Code,
        tag: "Next.js · React",
        points: ["High-conversion design", "SEO-ready build", "Lightning-fast pages", "Scalable code"],
    },
]

/** The face-down side of every card: an amber line pattern with the VV mark. */
function CardBack() {
    return (
        <div className="svc-face svc-back" aria-hidden>
            <svg viewBox="0 0 200 280" className="svc-back-art" preserveAspectRatio="none">
                <rect x="8" y="8" width="184" height="264" rx="10" />
                <rect x="16" y="16" width="168" height="248" rx="6" />
                <path d="M16 16 L100 140 L184 16 M16 264 L100 140 L184 264 M16 140 H184 M100 16 V264" />
                <path d="M16 78 L100 140 L184 78 M16 202 L100 140 L184 202" />
                <circle cx="100" cy="140" r="44" />
                <circle cx="100" cy="140" r="30" />
                <path d="M100 84 L148 140 L100 196 L52 140 Z" />
            </svg>
            <span className="svc-back-mark">VV</span>
        </div>
    )
}

function CardFront({ s }) {
    const { Icon } = s
    return (
        <div className="svc-face svc-front">
            <div className="svc-front-top">
                <span className="svc-title">{s.title}</span>
                <span className="svc-icon"><Icon size={18} strokeWidth={2.4} /></span>
            </div>
            <span className="svc-tag">{s.tag}</span>
            <ul className="svc-list">
                {s.points.map((p) => (
                    <li key={p}>{p}</li>
                ))}
            </ul>
            {/* mirrored footer, like a playing card */}
            <div className="svc-front-bottom" aria-hidden>
                <span className="svc-title">{s.title}</span>
                <span className="svc-icon"><Icon size={18} strokeWidth={2.4} /></span>
            </div>
            <span className="svc-no" aria-hidden>{s.no}</span>
            <span className="svc-shine" aria-hidden />
        </div>
    )
}

const WhatWeDo = () => {
    const root = useRef(null)

    useGSAP(
        () => {
            const cards = gsap.utils.toArray(".svc-card", root.current)
            const flips = gsap.utils.toArray(".svc-flip", root.current)
            const row = root.current.querySelector(".svc-row")
            const mm = gsap.matchMedia()

            // Desktop: pin the section; cards rise as a face-down stack, fan out, then flip one by one.
            mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
                // distance from each card's resting spot to the middle of the row (offsetLeft ignores transforms)
                const toCenter = (i) => row.offsetWidth / 2 - (cards[i].offsetLeft + cards[i].offsetWidth / 2)
                const mid = (cards.length - 1) / 2

                gsap.set(flips, { rotationY: 180 })

                const tl = gsap.timeline({
                    defaults: { ease: "power2.inOut" },
                    scrollTrigger: {
                        trigger: root.current,
                        start: "top top",
                        end: "+=260%",
                        pin: ".svc-stage",
                        scrub: 1,
                        invalidateOnRefresh: true,
                    },
                })

                tl.fromTo(
                    cards,
                    {
                        x: (i) => toCenter(i) + (i - mid) * 6,
                        y: () => window.innerHeight * 0.8,
                        rotation: (i) => (i - mid) * 4,
                    },
                    { y: (i) => i * -4, duration: 1, stagger: 0.06, ease: "power3.out" },
                )
                    .from(".svc-sub", { autoAlpha: 0, y: 20, duration: 0.5 }, 0.2)
                    // fan out in an arc
                    .to(cards, {
                        x: (i) => toCenter(i) * 0.55,
                        y: (i) => Math.abs(i - mid) * 26,
                        rotation: (i) => (i - mid) * 9,
                        duration: 0.9,
                    })
                    // deal into the row
                    .to(cards, { x: 0, y: 0, rotation: 0, duration: 1 })
                    // flip, one after another
                    .to(flips, { rotationY: 0, duration: 0.9, stagger: 0.22, ease: "power3.inOut" }, "-=0.55")
                    .from(".svc-cta", { autoAlpha: 0, y: 24, duration: 0.5 }, "-=0.3")
                    .to({}, { duration: 0.4 }) // small hold before unpinning
            })

            // Tablet & mobile: no pin. Each card flips over as it scrolls into view.
            mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
                cards.forEach((card, i) => {
                    const flip = flips[i]
                    const tilt = i % 2 ? 7 : -7
                    gsap.timeline({
                        scrollTrigger: { trigger: card, start: "top 95%", end: "top 45%", scrub: 0.8 },
                    })
                        .fromTo(card, { y: 120, rotation: tilt, scale: 0.9 }, { y: 0, rotation: 0, scale: 1, ease: "power2.out", duration: 1 })
                        .fromTo(flip, { rotationY: 180 }, { rotationY: 0, ease: "power2.inOut", duration: 0.8 }, 0.2)
                })
                gsap.from(".svc-cta", {
                    autoAlpha: 0,
                    y: 24,
                    scrollTrigger: { trigger: ".svc-cta", start: "top 92%" },
                })
            })

            // Hover: the card tilts toward the pointer and a light streak follows it.
            mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
                const offs = []
                gsap.utils.toArray(".svc-tilt", root.current).forEach((el) => {
                    const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" })
                    const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" })
                    const move = (e) => {
                        const r = el.getBoundingClientRect()
                        const px = (e.clientX - r.left) / r.width
                        const py = (e.clientY - r.top) / r.height
                        rx((0.5 - py) * 16)
                        ry((px - 0.5) * 16)
                        el.style.setProperty("--mx", `${px * 100}%`)
                        el.style.setProperty("--my", `${py * 100}%`)
                    }
                    const leave = () => {
                        rx(0)
                        ry(0)
                    }
                    el.addEventListener("pointermove", move)
                    el.addEventListener("pointerleave", leave)
                    offs.push(() => {
                        el.removeEventListener("pointermove", move)
                        el.removeEventListener("pointerleave", leave)
                    })
                })
                return () => offs.forEach((off) => off())
            })
        },
        { scope: root },
    )

    return (
        <section ref={root} className="svc" aria-labelledby="svc-title">
            <div className="svc-stage">
                <div className="svc-head">
                    <span className="video-slider-label">Services</span>
                    <h2 id="svc-title" className="video-slider-heading">
                        Our <span className="video-slider-heading--accent">Services</span>
                    </h2>
                    <p className="svc-sub">
                        Four ways we make your brand impossible to scroll past, from the first frame to the final deploy.
                    </p>
                </div>

                <ul className="svc-row">
                    {services.map((s) => (
                        <li key={s.no} className="svc-card">
                            <div className="svc-tilt">
                                <div className="svc-flip">
                                    <CardFront s={s} />
                                    <CardBack />
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="svc-cta">
                    <Link
                        href="/contact"
                        className="group inline-flex items-center gap-2 rounded-full bg-yellow-400 px-7 py-3 font-bold text-black transition-all hover:bg-yellow-500 active:scale-95 shadow-[0_0_15px_rgba(250,204,21,0.25)] hover:shadow-[0_0_24px_rgba(250,204,21,0.45)]"
                    >
                        Get a Quote
                        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link href="/services" className="text-sm text-gray-400 underline-offset-4 hover:text-white hover:underline">
                        See all services
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default WhatWeDo
