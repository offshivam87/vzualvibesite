import { site, absoluteUrl } from "./site"

/**
 * Metadata for one page: title, description, canonical link and the Open Graph / Twitter tags
 * that WhatsApp, Facebook, LinkedIn and X read when the link is shared.
 * The share image itself comes from the page's opengraph-image.js file.
 */
export function pageMetadata({ path, title, description, keywords }) {
    return {
        title,
        description,
        ...(keywords ? { keywords } : {}),
        alternates: { canonical: path },
        openGraph: {
            type: "website",
            locale: "en_IN",
            url: path,
            siteName: site.name,
            title,
            description,
        },
        twitter: {
            card: "summary_large_image",
            site: "@VzualvibeMedia",
            title,
            description,
        },
    }
}

/** BreadcrumbList for a page one level below home. */
export function breadcrumb(name, path) {
    return {
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            { "@type": "ListItem", position: 2, name, item: absoluteUrl(path) },
        ],
    }
}

/** A WebPage node tied to the site and the business defined in the root layout. */
export function webPage(type, name, path, description) {
    return {
        "@type": type,
        "@id": `${absoluteUrl(path)}#webpage`,
        url: absoluteUrl(path),
        name,
        description,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": `${site.url}/#business` },
    }
}

/** Renders structured data. `graph` is a list of schema.org nodes. */
export function JsonLd({ graph }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
        />
    )
}
