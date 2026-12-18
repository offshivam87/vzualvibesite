import { Inter } from "next/font/google"
import { preconnect } from "react-dom"
import "./globals.css"
import "lenis/dist/lenis.css"
import SmoothScroll from "@/components/SmoothScroll"
import { site, pages, services, absoluteUrl } from "@/lib/site"

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  keywords: site.keywords,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "Digital Marketing",
  alternates: { canonical: "/" },
  formatDetection: { telephone: true, email: true, address: true },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    site: "@VzualvibeMedia",
    creator: "@VzualvibeMedia",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  other: {
    "geo.region": "IN-UP",
    "geo.placename": "Gorakhpur",
    "geo.position": `${site.geo.latitude};${site.geo.longitude}`,
    ICBM: `${site.geo.latitude}, ${site.geo.longitude}`,
  },
  verification: {
    google: "dcNyvJYI48JBQUeXM6qsnDUqUdSLYdkBOtktM4fhpaM",
  },
}

export const viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
}

// The business, the website and its main sections. Pages link to these by @id.
const businessSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${site.url}/#business`,
      name: site.name,
      alternateName: site.alternateName,
      url: site.url,
      logo: { "@type": "ImageObject", url: site.logo, width: 512, height: 512 },
      image: absoluteUrl("/opengraph-image"),
      description: site.description,
      slogan: "Don't just exist online. Dominate.",
      foundingDate: site.foundingDate,
      email: site.email,
      telephone: site.phones[0],
      priceRange: "₹₹",
      currenciesAccepted: "INR",
      address: { "@type": "PostalAddress", ...site.address },
      geo: { "@type": "GeoCoordinates", ...site.geo },
      hasMap: `https://www.google.com/maps?q=${site.geo.latitude},${site.geo.longitude}`,
      areaServed: [
        { "@type": "City", name: "Gorakhpur" },
        { "@type": "State", name: "Uttar Pradesh" },
        { "@type": "Country", name: "India" },
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "20:00",
      },
      contactPoint: site.phones.map((telephone) => ({
        "@type": "ContactPoint",
        telephone,
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      })),
      sameAs: site.social,
      knowsAbout: [
        "Social Media Marketing",
        "Video Editing",
        "Reel Editing",
        "YouTube Video Editing",
        "Motion Graphics",
        "Website Development",
        "Next.js",
        "Search Engine Optimization",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital services in Gorakhpur",
        itemListElement: services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@id": `${absoluteUrl("/services")}#${s.id}`, "@type": "Service", name: s.name, description: s.description },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      alternateName: site.alternateName,
      description: site.description,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#business` },
    },
    // the main sections, as hints for the sitelinks under the result in Google
    {
      "@type": "ItemList",
      "@id": `${site.url}/#navigation`,
      name: "Main menu",
      itemListElement: pages
        .filter((p) => p.path !== "/")
        .map((p, i) => ({
          "@type": "SiteNavigationElement",
          position: i + 1,
          name: p.name,
          description: p.description,
          url: absoluteUrl(p.path),
        })),
    },
  ],
}

export default function RootLayout({ children }) {
  // videos and posters come from Cloudinary: open that connection early
  preconnect("https://res.cloudinary.com")
  return (
    <html lang="en-IN" className={inter.variable}>
      <body className={`${inter.className} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  )
}
