import HomeClient from "./HomeSections/HomeClient"
import { faqs } from "./HomeSections/faqs"
import { site } from "@/lib/site"
import { pageMetadata, webPage, JsonLd } from "@/lib/seo"

export const metadata = pageMetadata({ path: "/", title: site.title, description: site.description })

const graph = [
  webPage("WebPage", site.title, "/", site.description),
  {
    "@type": "FAQPage",
    "@id": `${site.url}/#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  },
]

export default function Page() {
  return (
    <>
      <JsonLd graph={graph} />
      <HomeClient />
    </>
  )
}
