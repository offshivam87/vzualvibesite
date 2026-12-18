"use client"

import { useRef } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowUpRight, Phone } from "lucide-react"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const roles = ["Social media manager", "Video editor", "Web developer"]

const points = [
    {
        name: "Social Media Marketing",
        text: "Content calendars, Instagram & Facebook page management and paid ads targeted at customers in Gorakhpur and nearby areas, so local people discover, trust and buy from you.",
        tags: ["Instagram", "Facebook", "Paid ads"],
    },
    {
        name: "Video Editing",
        text: "Scroll-stopping reels, YouTube videos, ads and motion graphics. Hooks, captions, sound design and colour grading done by an editing team right here in Gorakhpur.",
        tags: ["Reels", "YouTube", "Motion"],
    },
    {
        name: "Website Development",
        text: "Fast, mobile-first websites for shops, clinics, restaurants, schools and startups, set up for Google search and built to turn visitors into enquiries on WhatsApp and call.",
        tags: ["Next.js", "SEO", "WhatsApp leads"],
    },
]

const LocalIntro = () => {
    const root = useRef(null)

    useGSAP(
        () => {
            const mm = gsap.matchMedia()
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                // headline + "3 hires → 1 team" equation
                gsap.timeline({ scrollTrigger: { trigger: ".why-top", start: "top 75%" } })
                    .from(".why-top [data-up]", { y: 40, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: "power3.out" })
                    .from(".why-role", { y: 16, autoAlpha: 0, duration: 0.5, stagger: 0.12 }, "-=0.3")
                    .to(".why-strike", { scaleX: 1, duration: 0.45, stagger: 0.18, ease: "power2.inOut" }, "+=0.1")
                    .to(".why-role", { color: "#5b6270", borderColor: "rgba(255,255,255,0.07)", duration: 0.4, stagger: 0.18 }, "<0.2")
                    .from(".why-equals", { autoAlpha: 0, x: -12, duration: 0.4 }, "-=0.1")
                    .from(".why-team", { clipPath: "inset(0 100% 0 0)", duration: 0.8, ease: "power3.inOut" }, "<")

                // index rows: the rule draws across, then the row rises in
                gsap.utils.toArray(".why-row", root.current).forEach((row) => {
                    gsap.timeline({ scrollTrigger: { trigger: row, start: "top 88%" } })
                        .from(row.querySelector(".why-rule"), { scaleX: 0, duration: 0.9, ease: "power3.inOut" })
                        .from(row.querySelectorAll("[data-cell]"), { y: 30, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: "power3.out" }, "-=0.5")
                })

                gsap.from(".why-cta > *", {
                    y: 20,
                    autoAlpha: 0,
                    stagger: 0.1,
                    duration: 0.6,
                    scrollTrigger: { trigger: ".why-cta", start: "top 92%" },
                })
            })
            // without motion, show the strike-throughs as drawn
            mm.add("(prefers-reduced-motion: reduce)", () => gsap.set(".why-strike", { scaleX: 1 }))
        },
        { scope: root },
    )

    return (
        <section ref={root} aria-labelledby="local-intro-heading" className="why">
            <div className="why-wrap">
                <div className="why-top">
                    <div className="why-meta" data-up>
                        <span className="video-slider-label !mb-0">Why VzualVibe</span>
                        <span className="why-coords">Vikas Nagar, Bargadwa · Gorakhpur 273007</span>
                    </div>

                    <h2 id="local-intro-heading" className="why-title" data-up>
                        Gorakhpur&apos;s all-in-one <em>digital agency</em>
                    </h2>

                    <div className="why-equation" aria-hidden>
                        <span className="why-label">Instead of hiring</span>
                        <div className="why-roles">
                            {roles.map((r) => (
                                <span key={r} className="why-role">
                                    {r}
                                    <span className="why-strike" />
                                </span>
                            ))}
                        </div>
                        <span className="why-equals">you get</span>
                        <span className="why-team">one team, in your city.</span>
                    </div>

                    <p className="why-lede" data-up>
                        VzualVibe is a creative agency based in Vikas Nagar Colony, Bargadwa, Gorakhpur. Instead of hiring a separate social
                        media manager, video editor and web developer, local businesses get one team that plans the content, edits the
                        videos, runs the pages and builds the website, all working toward one goal: <strong>more customers.</strong>
                    </p>
                </div>

                <ol className="why-list">
                    {points.map((p, i) => (
                        <li key={p.name} className="why-row">
                            <span className="why-rule" aria-hidden />
                            <span className="why-no" data-cell>
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <h3 className="why-name" data-cell>
                                {p.name} <span className="why-in">in Gorakhpur</span>
                            </h3>
                            <div className="why-body" data-cell>
                                <p>{p.text}</p>
                                <div className="why-tags">
                                    {p.tags.map((t) => (
                                        <span key={t}>{t}</span>
                                    ))}
                                </div>
                            </div>
                            <Link href="/services" className="why-go" data-cell aria-label={`${p.name} services`}>
                                <ArrowUpRight size={22} />
                            </Link>
                        </li>
                    ))}
                </ol>

                <div className="why-cta">
                    <Link href="/services" className="why-btn">
                        Explore services <ArrowUpRight size={18} />
                    </Link>
                    <a href="tel:+919935646806" className="why-call">
                        <Phone size={16} />
                        <span>
                            <small>Talk to us directly</small>
                            +91 99356 46806
                        </span>
                    </a>
                </div>
            </div>
        </section>
    )
}

export default LocalIntro
