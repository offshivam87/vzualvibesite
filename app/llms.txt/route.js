import { site, pages, services, absoluteUrl } from "@/lib/site"
import { websites } from "../portfolio/data"
import { plans } from "../pricing/plans"
import { faqs } from "../HomeSections/faqs"

// /llms.txt: a plain-text summary of the agency for AI assistants and answer engines
// (see llmstxt.org). Built at deploy time from the same data the pages use.
export const dynamic = "force-static"

export function GET() {
    const a = site.address
    const text = `# ${site.name}

> ${site.name} is a creative digital agency in ${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion}, India, founded in ${site.foundingDate}. It offers social media marketing, reel and video editing, motion graphics and website development to businesses in Gorakhpur and across India, from one team.

- Website: ${site.url}
- Phone / WhatsApp: ${site.phones.join(", ")}
- Email: ${site.email}
- Address: ${a.streetAddress}, ${a.addressLocality}, ${a.addressRegion} ${a.postalCode}, India
- Hours: Monday to Saturday, 9:00 to 20:00 IST
- Languages: English, Hindi
- Track record: 500+ videos edited, 50+ projects delivered, 40+ happy clients
- Social: ${site.social.join(", ")}

## Services

${services.map((s) => `- [${s.name}](${absoluteUrl(`/services#sv-${s.id}`)}): ${s.description}`).join("\n")}

## Packages

${plans.map((p) => `- ${p.name}`).join("\n")}

Monthly packages; ask for a quote by phone or WhatsApp.

## Websites we built

${websites.map((w) => `- [${w.name}](${w.link}): ${w.kind}. ${w.desc}`).join("\n")}

## Pages

${pages.map((p) => `- [${p.name}](${absoluteUrl(p.path)}): ${p.description}`).join("\n")}

## FAQ

${faqs.map((f) => `### ${f.question}\n${f.answer}`).join("\n\n")}
`
    return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
