import PricingClient from "./PricingClient"
import Footer from "@/components/Footer"
import { plans } from "./plans"
import { site } from "@/lib/site"
import { pageMetadata, breadcrumb, webPage, JsonLd } from "@/lib/seo"

// Prices are kept out of the title, description, share image and schema on purpose:
// they are shown only on the page itself.
const title = "Packages | Video Editing & Digital Marketing Plans in Gorakhpur"
const description =
    "Monthly packages from VzualVibe, Gorakhpur: Growth, PR & Branding and Business Growth plans for video editing, branding and social media marketing. Clear deliverables, no hidden fees."

export const metadata = pageMetadata({ path: "/pricing", title, description })

const graph = [
    {
        ...webPage("WebPage", title, "/pricing", description),
        mainEntity: {
            "@type": "OfferCatalog",
            name: "VzualVibe monthly packages",
            itemListElement: plans.map((p) => ({
                "@type": "Offer",
                name: p.name,
                seller: { "@id": `${site.url}/#business` },
            })),
        },
    },
    breadcrumb("Pricing", "/pricing"),
]

export default function Page() {
    return (
        <>
            <JsonLd graph={graph} />
            <PricingClient />
            <Footer />
        </>
    )
}
