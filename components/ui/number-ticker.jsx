"use client"

import { useEffect, useRef } from "react"
import { gsap } from "gsap"

import { cn } from "@/lib/utils"

/**
 * Counts up to `value` when it scrolls into view. The final number is in the HTML from the start,
 * so search engines and visitors without JavaScript see the real figure.
 */
export function NumberTicker({ value, startValue = 0, direction = "up", delay = 0, className, decimalPlaces = 0, ...props }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const format = (n) =>
      Intl.NumberFormat("en-US", { minimumFractionDigits: decimalPlaces, maximumFractionDigits: decimalPlaces }).format(n)
    const [from, to] = direction === "down" ? [value, startValue] : [startValue, value]
    const obj = { n: from }
    let tween
    el.textContent = format(from)

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        tween = gsap.to(obj, {
          n: to,
          duration: 2,
          delay,
          ease: "power3.out",
          onUpdate: () => (el.textContent = format(Number(obj.n.toFixed(decimalPlaces)))),
        })
      },
      { threshold: 0.4 },
    )
    io.observe(el)

    return () => {
      io.disconnect()
      tween?.kill()
      el.textContent = format(direction === "down" ? startValue : value)
    }
  }, [value, startValue, direction, delay, decimalPlaces])

  return (
    <span ref={ref} className={cn("inline-block tracking-wider text-black tabular-nums", className)} {...props}>
      {Intl.NumberFormat("en-US", { minimumFractionDigits: decimalPlaces, maximumFractionDigits: decimalPlaces }).format(
        direction === "down" ? startValue : value,
      )}
    </span>
  )
}
