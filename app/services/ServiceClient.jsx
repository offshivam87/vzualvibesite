"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowUpRight, Check } from "lucide-react"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { getLenis } from "@/components/SmoothScroll"
import { posterOf } from "../HomeSections/VideoWork"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const C = "https://res.cloudinary.com/e6z7hcao/video/upload"
const D = "https://res.cloudinary.com/dlsxtmkaq/video/upload"
const reel = (path) => ({ image: posterOf(`${C}/${path}.mp4`, 360), tall: true })

/** Everything VzualVibe offers. `samples` are frames from real work and link to the portfolio. */
const services = [
    {
        id: "reels",
        name: "Short-Form Video",
        short: "Reels & Shorts",
        lede: "Reels, Shorts and ads cut to stop the scroll: a hook in the first second, captions on every word, and pacing that keeps people watching to the end.",
        get: ["Hook-first editing", "Word-by-word animated captions", "Trending SFX, music and transitions", "Colour grading", "Thumbnails and covers"],
        for: ["Creators", "Founders", "Restaurants", "Real estate", "Jewellers"],
        samples: [reel("v1797511196/Dhairya_gala"), reel("v1797509829/BECREATIVE_SAMPLE"), reel("v1797511676/Adobe_Express_-_Karman_video")],
    },
    {
        id: "youtube",
        name: "Long-Form & YouTube",
        short: "YouTube & podcasts",
        lede: "Story-driven edits for YouTube videos, podcasts and brand films: tight structure, clean sound and graphics that explain without slowing things down.",
        get: ["Story structure and pacing", "Podcast & talking-head edits", "B-roll, graphics and lower thirds", "Sound design and mixing", "Chapters and Shorts cut from the long video"],
        for: ["YouTubers", "Podcasts", "Brand films", "Courses"],
        samples: [
            { image: "https://i.ytimg.com/vi/sZ34CbyNH0c/hqdefault.jpg" },
            { image: posterOf(`${C}/v1797509876/Website_roundup.mp4`, 480) },
        ],
    },
    {
        id: "motion",
        name: "Motion Graphics",
        short: "Explainers & ads",
        lede: "Animated explainers, results reels, kinetic typography and UI animations that make an idea clear and your brand look expensive.",
        get: ["Explainer and promo videos", "Kinetic typography", "Logo and title animation", "UI / app motion", "Faceless content for pages"],
        for: ["Agencies", "SaaS & apps", "Ad campaigns", "Faceless pages"],
        samples: [reel("v1797510629/expanse_final"), reel("v1797509882/apple_style_final"), { image: posterOf(`${D}/v1773417523/capsule_1_yjcohq.mp4`, 360), tall: true }],
    },
    {
        id: "web",
        name: "Website Development",
        short: "Next.js & React",
        lede: "Fast, mobile-first websites built in Next.js and React, set up for Google search and designed to turn visitors into calls, WhatsApp chats and enquiries.",
        get: ["Custom design, no templates", "Business sites & landing pages", "Full-stack web apps", "SEO and speed optimisation", "Hosting, domain and launch"],
        for: ["Manufacturers", "Clinics & hospitals", "Restaurants", "Startups"],
        samples: [{ image: "/images/sites/thundernex.jpg" }, { image: "/images/sites/endospine.jpg" }],
    },
    {
        id: "social",
        name: "Social Media Marketing",
        short: "Instagram & ads",
        lede: "Content calendars, Instagram and Facebook page management and paid ads aimed at customers in Gorakhpur and beyond, so people discover, trust and buy from you.",
        get: ["Monthly content calendar", "Instagram & Facebook management", "Paid ads (Meta)", "Brand shoots and creatives", "Monthly growth report"],
        for: ["Local businesses", "Shops & showrooms", "Clinics", "Restaurants"],
        samples: [],
    },
]

const steps = [
    { name: "Brief", line: "We talk first: the goal, who it's for, references you like and what you already have." },
    { name: "First draft", line: "A fast first version, a rough cut or a page layout, so we fix the story before the details." },
    { name: "Polish", line: "Captions, sound, colour, animation and copy, with your feedback built in." },
    { name: "Launch", line: "Final files for every platform, or a live website on your domain. Then we keep improving it." },
]

const pad = (n) => String(n).padStart(2, "0")

