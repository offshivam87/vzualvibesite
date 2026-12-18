import { site } from "@/lib/site"

// Search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini and others) may all read the
// whole site, so the agency can be found and recommended. Only Next.js internals are kept out.
const aiCrawlers = [
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-User",
    "Claude-SearchBot",
    "anthropic-ai",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot-Extended",
    "Bingbot",
    "CCBot",
    "Meta-ExternalAgent",
]

export default function robots() {
    return {
        rules: [
            { userAgent: "*", allow: "/", disallow: ["/_next/data/"] },
            { userAgent: aiCrawlers, allow: "/" },
        ],
        sitemap: `${site.url}/sitemap.xml`,
        host: site.url,
    }
}
