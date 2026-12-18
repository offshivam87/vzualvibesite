import AboutClient from "./AboutClient"
import { site } from "@/lib/site"
import { pageMetadata, breadcrumb, webPage, JsonLd } from "@/lib/seo"

const title = "About VzualVibe | Creative Agency in Bargadwa, Gorakhpur"
const description =
    "VzualVibe is a creative agency in Vikas Nagar Colony, Bargadwa, Gorakhpur, founded in 2024 by a developer and a video storyteller. 500+ videos edited, 50+ projects and 40+ happy clients."

export const metadata = pageMetadata({ path: "/about", title, description })

const graph = [
    { ...webPage("AboutPage", title, "/about", description), mainEntity: { "@id": `${site.url}/#business` } },
    breadcrumb("About", "/about"),
]

export default function Page() {
    return (
        <>
            <JsonLd graph={graph} />
            <AboutClient />
        </>
    )
}
