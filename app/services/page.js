import ServiceClient from "./ServiceClient"
import { site, services, absoluteUrl } from "@/lib/site"
import { pageMetadata, breadcrumb, webPage, JsonLd } from "@/lib/seo"

const title = "Services | Video Editing, Website Development & Social Media Marketing in Gorakhpur"
const description =
    "Reel and YouTube video editing, motion graphics, Next.js website development and social media marketing from one team in Gorakhpur. See what you get and get a free quote."

export const metadata = pageMetadata({ path: "/services", title, description })

const graph = [
    webPage("WebPage", title, "/services", description),
    breadcrumb("Services", "/services"),
    ...services.map((s) => ({
        "@type": "Service",
        "@id": `${absoluteUrl("/services")}#${s.id}`,
        name: s.name,
        serviceType: s.name,
        description: s.description,
        url: `${absoluteUrl("/services")}#sv-${s.id}`,
        provider: { "@id": `${site.url}/#business` },
        areaServed: [
            { "@type": "City", name: "Gorakhpur" },
            { "@type": "Country", name: "India" },
        ],
    })),
]

export default function Page() {
    return (
        <>
            <JsonLd graph={graph} />
            <ServiceClient />
        </>
    )
}
