import { pages, absoluteUrl } from "@/lib/site"
import { websites } from "./portfolio/data"

const priority = { "/": 1, "/services": 0.9, "/portfolio": 0.9, "/pricing": 0.8, "/contact": 0.8, "/about": 0.7 }

// Built once per deploy, so lastModified is the deploy date.
export default function sitemap() {
    const now = new Date()
    return pages.map((p) => ({
        url: absoluteUrl(p.path),
        lastModified: now,
        changeFrequency: p.path === "/portfolio" ? "weekly" : "monthly",
        priority: priority[p.path] ?? 0.5,
        images: [
            absoluteUrl(p.path === "/" ? "/opengraph-image" : `${p.path}/opengraph-image`),
            ...(p.path === "/portfolio" ? websites.map((w) => absoluteUrl(w.image)) : []),
        ],
    }))
}
