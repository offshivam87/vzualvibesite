"use client"

import { useRef } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowUpRight } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { clients } from "../HomeSections/HeroMarquee"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const story = [
    "VzualVibe began with a simple observation: brands were struggling to merge high-quality video with seamless digital experiences. Too often, a great video lived on a slow website, or a beautiful website had no story to tell.",
    "In 2024, our founders, a tech-driven developer and a cinematic storyteller, put motion graphics and full-stack development under one roof, so a brand never has to choose between looking good and working well.",
    "Today we partner with businesses in Gorakhpur and across India, from the first frame of a reel to the final pixel of a website.",
]

const numbers = [
    { value: 500, suffix: "+", label: "Videos edited" },
    { value: 50, suffix: "+", label: "Projects delivered" },
    { value: 40, suffix: "+", label: "Happy clients" },
    { value: 3, suffix: "+", label: "Years of experience" },
]

const beliefs = [
    { name: "One team, one goal", line: "Your videos, pages and website are planned together, not by three vendors who never talk to each other." },
    { name: "Fast, then flawless", line: "You see a first draft quickly. We fix the story first, then polish every caption, cut and pixel." },
    { name: "Made to perform", line: "Every reel has a hook and every page has a call to action. We judge our work by customers, not likes." },
    { name: "Local, world-class", line: "Based in Vikas Nagar Colony, Bargadwa, Gorakhpur, working with brands across India, from manufacturers to doctors." },
]


const AboutClient = () => {
    const root = useRef(null)

    useGSAP(
        () => {
            const mm = gsap.matchMedia()
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.timeline({ delay: 0.15 })
                    .from(".pf-hero-line > span", { yPercent: 110, duration: 1, stagger: 0.12, ease: "power4.out" })
                    .from(".pf-hero [data-up]", { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, "-=0.6")

                // the story lights up word by word as you read down
                gsap.utils.toArray(".ab-story p", root.current).forEach((p) => {
                    gsap.fromTo(
                        p.querySelectorAll(".ab-w"),
                        { opacity: 0.18 },
                        { opacity: 1, stagger: 0.05, ease: "none", scrollTrigger: { trigger: p, start: "top 80%", end: "bottom 45%", scrub: true } },
                    )
                })

                gsap.utils.toArray(".ab-num dd", root.current).forEach((dd) => {
                    const end = Number(dd.dataset.value)
                    const obj = { v: 0 }
                    gsap.to(obj, {
                        v: end,
                        duration: 1.6,
                        ease: "power2.out",
                        scrollTrigger: { trigger: dd, start: "top 90%", once: true },
                        onUpdate: () => (dd.firstChild.textContent = Math.round(obj.v)),
                    })
                })

                gsap.from(".ab-belief", {
                    y: 40,
                    opacity: 0,
                    duration: 0.8,
                    stagger: 0.1,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".ab-beliefs", start: "top 80%", once: true },
                })
            })
        },
        { scope: root },
    )

    return (
        <div ref={root} className="pf">
            <Navbar />

            <main>
                <header className="pf-hero">
                    <span className="video-slider-label" data-up>
                        About us
                    </span>
                    <h1 className="pf-hero-title">
                        <span className="pf-hero-line">
                            <span>Where code</span>
                        </span>
                        <span className="pf-hero-line">
                            <span>
                                meets <em>creativity.</em>
                            </span>
                        </span>
                    </h1>
                    <div className="pf-hero-foot">
                        <p data-up>
                            VzualVibe is a creative agency in Vikas Nagar Colony, Bargadwa, Gorakhpur, founded by a tech-driven developer and a
                            cinematic storyteller. We edit the videos, build the websites and run the pages.
                        </p>
                        <dl className="pf-stats" data-up>
                            <div>
                                <dt>Founded</dt>
                                <dd>2024</dd>
                            </div>
                            <div>
                                <dt>Based in</dt>
                                <dd>Gorakhpur</dd>
                            </div>
                            <div>
                                <dt>Clients</dt>
                                <dd>40+</dd>
                            </div>
                        </dl>
                    </div>
                </header>

                <section className="ab-story-wrap" aria-labelledby="ab-story-title">
                    <div className="ab-story-head">
                        <span className="pf-sec-no">01 · OUR STORY</span>
                        <h2 id="ab-story-title" className="pf-sec-title">
                            How we started.
                        </h2>
                    </div>
                    <div className="ab-story">
                        {story.map((para, i) => (
                            <p key={i}>
                                {para.split(" ").map((w, k) => (
                                    <span key={k} className="ab-w">
                                        {w}{" "}
                                    </span>
                                ))}
                            </p>
                        ))}
                    </div>
                </section>

                <dl className="ab-nums">
                    {numbers.map((n) => (
                        <div key={n.label} className="ab-num">
                            <dd data-value={n.value}>
                                <span>{n.value}</span>
                                <em>{n.suffix}</em>
                            </dd>
                            <dt>{n.label}</dt>
                        </div>
                    ))}
                </dl>

                <section className="ab-beliefs-wrap" aria-labelledby="ab-beliefs-title">
                    <div className="pf-sec-head">
                        <span className="pf-sec-no">02</span>
                        <h2 id="ab-beliefs-title" className="pf-sec-title">
                            What we believe
                        </h2>
                        <p className="pf-sec-line">Four rules behind every reel we cut and every site we ship.</p>
                        <span className="pf-sec-count">04 principles</span>
                    </div>
                    <ol className="ab-beliefs">
                        {beliefs.map((b, i) => (
                            <li key={b.name} className="ab-belief">
                                <span className="ab-belief-no">{String(i + 1).padStart(2, "0")}</span>
                                <h3>{b.name}</h3>
                                <p>{b.line}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="ab-clients" aria-labelledby="ab-clients-title">
                    <h2 id="ab-clients-title" className="ab-clients-title">
                        Brands we&apos;ve worked with
                    </h2>
                    <ul>
                        {clients.map((c) => (
                            <li key={c.logo} className={c.wordmark ? "is-wordmark" : ""}>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={c.logo} alt={c.wordmark ? c.alt : ""} loading="lazy" />
                                {c.wordmark ? null : <span>{c.name}</span>}
                            </li>
                        ))}
                    </ul>
                </section>

                <section className="pf-end" aria-label="Work with us">
                    <p className="pf-end-kicker">Let&apos;s build something</p>
                    <h2 className="pf-end-title">
                        Your brand, <em>our next story.</em>
                    </h2>
                    <div className="pf-end-cta">
                        <Link href="/contact" className="why-btn">
                            Work with us <ArrowUpRight size={18} />
                        </Link>
                        <Link href="/portfolio" className="pf-end-link">
                            See our work
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}

export default AboutClient
