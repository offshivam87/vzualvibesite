import { renderOg, ogSize, ogContentType } from "@/lib/og"

export const alt = "VzualVibe – social media marketing, video editing & website development agency in Gorakhpur"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
    return renderOg({
        kicker: "Creative agency · Gorakhpur",
        title: "Don't just exist online.",
        highlight: "Dominate.",
        pills: ["Social media marketing", "Video editing", "Websites"],
    })
}
