// Single source of truth for brand, contact and SEO data.
// To move the site to another domain, change `url` here: canonical links, sitemap, robots,
// share images and structured data all read it.
const url = "https://vzualvibe.com"

export const site = {
    name: "VzualVibe",
    alternateName: ["Vzual Vibe", "VzualVibe Media", "Visual Vibe Gorakhpur"],
    url,
    domain: url.replace(/^https?:\/\//, ""),
    logo: `${url}/logo-512.png`,
    email: "vzualvibemedia@gmail.com",
    phones: ["+91-9935646806", "+91-8853106016"],
    phoneDisplay: "+91 99356 46806",
    whatsapp: "https://wa.me/919935646806",
    foundingDate: "2024",
    address: {
        streetAddress: "Vikas Nagar Colony, Bargadwa",
        addressLocality: "Gorakhpur",
        addressRegion: "Uttar Pradesh",
        postalCode: "273007",
        addressCountry: "IN",
    },
    geo: { latitude: 26.7865, longitude: 83.351 },
    social: [
        "https://www.instagram.com/vzualvibe/",
        "https://www.linkedin.com/company/vzualvibe-media",
        "https://x.com/VzualvibeMedia",
    ],
    title: "VzualVibe | Social Media Marketing, Video Editing & Website Development Agency in Gorakhpur",
    description:
        "VzualVibe is a digital agency in Gorakhpur for social media marketing, reel & video editing and website development. We help Gorakhpur businesses grow on Instagram, YouTube and Google. Call +91 99356 46806.",
    keywords: [
        "VzualVibe",
        "best digital marketing agency in Gorakhpur",
        "social media marketing agency in Gorakhpur",
        "video editing agency in Gorakhpur",
        "video editor in Gorakhpur",
        "reel editing Gorakhpur",
        "website development company in Gorakhpur",
        "website designer in Gorakhpur",
        "Instagram marketing Gorakhpur",
        "YouTube video editing Gorakhpur",
        "motion graphics Gorakhpur",
        "Next.js website developer India",
    ],
}

/** The main pages, in menu order. Used by the sitemap, the site-navigation schema and llms.txt. */
export const pages = [
    { path: "/", name: "Home", description: "Social media marketing, video editing and website development agency in Gorakhpur." },
    { path: "/services", name: "Services", description: "Reels and short-form video, YouTube editing, motion graphics, website development and social media marketing." },
    { path: "/portfolio", name: "Portfolio", description: "Reels, motion graphics, long-form videos and live client websites." },
    { path: "/pricing", name: "Pricing", description: "Monthly packages for video editing, branding and business growth." },
    { path: "/about", name: "About", description: "The team behind VzualVibe, a creative agency in Vikas Nagar Colony, Bargadwa, Gorakhpur." },
    { path: "/contact", name: "Contact", description: "Call, WhatsApp or email VzualVibe for a free quote." },
]

/** What we sell. Used by the services page schema, the business schema and llms.txt. */
export const services = [
    { id: "reels", name: "Short-Form Video & Reel Editing", description: "Instagram Reels, YouTube Shorts and ad edits with hooks, animated captions, sound design and colour grading." },
    { id: "youtube", name: "Long-Form & YouTube Video Editing", description: "YouTube videos, podcasts and brand films: story structure, B-roll, graphics and sound mixing." },
    { id: "motion", name: "Motion Graphics", description: "Explainer videos, kinetic typography, logo animation and UI motion." },
    { id: "web", name: "Website Development", description: "Fast, mobile-first business websites and web apps built in Next.js and React, set up for Google search." },
    { id: "social", name: "Social Media Marketing", description: "Content calendars, Instagram and Facebook page management and Meta ads for local businesses." },
]

export const absoluteUrl = (path = "/") => new URL(path, url).toString()
