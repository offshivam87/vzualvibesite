"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { ArrowUpRight } from "lucide-react"
import Footer from "@/components/Footer"
import Navbar from "@/components/Navbar"
import { getLenis } from "@/components/SmoothScroll"
import { Reels, LongForm, longForm } from "../HomeSections/VideoWork"
import WebsiteShowcase from "./WebsiteShowcase"
import { websites } from "./data"

gsap.registerPlugin(ScrollTrigger, useGSAP)

const C = "https://res.cloudinary.com/e6z7hcao/video/upload"
const D = "https://res.cloudinary.com/dlsxtmkaq/video/upload"

/**
 * The video work, by category. To add a reel: put { id, title, tag, src } in the right list.
 * Landscape (16:9) videos come from `longForm` in app/HomeSections/VideoWork.jsx (mp4 or YouTube id).
 */
const categories = [
    {
        id: "motion",
        name: "Motion Graphics",
        line: "Explainers, results reels and UI concepts, animated frame by frame.",
        videos: [
            { id: "m1", title: "The $14.1M Reel", tag: "Results reel · Expanse Digital", src: `${C}/v1797510629/expanse_final.mp4` },
            { id: "m2", title: "Find My, Reimagined", tag: "UI motion · Concept", src: `${C}/v1797509882/apple_style_final.mp4` },
            { id: "m3", title: "Where To Next?", tag: "UI motion · Concept, with SFX", src: `${C}/v1797509887/airbnb_with_sfx.mp4` },
            { id: "m4", title: "Faceless Motion Graphics", tag: "Faceless · Motion graphics", src: `${D}/v1773417523/capsule_1_yjcohq.mp4` },
            { id: "m5", title: "Faceless Explainer", tag: "Faceless · Explainer", src: `${D}/f_auto,q_auto/global_cell_wp51pg.mp4` },
        ],
    },
    {
        id: "talking",
        name: "Talking Head",
        line: "Founders, creators and coaches: hooks, captions, B-roll and sound that keep people watching.",
        videos: [
            { id: "t1", title: "Building Boss Glasses", tag: "Founder story", src: `${C}/v1797511196/Dhairya_gala.mp4` },
            { id: "t2", title: "What His Mom Would Say", tag: "Typography edit", src: `${C}/v1797511676/Adobe_Express_-_Karman_video.mp4` },
            { id: "t3", title: "Every Opportunity", tag: "Creator advice", src: `${C}/v1797509829/BECREATIVE_SAMPLE.mp4` },
            { id: "t4", title: "Your Circadian Rhythm", tag: "Kinetic typography · Ram Fitness", src: `${C}/v1797510491/Ramfitness.mp4` },
            { id: "t5", title: "Story Telling Edit", tag: "Storytelling", src: `${D}/v1773417524/vid3_vuecno.mp4` },
            { id: "t6", title: "Talking Head", tag: "Captions & B-roll", src: `${D}/v1773417523/vid2_giq2o3.mp4` },
            { id: "t7", title: "Talking Head", tag: "Creator edit", src: `${D}/v1773417526/lasya3_z70wvs.mp4` },
            { id: "t8", title: "Talking Head", tag: "Website promo", src: `${D}/v1773417527/website_final_iv1rup.mp4` },
            { id: "t9", title: "Podcast Edit", tag: "Podcast clip", src: `${D}/v1773418563/sample_1.2_g2yddt.webm` },
            { id: "t10", title: "Talking Head", tag: "Short-form edit", src: `${D}/v1773472531/WhatsApp_Video_2026-03-14_at_12.44.34_PM_fmmmby.mp4` },
        ],
    },
    {
        id: "landscape",
        name: "Landscape",
        line: "16:9 edits for YouTube, websites and ads.",
        long: true,
        videos: longForm,
    },
    {
        id: "transitions",
        name: "Transitions",
        line: "Fast, rhythmic cuts for restaurants, jewellery and events.",
        videos: [
            { id: "x1", title: "Restaurant Transitions", tag: "Food · Restaurant", src: `${D}/v1773471675/SnapInsta.to_AQOUJhEMuCrVQI2FGE4tNVhUEHjpAgXeJNjC2mmo-06nzh_eDoFHJDfzE8mChpdAQF64b3GVWYAJkac4Ybo16c75BAwZgzW3WZSiVq8_epr1c3_whqdlq.mp4` },
            { id: "x2", title: "Party Edit", tag: "Events", src: `${D}/v1773471825/eventra_qxvvgb_rjmxms.mp4` },
            { id: "x3", title: "Temple Jewellery", tag: "Jewellery", src: `${D}/v1773474318/The_temple_jewellery_shimmers_with_artistry_capturing_the_essence_of_festivity_in_every_intrica_ucmgb2.mp4` },
            { id: "x4", title: "Restaurant Transitions", tag: "Food · Restaurant", src: `${D}/v1773473595/4_fm9acf.mp4` },
            { id: "x5", title: "Jewellery Edit", tag: "Jewellery", src: `${D}/v1773743614/Video_3_krdexa.mp4` },
            { id: "x6", title: "Jewellery Edit", tag: "Jewellery", src: `${D}/v1773743789/Video_4_n3ir5p.mp4` },
        ],
    },
]

const videoCount = categories.reduce((n, c) => n + c.videos.length, 0)

const pad = (n) => String(n).padStart(2, "0")

