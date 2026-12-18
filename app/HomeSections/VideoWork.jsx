"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { createPortal } from "react-dom"
import { ArrowLeft, ArrowRight, Play, X, Volume2, VolumeX } from "lucide-react"
import { getLenis } from "@/components/SmoothScroll"

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** The e6z7hcao originals are up to ~26 MB; play Cloudinary's lighter web copy (same one the portfolio uses). */
export const lightOf = (src) => (src.includes("/e6z7hcao/video/upload/v") ? src.replace("/video/upload/", "/video/upload/q_auto,w_720/") : src)

/** A frame from a Cloudinary video, used as its poster (so cards are never a black box). */
export const posterOf = (src, w = 480) => src.replace("/video/upload/", `/video/upload/so_35p,w_${w},f_jpg/`).replace(/\.(mp4|webm|mov)$/, ".jpg")

/**
 * Long-form / YouTube-style work. Each item plays either an mp4 (`src`) or a YouTube video (`youtube`: the id
 * from the link, e.g. youtube.com/watch?v=THIS_PART). Add more here and they show up in the playlist.
 */
export const longForm = [
    {
        id: "l1",
        title: "Honda Alpha Extreme Decode",
        tag: "YouTube · Biturbo Media",
        youtube: "sZ34CbyNH0c",
    },
    {
        id: "l2",
        title: "No More Mediocre Marketing",
        tag: "Motion graphics · Services explainer",
        src: "https://res.cloudinary.com/e6z7hcao/video/upload/q_auto,w_1280/v1797509848/Expanse_draft_1.mp4",
    },
    {
        id: "l3",
        title: "$12M in Sales",
        tag: "Motion graphics · Agency promo",
        src: "https://res.cloudinary.com/e6z7hcao/video/upload/q_auto,w_1280/v1797509876/Website_roundup.mp4",
    },
]

const thumbOf = (v, w) => (v.youtube ? `https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg` : posterOf(v.src, w))

/* ---------------------------------------------------------------- reels */

