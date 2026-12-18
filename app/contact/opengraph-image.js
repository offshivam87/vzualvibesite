import { renderOg, ogSize, ogContentType } from "@/lib/og"

export const alt = "Contact VzualVibe in Gorakhpur: +91 99356 46806"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
    return renderOg({
        kicker: "Contact",
        title: "Let's build",
        highlight: "something great.",
        pills: ["+91 99356 46806", "WhatsApp", "Free quote"],
    })
}
