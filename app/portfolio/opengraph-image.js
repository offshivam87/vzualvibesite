import { renderOg, ogSize, ogContentType } from "@/lib/og"

export const alt = "VzualVibe portfolio: reels, motion graphics and live client websites"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
    return renderOg({
        kicker: "Portfolio",
        title: "Work that",
        highlight: "gets watched.",
        pills: ["Reels", "Motion graphics", "Websites"],
    })
}