function ReelCard({ video, index, onOpen }) {
    const ref = useRef(null)
    const play = () => ref.current?.play().catch(() => {})
    const stop = () => {
        const v = ref.current
        if (!v) return
        v.pause()
        v.currentTime = 0
    }
    return (
        <li className="vw-reel" data-reel>
            <button
                type="button"
                className="vw-reel-btn"
                onClick={() => onOpen(index)}
                onPointerEnter={(e) => e.pointerType === "mouse" && play()}
                onPointerLeave={(e) => e.pointerType === "mouse" && stop()}
                aria-label={`Watch ${video.title}`}
            >
                {/* a lazy <img> poster: a <video poster> would download every frame on page load */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={posterOf(video.src)} alt="" loading="lazy" decoding="async" className="vw-reel-video" />
                <video ref={ref} src={lightOf(video.src)} muted loop playsInline preload="none" className="vw-reel-video" />
                <span className="vw-reel-shade" aria-hidden />
                <span className="vw-reel-no" aria-hidden>{String(index + 1).padStart(2, "0")}</span>
                <span className="vw-reel-meta">
                    <span className="vw-reel-text">
                        <span className="vw-reel-title">{video.title}</span>
                        {video.tag ? <span className="vw-reel-tag">{video.tag}</span> : null}
                    </span>
                    <span className="vw-reel-cta"><Play size={13} fill="currentColor" /> Watch</span>
                </span>
            </button>
        </li>
    )
}

/** A swipeable strip of 9:16 reels; a tap opens the reel with sound in a lightbox. */
export function Reels({ videos, hint = "Hover to preview · tap to watch with sound" }) {
    const track = useRef(null)
    const [open, setOpen] = useState(null)
    const close = useCallback(() => setOpen(null), [])
    const stepOpen = useCallback((d) => setOpen((i) => (i + d + videos.length) % videos.length), [videos.length])
    const [edge, setEdge] = useState({ start: true, end: false })

    const update = useCallback(() => {
        const t = track.current
        if (!t) return
        setEdge({ start: t.scrollLeft < 8, end: t.scrollLeft + t.clientWidth > t.scrollWidth - 8 })
    }, [])

    useEffect(() => {
        update()
        window.addEventListener("resize", update)
        return () => window.removeEventListener("resize", update)
    }, [update])

    const step = (dir) => {
        const t = track.current
        const card = t?.querySelector("[data-reel]")
        if (!t || !card) return
        t.scrollBy({ left: dir * (card.offsetWidth + 16) * 2, behavior: "smooth" })
    }

    return (
        <div className="vw-reels">
            <ul ref={track} className="vw-track" onScroll={update}>
                {videos.map((v, i) => (
                    <ReelCard key={v.id} video={v} index={i} onOpen={setOpen} />
                ))}
            </ul>
            <div className="vw-nav">
                <span className="vw-hint">{hint}</span>
                <div className="vw-arrows">
                    <button type="button" onClick={() => step(-1)} disabled={edge.start} aria-label="Previous videos">
                        <ArrowLeft size={18} />
                    </button>
                    <button type="button" onClick={() => step(1)} disabled={edge.end} aria-label="Next videos">
                        <ArrowRight size={18} />
                    </button>
                </div>
            </div>
            {open !== null ? <Lightbox videos={videos} index={open} onClose={close} onStep={stepOpen} /> : null}
        </div>
    )
}

/* ---------------------------------------------------------------- long-form */

export function LongForm({ videos }) {
    const [active, setActive] = useState(0)
    const [playing, setPlaying] = useState(false)
    const v = videos[active]

    const pick = (i) => {
        setActive(i)
        setPlaying(true)
    }

    return (
        <div className="vw-long">
            <div className="vw-player">
                <div className="vw-screen">
                    {playing ? (
                        v.youtube ? (
                            <iframe
                                key={v.id}
                                src={`https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0`}
                                title={v.title}
                                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                                allowFullScreen
                            />
                        ) : (
                            <video key={v.id} src={v.src} poster={thumbOf(v, 1280)} controls autoPlay playsInline />
                        )
                    ) : (
                        <button type="button" className="vw-poster" onClick={() => setPlaying(true)} aria-label={`Play ${v.title}`}>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={thumbOf(v, 1280)} alt="" />
                            <span className="vw-big-play"><Play size={30} fill="currentColor" /></span>
                        </button>
                    )}
                </div>
                <div className="vw-now">
                    <div>
                        <h3>{v.title}</h3>
                        <p>{v.tag}</p>
                    </div>
                    <span className="vw-ratio">16:9 · {v.youtube ? "YouTube" : "Long-form"}</span>
                </div>
            </div>

            <div className="vw-playlist">
                <p className="vw-up">
                    Playlist <span>{videos.length} videos</span>
                </p>
                <ol>
                    {videos.map((item, i) => (
                        <li key={item.id}>
                            <button type="button" className={i === active ? "is-active" : ""} onClick={() => pick(i)}>
                                <span className="vw-thumb">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={thumbOf(item, 320)} alt="" loading="lazy" />
                                    {i === active && playing ? <span className="vw-eq" aria-hidden><i /><i /><i /></span> : null}
                                </span>
                                <span className="vw-item-text">
                                    <span className="vw-item-title">{item.title}</span>
                                    <span className="vw-item-tag">{item.tag}</span>
                                </span>
                            </button>
                        </li>
                    ))}
                </ol>
            </div>
        </div>
    )
}

/* ---------------------------------------------------------------- lightbox */

/**
 * Full-screen player with sound. Rendered straight into <body> through a portal: an ancestor with a
 * GSAP transform would otherwise turn `position: fixed` into "fixed to that section", which pushed the
 * player off-screen on the portfolio page and let later sections paint over it on the home page.
 */
export function Lightbox({ videos, index, onClose, onStep }) {
    const v = videos[index]
    const videoRef = useRef(null)
    const [muted, setMuted] = useState(false)

    useEffect(() => {
        const lenis = getLenis()
        lenis?.stop()
        document.body.style.overflow = "hidden"
        // only one thing makes sound at a time: pause every other video on the page
        document.querySelectorAll("video").forEach((el) => {
            if (!el.closest(".vw-lightbox") && !el.muted) el.pause()
        })
        const key = (e) => {
            if (e.key === "Escape") onClose()
            if (e.key === "ArrowRight") onStep(1)
            if (e.key === "ArrowLeft") onStep(-1)
        }
        window.addEventListener("keydown", key)
        return () => {
            window.removeEventListener("keydown", key)
            document.body.style.overflow = ""
            lenis?.start()
        }
    }, [onClose, onStep])

    // start each video with sound; if the browser refuses, play muted and offer a "tap for sound" button
    useEffect(() => {
        const el = videoRef.current
        if (!el) return
        el.muted = false
        el.volume = 1
        el.play()
            .then(() => setMuted(false))
            .catch(() => {
                el.muted = true
                setMuted(true)
                el.play().catch(() => {})
            })
    }, [index])

    const toggleSound = () => {
        const el = videoRef.current
        if (!el) return
        el.muted = !el.muted
        if (!el.muted) el.volume = 1
        if (el.paused) el.play().catch(() => {})
        setMuted(el.muted)
    }

    return createPortal(
        <div className="vw-lightbox" role="dialog" aria-modal="true" aria-label={v.title} onClick={onClose}>
            <div className="vw-lb-inner" onClick={(e) => e.stopPropagation()}>
                <video
                    ref={videoRef}
                    key={v.id}
                    src={lightOf(v.src)}
                    poster={posterOf(v.src, 720)}
                    controls
                    playsInline
                    preload="auto"
                    onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
                    className="vw-lb-video"
                />
                {muted ? (
                    <button type="button" className="vw-lb-unmute" onClick={toggleSound}>
                        <VolumeX size={18} /> Tap for sound
                    </button>
                ) : null}
                <div className="vw-lb-bar">
                    <button type="button" className="vw-lb-sound" onClick={toggleSound} aria-label={muted ? "Turn sound on" : "Mute"}>
                        {muted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                        <span>{v.title}</span>
                    </button>
                    <span>
                        {index + 1} / {videos.length}
                    </span>
                </div>
            </div>
            <button type="button" className="vw-lb-close" onClick={onClose} aria-label="Close video">
                <X size={22} />
            </button>
            {videos.length > 1 ? (
                <>
                    <button type="button" className="vw-lb-step vw-lb-prev" onClick={(e) => (e.stopPropagation(), onStep(-1))} aria-label="Previous video">
                        <ArrowLeft size={20} />
                    </button>
                    <button type="button" className="vw-lb-step vw-lb-next" onClick={(e) => (e.stopPropagation(), onStep(1))} aria-label="Next video">
                        <ArrowRight size={20} />
                    </button>
                </>
            ) : null}
        </div>,
        document.body,
    )
}

/* ---------------------------------------------------------------- section */

export default function VideoWork({ videos }) {
    const root = useRef(null)
    const [tab, setTab] = useState("reels")

    useGSAP(
        () => {
            const mm = gsap.matchMedia()
            mm.add("(prefers-reduced-motion: no-preference)", () => {
                gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 75%" } })
                    .from(".vw-head > *", { y: 30, autoAlpha: 0, duration: 0.7, stagger: 0.1, ease: "power3.out" })
                    .from(".vw-reel", { y: 80, rotation: (i) => (i % 2 ? 4 : -4), autoAlpha: 0, duration: 0.9, stagger: 0.08, ease: "power3.out" }, "-=0.4")
            })
        },
        { scope: root },
    )

    // switching tabs: the new panel rises in
    useGSAP(
        () => {
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
            gsap.fromTo(".vw-panel", { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "power3.out" })
            ScrollTrigger.refresh()
        },
        { scope: root, dependencies: [tab], revertOnUpdate: false },
    )

    return (
        <section ref={root} className="vw" aria-labelledby="vw-title">
            <div className="vw-head">
                <div>
                    <span className="video-slider-label">Video Editing</span>
                    <h2 id="vw-title" className="vw-title">
                        Our Video <span className="video-slider-heading--accent">Work</span>
                    </h2>
                </div>
                <div className="vw-tabs" role="tablist" aria-label="Video format">
                    <span className="vw-tab-pill" style={{ transform: tab === "long" ? "translateX(100%)" : "none" }} aria-hidden />
                    <button type="button" role="tab" aria-selected={tab === "reels"} onClick={() => setTab("reels")}>
                        Reels <small>9:16 · {videos.length}</small>
                    </button>
                    <button type="button" role="tab" aria-selected={tab === "long"} onClick={() => setTab("long")}>
                        Long-form <small>16:9 · {longForm.length}</small>
                    </button>
                </div>
            </div>

            <div className="vw-panel" role="tabpanel">
                {tab === "reels" ? <Reels videos={videos} /> : <LongForm videos={longForm} />}
            </div>

        </section>
    )
}
