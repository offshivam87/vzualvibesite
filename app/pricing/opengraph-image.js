import { renderOg, ogSize, ogContentType } from "@/lib/og"

export const alt = "VzualVibe monthly packages for video editing and digital marketing"
export const size = ogSize
export const contentType = ogContentType

export default function Image() {
    return renderOg({
        kicker: "Packages",
        title: "Plans that grow",
        highlight: "your brand.",
        pills: ["Growth", "PR & Branding", "Business Growth"],
    })
}
