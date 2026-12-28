import type { Metadata } from "next"
import type { ReactNode } from "react"
import localFont from "next/font/local"
import Script from "next/script"
import { ChatWidget } from "@/components/chat-widget"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { site } from "@/lib/site"
import "./globals.css"

// Self-hosted to keep `next build` offline-safe (Google Fonts fetch is flaky in some environments).
const sans = localFont({
  src: "../fonts/source-sans-3-latin.woff2",
  variable: "--font-sans",
  weight: "400 700",
  display: "swap",
})

const serif = localFont({
  src: "../fonts/source-serif-4-latin.woff2",
  variable: "--font-serif",
  weight: "600 700",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Solar Installers in Chennai & Madipakkam | ZeroEB Rooftop Solar",
    template: "%s | ZeroEB",
  },
  description: site.description,
  keywords: [
    "solar installers in Chennai",
    "solar installers in Madipakkam",
    "solar companies in Chennai",
    "solar companies in Madipakkam",
    "solar company in Madipakkam",
    "residential on-grid solar Chennai",
    "solar panel installation in Chennai",
    "PM Surya Ghar solar Chennai",
  ],
  verification: {
    google: "DdSMsgeonWvllyTmrgQyPhElO56RCUtj90oqqxkdIzs",
  },
  other: {
    "msvalidate.01": "C4A99867CCB96E4E591FC7BAAD72A99F",
  },
  openGraph: {
    title: "Solar Installers in Chennai & Madipakkam | ZeroEB Rooftop Solar",
    description: site.description,
    url: site.url,
    siteName: "ZeroEB",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/media/residential-solar-terrace-hero.jpg", width: 864, height: 640 }],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
      "@id": `${site.url}/#localbusiness`,
      name: site.legalName,
      alternateName: site.name,
      description: site.description,
      image: [
        `${site.url}/media/zeroeb-logo.png`,
        `${site.url}/media/residential-solar-terrace-hero.jpg`,
      ],
      logo: `${site.url}/media/zeroeb-logo.png`,
      url: site.url,
      telephone: site.phones[0].tel,
      email: site.email,
      priceRange: "₹₹",
      hasMap: site.gbpUrl,
      knowsAbout: [
        "Residential On-Grid Rooftop Solar Installation",
        "PM Surya Ghar Muft Bijli Yojana Subsidy",
        "TANGEDCO / TNPDCL Net Metering",
        "DCR Solar Panels",
      ],
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "40",
        bestRating: "5",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "No.5, MSP Complex, F-3, Medavakkam Main Rd, opposite Kumaran Theatre, Vigneshwar Nagar, Balaji Nagar, Madipakkam",
        addressLocality: "Chennai",
        addressRegion: "TN",
        postalCode: site.address.postalCode,
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: site.address.lat,
        longitude: site.address.lng,
      },
      areaServed: [
        { "@type": "City", name: "Chennai" },
        { "@type": "Place", name: "Madipakkam, Chennai" },
        { "@type": "Place", name: "Medavakkam, Chennai" },
        { "@type": "Place", name: "Velachery, Chennai" },
        { "@type": "Place", name: "Nanganallur, Chennai" },
        { "@type": "Place", name: "Pallikaranai, Chennai" },
        { "@type": "Place", name: "Adyar, Chennai" },
        { "@type": "Place", name: "Tambaram, Chennai" },
        { "@type": "Place", name: "Sholinganallur, Chennai" },
        { "@type": "Place", name: "Anna Nagar, Chennai" },
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:00",
        closes: "19:00",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Residential Rooftop Solar Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Turnkey Rooftop Solar Installation in Chennai & Madipakkam",
              url: `${site.url}/solar-installation-chennai/`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "PM Surya Ghar Subsidy & TANGEDCO Net Metering Support",
              url: `${site.url}/quote/`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Labour-Only Solar Panel & Inverter Installation",
              url: `${site.url}/installation-services/`,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Solar Panel Cleaning & Annual Maintenance",
              url: `${site.url}/panel-cleaning/`,
            },
          },
        ],
      },
      sameAs: site.social.map((item) => item.href),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      publisher: { "@id": `${site.url}/#localbusiness` },
      inLanguage: "en-IN",
    },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen bg-white text-ink antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
        <ChatWidget />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
        <Script id="gtag" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.gaId}');`}
        </Script>
        {site.metaPixelId ? (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${site.metaPixelId}');fbq('track','PageView');`}
          </Script>
        ) : null}
      </body>
    </html>
  )
}
