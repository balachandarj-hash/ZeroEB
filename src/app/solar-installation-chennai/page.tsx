import type { Metadata } from "next"
import { Image } from "@/components/image"
import Link from "next/link"
import { PackageTable } from "@/components/package-table"
import { Container, SectionHeading } from "@/components/section"
import { SolarCalculator } from "@/components/solar-calculator"
import { TamilSummary } from "@/components/tamil-summary"
import { areas, work } from "@/lib/content"
import { faqs, site } from "@/lib/site"

export const metadata: Metadata = {
  title: "Solar Company & Installers in Chennai | On-Grid Rooftop Solar",
  description:
    "Comparing solar companies in Chennai? ZeroEB (Madipakkam) is a residential on-grid solar installer offering DCR panels, PM Surya Ghar ₹78,000 subsidy support, and TANGEDCO net metering.",
  alternates: { canonical: "/solar-installation-chennai/" },
}

const steps = [
  ["Free site survey", "We inspect roof space, parapet/neighbour shade, orientation, and your bi-monthly EB bills from our Madipakkam office."],
  ["System design & quote", "Clear proposal comparing 2 kW, 3 kW, or 5 kW DCR systems, mounting structure height, and inverter specs."],
  ["PM Surya Ghar filing", "Assistance registering your residential application on the PM Surya Ghar national portal for up to ₹78,000 subsidy."],
  ["Turnkey installation", "Elevated or flush galvanised mounting, AC/DC wiring, earthing, lightning protection, and safety testing."],
  ["TANGEDCO net metering", "Bidirectional meter coordination with TNPDCL/TANGEDCO section offices and final commissioning."],
]

const highlighted = [
  "madipakkam",
  "medavakkam",
  "nanganallur",
  "velachery",
  "pallikaranai",
  "keelkattalai",
  "adambakkam",
  "sholinganallur",
  "tambaram",
  "chromepet",
  "guindy",
  "anna-nagar",
]

const chennaiJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      name: "Residential Rooftop Solar Installation in Chennai",
      serviceType: "Solar Panel Installation",
      provider: { "@id": `${site.url}/#localbusiness` },
      areaServed: { "@type": "City", name: "Chennai" },
      url: `${site.url}/solar-installation-chennai/`,
      description:
        "Turnkey residential rooftop solar installation in Chennai including site survey, DCR panels, PM Surya Ghar subsidy support, and TANGEDCO net metering.",
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
        { "@type": "ListItem", position: 2, name: "Solar Installation in Chennai", item: `${site.url}/solar-installation-chennai/` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
}

export default function ChennaiPage() {
  const places = highlighted
    .map((slug) => areas.find((area) => area.slug === slug)?.name)
    .filter((name): name is string => Boolean(name))

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(chennaiJsonLd) }}
      />
      <section className="bg-cream">
        <Container className="py-16 md:py-20">
          <p className="text-[0.72rem] font-bold tracking-[0.16em] text-green uppercase">Chennai Solar EPC</p>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.2rem,4.5vw,3.6rem)] leading-[1.12] text-navy">
            Trusted solar installers in Chennai for your home.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#3c4d5c]">
            ZeroEB designs and installs complete grid-tied rooftop solar plants for Chennai homes—from our Madipakkam office on Medavakkam Main Road to TANGEDCO net metering and switch-on.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/quote" className="inline-flex h-11 items-center bg-navy px-5 text-sm font-semibold text-white hover:bg-green">
              Book free Chennai survey
            </Link>
            <a href={`tel:${site.phones[0].tel}`} className="inline-flex h-11 items-center border border-[#b8c4d0] bg-white px-5 text-sm font-semibold text-navy">
              Call {site.phones[0].display}
            </a>
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Turnkey pricing & subsidy"
            title="Indicative rooftop solar packages in Chennai."
            lede="Eligible residential installations with Made-in-India DCR modules receive central PM Surya Ghar subsidy of ₹30,000 (1 kW), ₹60,000 (2 kW), and ₹78,000 (3 kW and above)."
          />
          <PackageTable areaName="Chennai" />
          <SolarCalculator quoteHref="/quote" areaLabel="Chennai" />
        </Container>
      </section>

      <section className="border-t border-line bg-cream py-16">
        <Container>
          <SectionHeading
            eyebrow="End-to-end execution"
            title="From free terrace survey to TANGEDCO bidirectional net meter."
            lede="One local team handles engineering, civil mounting, electrical safety, and government paperwork."
          />
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {steps.map(([title, text], index) => (
              <li key={title} className="border border-line bg-white p-6">
                <p className="text-xs font-bold tracking-[0.16em] text-gold uppercase">0{index + 1}</p>
                <h2 className="mt-2 text-xl font-semibold text-navy">{title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Recent installations" title="Completed Chennai rooftop plants." />
            <Link href="/our-work" className="text-sm font-semibold text-green">See all {work.length} projects →</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {work.slice(0, 4).map((photo) => (
              <div key={photo.src} className="relative aspect-[4/5] overflow-hidden bg-cream">
                <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(min-width: 768px) 25vw, 50vw" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-16 text-white">
        <Container>
          <SectionHeading
            eyebrow="Already bought your panels?"
            title="A full plant is not the same job as labour-only fitting."
            lede="If your modules and inverter are already on site, ZeroEB also offers civil work, mounting, wiring, testing, and commissioning from ₹3,000 per kW."
            light
          />
          <Link href="/installation-services" className="mt-6 inline-flex h-11 items-center bg-white px-5 text-sm font-semibold text-navy">
            Labour-only installation →
          </Link>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Areas" title="South Chennai first, then the rest of the city." />
          <div className="mt-6 flex flex-wrap gap-2">
            {places.map((name) => {
              const area = areas.find((item) => item.name === name)
              if (!area) return null
              return (
                <Link key={area.slug} href={`/areas/${area.slug}`} className="border border-line px-3 py-2 text-sm font-semibold text-navy hover:border-navy">
                  Solar in {area.name}
                </Link>
              )
            })}
            <Link href="/areas" className="px-3 py-2 text-sm font-semibold text-green">
              All {areas.length} localities →
            </Link>
          </div>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Office address: {site.address.line}. Open {site.hours}.{" "}
            <a href={site.gbpUrl} target="_blank" rel="noreferrer" className="font-semibold text-green underline underline-offset-4">
              View Zero EB on Google Maps
            </a>
          </p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/blog/3kw-vs-5kw-on-grid-solar-chennai-summer-ac/" className="text-green underline underline-offset-4">
              Guide: 3 kW vs 5 kW for Chennai Summer AC Usage →
            </Link>
            <Link href="/blog/tnpdcl-6000-eb-bill-solar-payback-chennai/" className="text-green underline underline-offset-4">
              Guide: Payback Math for a ₹6,000 Bi-Monthly TNPDCL Bill →
            </Link>
          </div>
          <div className="mt-10">
            <TamilSummary areaName="சென்னை" />
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-cream py-16">
        <Container className="max-w-3xl">
          <SectionHeading eyebrow="Questions" title="What Chennai homeowners ask before they sign." />
          <div className="mt-6 divide-y divide-line">
            {faqs.map((item) => (
              <details key={item.q} className="py-4">
                <summary className="cursor-pointer font-semibold text-navy">{item.q}</summary>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </main>
  )
}
