"use client"

import Navbar from "@/components/Navbar"
import Form from "@/components/Form"
import Footer from "@/components/Footer"
import HeroMarquee from "./HeroMarquee"
import HomeHero from "./HomeHero"
import VideoWork from "./VideoWork"
import HomeWebsites from "./HomeWebsites"
import WhatWeDo from "./WhatWeDo"
import LocalIntro from "./LocalIntro"
import NumberCounting from "./NumberCounting"
import { AccordionDemo } from "./Accordion"

/* Home "Our Video Work" reels (9:16). Long-form / YouTube videos live in VideoWork.jsx. */
const videos = [
    { id: 1, title: "Building Boss Glasses", tag: "Talking head · Founder story", src: "https://res.cloudinary.com/e6z7hcao/video/upload/v1797511196/Dhairya_gala.mp4" },
    { id: 2, title: "What His Mom Would Say", tag: "Talking head · Typography", src: "https://res.cloudinary.com/e6z7hcao/video/upload/v1797511676/Adobe_Express_-_Karman_video.mp4" },
    { id: 3, title: "The $14.1M Reel", tag: "Motion graphics · Results reel", src: "https://res.cloudinary.com/e6z7hcao/video/upload/v1797510629/expanse_final.mp4" },
    { id: 4, title: "Every Opportunity", tag: "Talking head · Creator advice", src: "https://res.cloudinary.com/e6z7hcao/video/upload/v1797509829/BECREATIVE_SAMPLE.mp4" },
    { id: 5, title: "Your Circadian Rhythm", tag: "Kinetic typography", src: "https://res.cloudinary.com/e6z7hcao/video/upload/v1797510491/Ramfitness.mp4" },
    { id: 6, title: "Where To Next?", tag: "UI motion · Concept", src: "https://res.cloudinary.com/e6z7hcao/video/upload/v1797509887/airbnb_with_sfx.mp4" },
    { id: 7, title: "Find My, Reimagined", tag: "UI motion · Concept", src: "https://res.cloudinary.com/e6z7hcao/video/upload/v1797509882/apple_style_final.mp4" },
    // from the portfolio page's Motion Graphics section
    { id: 8, title: "Faceless Motion Graphics", tag: "Motion graphics", src: "https://res.cloudinary.com/dlsxtmkaq/video/upload/v1773417523/capsule_1_yjcohq.mp4" },
    { id: 9, title: "Faceless Explainer", tag: "Motion graphics", src: "https://res.cloudinary.com/dlsxtmkaq/video/upload/f_auto,q_auto/global_cell_wp51pg.mp4" },
    { id: 10, title: "Story Telling Edit", tag: "Storytelling", src: "https://res.cloudinary.com/dlsxtmkaq/video/upload/v1773417524/vid3_vuecno.mp4" },
]

export default function Home() {
    return (
        <>
            <Navbar />

            <main>
                {/* ── Hero (old FloatingLines hero: HomeClient.pre-hero.jsx.bak) ── */}
                <HomeHero />

                {/* ── Services + clients marquee ── */}
                <HeroMarquee />

                {/* ── Video work: reels + long-form (old carousel: VideoSlider.jsx) ── */}
                <div id="work">
                    <VideoWork videos={videos} />
                </div>

                {/* ── Website work ── */}
                <HomeWebsites />

                {/* ── Services ── */}
                <WhatWeDo />

                {/* ── Local intro (Gorakhpur) ── */}
                <LocalIntro />

                <NumberCounting />

                <Form />

                <AccordionDemo />
            </main>

            <Footer />
        </>
    )
}
