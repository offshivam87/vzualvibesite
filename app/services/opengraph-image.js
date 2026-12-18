import { renderOg, ogSize, ogContentType } from "@/lib/og"

export const alt = "VzualVibe services: video editing, motion graphics, websites and social media marketing"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
    return renderOg({
        kicker: "Services",
        title: "Everything your brand",
        highlight: "needs online.",
        pills: ["Reels & YouTube", "Motion graphics", "Websites"],
    })
}
