import PortfolioClient from "./PortfolioClient"
import { websites } from "./data"
import { pageMetadata, breadcrumb, webPage, JsonLd } from "@/lib/seo"

const title = "Portfolio | Reels, Motion Graphics & Websites by VzualVibe, Gorakhpur"
const description =
    "Watch our reels, motion graphics, YouTube edits and transitions, and open the live websites we built for Thundernex, RB Earthing, Endospine India and more."

export const metadata = pageMetadata({ path: "/portfolio", title, description })

const graph = [
    {
        ...webPage("CollectionPage", title, "/portfolio", description),
        mainEntity: {
            "@type": "ItemList",
            name: "Websites built by VzualVibe",
            itemListElement: websites.map((w, i) => ({
                "@type": "ListItem",
                position: i + 1,
                item: { "@type": "WebSite", name: w.name, url: w.link, description: w.desc },
            })),
        },
    },
    breadcrumb("Portfolio", "/portfolio"),
]

export default function Page() {
    return (
        <>
            <JsonLd graph={graph} />
            <PortfolioClient />
        </>
    )
}
