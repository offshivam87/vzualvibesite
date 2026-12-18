"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { getLenis } from "./SmoothScroll"

/**
 * Infinite marquee driven by the GSAP ticker.
 * Base speed in px/s; scrolling speeds it up and flips its direction
 * with the scroll direction (velocity comes from Lenis).
 */
export default function Marquee({ children, speed = 60, reverse = false, copies = 4, className = "", trackClassName = "" }) {
    const trackRef = useRef(null)
    const copyRef = useRef(null)

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        const track = trackRef.current
        let width = copyRef.current.offsetWidth
        const ro = new ResizeObserver(() => { width = copyRef.current?.offsetWidth || width })
        ro.observe(copyRef.current)

        const base = reverse ? 1 : -1
        let x = reverse ? -width : 0
        let dir = 1
        let boost = 0
        const setX = gsap.quickSetter(track, "x", "px")

        const tick = (_t, deltaMs) => {
            const lenis = getLenis()
            const v = lenis ? lenis.velocity : 0
            if (v > 0.5) dir = 1
            else if (v < -0.5) dir = -1
            // ease the boost toward the current scroll speed
            boost += (Math.min(Math.abs(v) * 0.6, 8) - boost) * 0.1

            x += base * dir * speed * (1 + boost) * (deltaMs / 1000)
            if (width > 0) x = gsap.utils.wrap(-width, 0, x)
            setX(x)
        }
        gsap.ticker.add(tick)

        return () => {
            gsap.ticker.remove(tick)
            ro.disconnect()
        }
    }, [speed, reverse])

    return (
        <div className={`overflow-hidden ${className}`}>
            <div ref={trackRef} className={`flex w-max will-change-transform ${trackClassName}`}>
                {Array.from({ length: copies }, (_, i) => (
                    <div key={i} ref={i === 0 ? copyRef : null} className="flex shrink-0" aria-hidden={i > 0}>
                        {children}
                    </div>
                ))}
            </div>
        </div>
    )
}
