import ContactClient from "./ContactClient"
import { site } from "@/lib/site"
import { pageMetadata, breadcrumb, webPage, JsonLd } from "@/lib/seo"

const title = "Contact VzualVibe | Digital Agency in Gorakhpur · +91 99356 46806"
const description =
    "Call or WhatsApp +91 99356 46806, or email us, for video editing, website development and social media marketing in Gorakhpur. Based in Vikas Nagar Colony, Bargadwa. Free quote."

export const metadata = pageMetadata({ path: "/contact", title, description })

const graph = [
    { ...webPage("ContactPage", title, "/contact", description), mainEntity: { "@id": `${site.url}/#business` } },
    breadcrumb("Contact", "/contact"),
]

export default function Page() {
    return (
        <>
            <JsonLd graph={graph} />
            <ContactClient />
        </>
    )
}