function VideoCategories() {
    const root = useRef(null)
    const [active, setActive] = useState(categories[0].id)
    const chips = useRef(null)

    // keep the active chip visible in the (scrollable, on phones) chip bar
    useEffect(() => {
        const bar = chips.current
        const btn = bar?.querySelector(".is-active")
        if (bar && btn) bar.scrollTo({ left: btn.offsetLeft - (bar.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" })
    }, [active])

    useGSAP(
        () => {
            categories.forEach((c) => {
                ScrollTrigger.create({
                    trigger: `#pf-${c.id}`,
                    start: "top 55%",
                    end: "bottom 55%",
                    onToggle: (self) => self.isActive && setActive(c.id),
                })
            })
            const mm = gsap.matchMedia()
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.utils.toArray(".pf-sec-head", root.current).forEach((head) => {
                    gsap.from(head.children, {
                        y: 30,
                        autoAlpha: 0,
                        duration: 0.8,
                        stagger: 0.08,
                        ease: "power3.out",
                        scrollTrigger: { trigger: head, start: "top 85%" },
                    })
                })
            })
        },
        { scope: root },
    )

    const jump = (id) => {
        const el = document.getElementById(`pf-${id}`)
        if (!el) return
        const lenis = getLenis()
        if (lenis) lenis.scrollTo(el, { offset: -150 })
        else el.scrollIntoView({ behavior: "smooth" })
    }

    return (
        <div ref={root}>
            <nav ref={chips} className="pf-chips" aria-label="Video categories">
                {categories.map((c) => (
                    <button key={c.id} type="button" className={active === c.id ? "is-active" : ""} onClick={() => jump(c.id)}>
                        {c.name} <small>{pad(c.videos.length)}</small>
                    </button>
                ))}
            </nav>

            {categories.map((c, i) => (
                <section key={c.id} id={`pf-${c.id}`} className="pf-sec" aria-labelledby={`pf-${c.id}-title`}>
                    <div className="pf-sec-head">
                        <span className="pf-sec-no">{pad(i + 1)}</span>
                        <h2 id={`pf-${c.id}-title`} className="pf-sec-title">
                            {c.name}
                        </h2>
                        <p className="pf-sec-line">{c.line}</p>
                        <span className="pf-sec-count">
                            {pad(c.videos.length)} {c.long ? "videos · 16:9" : "reels · 9:16"}
                        </span>
                    </div>
                    {c.long ? <LongForm videos={c.videos} /> : <Reels videos={c.videos} />}
                </section>
            ))}
        </div>
    )
}

const PortfolioClient = () => {
    const root = useRef(null)
    const [tab, setTab] = useState("video")

    useGSAP(
        () => {
            const mm = gsap.matchMedia()
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.timeline({ delay: 0.15 })
                    .from(".pf-hero-line > span", { yPercent: 110, duration: 1, stagger: 0.12, ease: "power4.out" })
                    .from(".pf-hero [data-up]", { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08, ease: "power3.out" }, "-=0.6")
            })
        },
        { scope: root },
    )

    // switching tabs: rise the new panel in and re-measure the page
    useGSAP(
        () => {
            ScrollTrigger.refresh()
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
            gsap.fromTo(".pf-panel", { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out" })
        },
        { scope: root, dependencies: [tab], revertOnUpdate: false },
    )

    return (
        <div ref={root} className="pf">
            <Navbar />

            <main>
                <header className="pf-hero">
                    <span className="video-slider-label" data-up>
                        Portfolio
                    </span>
                    <h1 className="pf-hero-title">
                        <span className="pf-hero-line">
                            <span>Work that</span>
                        </span>
                        <span className="pf-hero-line">
                            <span>
                                gets <em>watched.</em>
                            </span>
                        </span>
                    </h1>
                    <div className="pf-hero-foot">
                        <p data-up>
                            Video editing and websites by VzualVibe, Gorakhpur: reels, talking heads, motion graphics, YouTube edits
                            and fast, modern sites for local businesses.
                        </p>
                        <dl className="pf-stats" data-up>
                            <div>
                                <dt>Videos</dt>
                                <dd>{videoCount}</dd>
                            </div>
                            <div>
                                <dt>Websites</dt>
                                <dd>{pad(websites.length)}</dd>
                            </div>
                            <div>
                                <dt>Formats</dt>
                                <dd>9:16 · 16:9</dd>
                            </div>
                        </dl>
                    </div>

                    <div className="vw-tabs pf-tabs" role="tablist" aria-label="Portfolio" data-up>
                        <span className="vw-tab-pill" style={{ transform: tab === "web" ? "translateX(100%)" : "none" }} aria-hidden />
                        <button type="button" role="tab" aria-selected={tab === "video"} onClick={() => setTab("video")}>
                            Video Editing <small>{videoCount}</small>
                        </button>
                        <button type="button" role="tab" aria-selected={tab === "web"} onClick={() => setTab("web")}>
                            Websites <small>{pad(websites.length)}</small>
                        </button>
                    </div>
                </header>

                <div className="pf-panel" role="tabpanel">
                    {tab === "video" ? <VideoCategories /> : <WebsiteShowcase />}
                </div>

                <section className="pf-end" aria-label="Start a project">
                    <p className="pf-end-kicker">Your brand could be next</p>
                    <h2 className="pf-end-title">
                        Have a project in mind? <em>Let&apos;s make it.</em>
                    </h2>
                    <div className="pf-end-cta">
                        <Link href="/contact" className="why-btn">
                            Start a project <ArrowUpRight size={18} />
                        </Link>
                        <Link href="/services" className="pf-end-link">
                            See our services
                        </Link>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    )
}

export default PortfolioClient
