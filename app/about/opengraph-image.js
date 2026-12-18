import { renderOg, ogSize, ogContentType } from "@/lib/og"

export const alt = "About VzualVibe, a creative agency in Gorakhpur"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
    return renderOg({
        kicker: "About us",
        title: "Where code meets",
        highlight: "creativity.",
        pills: ["Since 2024", "500+ videos", "40+ clients"],
    })
}