const ServiceClient = () => {
    const root = useRef(null)
    const [active, setActive] = useState(services[0].id)

    useGSAP(
        () => {
            services.forEach((s) =>
                ScrollTrigger.create({
                    trigger: `#sv-${s.id}`,
                    start: "top 50%",
                    end: "bottom 50%",
                    onToggle: (self) => self.isActive && setActive(s.id),
                }),
            )

            const mm = gsap.matchMedia()
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.timeline({ delay: 0.15 })
                    .from(".pf-hero-line > span", { yPercent: 110, duration: 1, stagger: 0.12, ease: "power4.out" })
                    .from(".pf-hero [data-up]", { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, "-=0.6")

                gsap.utils.toArray(".sv-block", root.current).forEach((b) => {
                    gsap.from(b.querySelectorAll("[data-up]"), {
                        y: 40,
                        opacity: 0,
                        duration: 0.8,
                        stagger: 0.07,
                        ease: "power3.out",
                        scrollTrigger: { trigger: b, start: "top 80%", once: true },
                    })
                })

                // the process line fills as you scroll through it
                gsap.fromTo(
                    ".sv-steps-fill",
                    { scaleX: 0 },
                    { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".sv-steps", start: "top 75%", end: "bottom 60%", scrub: true } },
                )
                gsap.from(".sv-step", {
                    y: 30,
                    opacity: 0,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: "power3.out",
                    scrollTrigger: { trigger: ".sv-steps", start: "top 80%", once: true },
                })
            })
        },
        { scope: root },
    )

    const jump = (id) => {
        const el = document.getElementById(`sv-${id}`)
        if (!el) return
        const lenis = getLenis()
        if (lenis) lenis.scrollTo(el, { offset: -110 })
        else el.scrollIntoView({ behavior: "smooth" })
    }

    return (
        <div ref={root} className="pf">
            <Navbar />

            <main>
                <header className="pf-hero">
                    <span className="video-slider-label" data-up>
                        Services
                    </span>
                    <h1 className="pf-hero-title">
                        <span className="pf-hero-line">
                            <span>Everything your</span>
                        </span>
                        <span className="pf-hero-line">
                            <span>
                                brand needs <em>online.</em>
                            </span>
                        </span>
                    </h1>
                    <div className="pf-hero-foot">
                        <p data-up>
                            Video editing, motion graphics, websites and social media marketing from one team in Gorakhpur, so your
                            content, pages and site all work toward the same goal: more customers.
                        </p>
                        <dl className="pf-stats" data-up>
                            <div>
                                <dt>Services</dt>
                                <dd>{pad(services.length)}</dd>
                            </div>
                            <div>
                                <dt>Team</dt>
                                <dd>One</dd>
                            </div>
                            <div>
                                <dt>Based in</dt>
                                <dd>Gorakhpur</dd>
                            </div>
                        </dl>
                    </div>
                </header>

                <div className="sv-layout">
                    <nav className="sv-index" aria-label="Services">
                        <p className="sv-index-label">Index</p>
                        <ol>
                            {services.map((s, i) => (
                                <li key={s.id}>
                                    <button type="button" className={active === s.id ? "is-active" : ""} onClick={() => jump(s.id)}>
                                        <span className="sv-index-no">{pad(i + 1)}</span>
                                        <span className="sv-index-name">{s.name}</span>
                                    </button>
                                </li>
                            ))}
                        </ol>
                        <Link href="/contact" className="sv-index-cta">
                            Get a quote <ArrowUpRight size={16} />
                        </Link>
                    </nav>

                    <div className="sv-blocks">
                        {services.map((s, i) => (
                            <section key={s.id} id={`sv-${s.id}`} className="sv-block" aria-labelledby={`sv-${s.id}-title`}>
                                <div className="sv-kicker" data-up>
                                    <span>{pad(i + 1)}</span>
                                    <span>{s.short}</span>
                                </div>
                                <h2 id={`sv-${s.id}-title`} className="sv-name" data-up>
                                    {s.name}
                                </h2>
                                <p className="sv-lede" data-up>
                                    {s.lede}
                                </p>

                                {s.samples.length ? (
                                    <Link href="/portfolio" className={`sv-samples n-${s.samples.length}`} data-up aria-label={`See ${s.name} work in the portfolio`}>
                                        {s.samples.map((x, k) => (
                                            <span key={k} className={`sv-sample${x.tall ? " is-tall" : ""}`}>
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img src={x.image} alt="" loading="lazy" />
                                            </span>
                                        ))}
                                        <span className="sv-samples-tag">
                                            See the work <ArrowUpRight size={14} />
                                        </span>
                                    </Link>
                                ) : null}

                                <div className="sv-cols" data-up>
                                    <div>
                                        <h3 className="sv-col-title">What you get</h3>
                                        <ul className="sv-get">
                                            {s.get.map((g) => (
                                                <li key={g}>
                                                    <Check size={15} /> {g}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="sv-col-title">Good for</h3>
                                        <div className="sv-for">
                                            {s.for.map((f) => (
                                                <span key={f}>{f}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="sv-actions" data-up>
                                    <Link href="/contact" className="ws-cta">
                                        Get a quote <ArrowUpRight size={17} />
                                    </Link>
                                    <Link href="/portfolio" className="pf-end-link">
                                        See our portfolio
                                    </Link>
                                </div>
                            </section>
                        ))}
                    </div>
                </div>

                <section className="sv-process" aria-labelledby="sv-process-title">
                    <div className="pf-sec-head">
                        <span className="pf-sec-no">HOW</span>
                        <h2 id="sv-process-title" className="pf-sec-title">
                            How we work
                        </h2>
                        <p className="pf-sec-line">The same four steps for a reel or a website, so you always know what happens next.</p>
                        <span className="pf-sec-count">04 steps</span>
                    </div>
                    <ol className="sv-steps">
                        <span className="sv-steps-line" aria-hidden>
                            <span className="sv-steps-fill" />
                        </span>
                        {steps.map((st, i) => (
                            <li key={st.name} className="sv-step">
                                <span className="sv-step-dot">{pad(i + 1)}</span>
                                <h3>{st.name}</h3>
                                <p>{st.line}</p>
                            </li>
                        ))}
                    </ol>
                </section>

                <section className="pf-end" aria-label="Start a project">
                    <p className="pf-end-kicker">Not sure where to start?</p>
                    <h2 className="pf-end-title">
                        Tell us the goal. <em>We&apos;ll plan the rest.</em>
                    </h2>
                    <div className="pf-end-cta">
                        <Link href="/contact" className="why-btn">
                            Get a free quote <ArrowUpRight size={18} />
                        </Link>
                        <a href="tel:+919935646806" className="pf-end-link">
                            Call +91 99356 46806
                        </a>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}

export default ServiceClient
