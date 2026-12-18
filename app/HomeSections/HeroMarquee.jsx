"use client"

import Marquee from "@/components/Marquee"

// Every brand we've worked with: the home strip and the About page both use this list.
// `name` is shown next to the logo only when the logo has no text of its own (`wordmark`).
export const clients = [
    { logo: "/images/clients/biturbo-media.jpg", name: "Biturbo Media" },
    { logo: "/images/clients/thundernex.png", alt: "Thundernex", wordmark: true },
    { logo: "/images/clients/expanse-digital.png", name: "Expanse Digital" },
    { logo: "/images/clients/rb-earthing.png", name: "RB Earthing" },
    { logo: "/images/clients/expansio.png", alt: "Expansio", wordmark: true },
    { logo: "/images/clients/caleb.jpg", name: "Caleb" },
    { logo: "/images/clients/armor-fit.png", alt: "Armor Fit", wordmark: true },
    { logo: "/images/clients/swrl.jpg", name: "SWRL" },
    { logo: "/images/clients/k2p.png", name: "K2P" },
    { logo: "/images/clients/scalebait.png", name: "ScaleBait" },
    { logo: "/images/clients/gg-medical.png", alt: "GG Medical", wordmark: true },
]

const services = [
    "Social Media Marketing",
    "Reel & Video Editing",
    "Website Development",
    "Instagram Growth",
    "Brand Shoots",
    "SEO",
]

const keywords = [
    "Gorakhpur",
    "Creative Agency",
    "Digital Marketing",
    "Content That Converts",
    "Made in Gorakhpur",
]

const Star = ({ className = "" }) => (
    <svg viewBox="0 0 24 24" className={`w-6 h-6 md:w-9 md:h-9 shrink-0 ${className}`} aria-hidden="true">
        <path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" />
    </svg>
)

const HeroMarquee = () => {
    return (
        <section aria-label="Our services and clients" className="relative bg-black overflow-hidden">
            {/* Crossing service bands */}
            <div className="relative h-[150px] md:h-[230px] flex items-center">
                <div className="absolute inset-x-[-5%] -rotate-[3deg] z-10 bg-linear-to-r from-amber-500 via-amber-400 to-yellow-300 py-3 md:py-5 shadow-[0_10px_50px_rgba(245,158,11,0.35)]">
                    <Marquee speed={70} trackClassName="items-center">
                        {services.map((s) => (
                            <span key={s} className="flex items-center gap-5 md:gap-8 pr-5 md:pr-8 text-black text-2xl md:text-5xl font-bold uppercase tracking-tight whitespace-nowrap">
                                {s}
                                <Star />
                            </span>
                        ))}
                    </Marquee>
                </div>
                <div className="absolute inset-x-[-5%] rotate-[3deg] bg-[#111] border-y border-white/10 py-3 md:py-5">
                    <Marquee speed={50} reverse trackClassName="items-center">
                        {keywords.map((s) => (
                            <span key={s} className="flex items-center gap-5 md:gap-8 pr-5 md:pr-8 text-2xl md:text-5xl font-bold uppercase tracking-tight whitespace-nowrap text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.55)]">
                                {s}
                                <Star className="text-amber-400" />
                            </span>
                        ))}
                    </Marquee>
                </div>
            </div>

            {/* Client logo strip */}
            <div className="pt-10 pb-14 md:pt-16 md:pb-20">
                <p className="flex items-center justify-center text-center gap-2 px-5 md:px-10 mb-6 md:mb-8 font-mono text-[11px] md:text-xs uppercase tracking-[0.25em] text-white/50">
                    <span className="text-amber-500">✦</span> Brands &amp; teams we&apos;ve worked with
                </p>
                <Marquee
                    speed={40}
                    className="[mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
                    trackClassName="items-center"
                >
                    {clients.map((c) => (
                        <div
                            key={c.logo}
                            className="group flex items-center gap-3 mx-8 md:mx-14 h-16 shrink-0 cursor-default"
                        >
                            <img
                                src={c.logo}
                                alt={c.alt ?? `${c.name} logo`}
                                loading="lazy"
                                draggable={false}
                                className={`${c.wordmark ? "h-11 md:h-14 w-auto" : "h-9 w-9 md:h-11 md:w-11 rounded-full object-cover"} grayscale opacity-50 transition duration-300 group-hover:grayscale-0 group-hover:opacity-100`}
                            />
                            {c.name && (
                                <span className="text-xl md:text-[1.7rem] font-semibold tracking-tight whitespace-nowrap text-white/45 transition-colors duration-300 group-hover:text-white">
                                    {c.name}
                                </span>
                            )}
                        </div>
                    ))}
                </Marquee>
            </div>
        </section>
    )
}

export default HeroMarquee
