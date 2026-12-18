"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import Lenis from "lenis"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

let lenisInstance = null
export const getLenis = () => lenisInstance

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger
 * animations stay perfectly in sync with the smoothed scroll position.
 */
export default function SmoothScroll({ children }) {
    const pathname = usePathname()

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            anchors: { offset: -80 },
        })
        lenisInstance = lenis

        lenis.on("scroll", ScrollTrigger.update)
        const tick = (time) => lenis.raf(time * 1000)
        gsap.ticker.add(tick)
        gsap.ticker.lagSmoothing(0)

        return () => {
            gsap.ticker.remove(tick)
            lenis.destroy()
            lenisInstance = null
        }
    }, [])

    // Start every new page at the top.
    useEffect(() => {
        lenisInstance?.scrollTo(0, { immediate: true })
        ScrollTrigger.refresh()
    }, [pathname])

    return children
}
