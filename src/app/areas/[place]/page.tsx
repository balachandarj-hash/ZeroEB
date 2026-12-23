import type { Metadata } from "next"
import { Image } from "@/components/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PackageTable } from "@/components/package-table"
import { Container, SectionHeading } from "@/components/section"
import { SolarCalculator } from "@/components/solar-calculator"
import { TamilSummary } from "@/components/tamil-summary"
import { areas, getArea, work } from "@/lib/content"
import { faqs, site } from "@/lib/site"

type Props = { params: Promise<{ place: string }> }

export function generateStaticParams() {
  return areas.map((area) => ({ place: area.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { place } = await params
  const area = getArea(place)
  if (!area) return { title: "Area" }
  return {
    title: `Solar Company & Installers in ${area.name}, Chennai`,
    description: `Looking for trusted solar companies in ${area.name}, Chennai? ZeroEB (Madipakkam) installs residential on-grid rooftop solar with PM Surya Ghar ₹78,000 subsidy and TANGEDCO net metering.`,
    alternates: { canonical: `/areas/${area.slug}/` },
  }
}

export default async function AreaPage({ params }: Props) {
  const { place } = await params
  const area = getArea(place)
  if (!area) notFound()
  const index = areas.findIndex((item) => item.slug === area.slug)
  const nearby = [1, 2, 3, 4, 5, 6].map((offset) => areas[(index + offset) % areas.length])
  const samplePhotos = [0, 1, 2, 3].map((offset) => work[(index + offset) % work.length])

  const localFaqs = [
    {
      q: `How much does rooftop solar installation cost in ${area.name}, Chennai?`,
      a: `After the central PM Surya Ghar subsidy (₹60,000 for 2 kW and ₹78,000 for 3 kW+), a typical residential 3 kW grid-tied system in ${area.name} ranges around ₹1.02–₹1.37 Lakh net depending on structure height and inverter/panel selection.`,
    },
    ...faqs.slice(0, 4),
  ]

  const areaJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: `Solar Panel Installation in ${area.name}, Chennai`,
        serviceType: "Residential Rooftop Solar Installation",
        provider: { "@id": `${site.url}/#localbusiness` },
        areaServed: { "@type": "Place", name: `${area.name}, Chennai, Tamil Nadu` },
        url: `${site.url}/areas/${area.slug}/`,
        description: `Turnkey rooftop solar installation, PM Surya Ghar subsidy assistance, and TANGEDCO net metering in ${area.name}, Chennai.`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Areas", item: `${site.url}/areas/` },
          { "@type": "ListItem", position: 3, name: area.name, item: `${site.url}/areas/${area.slug}/` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: localFaqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  }

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(areaJsonLd) }}
      />
      <section className="bg-cream">
        <Container className="py-16">
          <p className="text-[0.72rem] font-bold tracking-[0.16em] text-green uppercase">
            Serving {area.name} from our Madipakkam office
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-[clamp(2.1rem,4.2vw,3.4rem)] leading-[1.12] text-navy">
            {area.headline}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[#3c4d5c]">
            Turnkey residential rooftop solar systems in {area.name}, Chennai—free roof survey, DCR panels for up to ₹78,000 PM Surya Ghar subsidy, and TANGEDCO net metering.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/quote" className="inline-flex h-11 items-center bg-navy px-5 text-sm font-semibold text-white hover:bg-green">
              Book free {area.name} site visit
            </Link>
            <a href={`tel:${site.phones[0].tel}`} className="inline-flex h-11 items-center border border-[#b8c4d0] bg-white px-5 text-sm font-semibold text-navy">
              Call {site.phones[0].display}
            </a>
          </div>
        </Container>
      </section>

      <section className="py-14">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-4 text-[1.05rem] leading-relaxed">
            <h2 className="font-serif text-3xl text-navy">
              What we check on {area.name} rooftops
            </h2>
            {area.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
            <p>
              See our full turnkey{" "}
              <Link href="/solar-installation-chennai" className="font-semibold text-green underline underline-offset-4">
                solar installation in Chennai
              </Link>{" "}
              process, or check{" "}
              <a href={site.gbpUrl} target="_blank" rel="noreferrer" className="font-semibold text-green underline underline-offset-4">
                Zero EB Google Reviews (5.0★)
              </a>
              . Open {site.hours.toLowerCase()}.
            </p>
          </div>
          <aside className="border border-line bg-cream p-6">
            <p className="text-xs font-bold tracking-[0.16em] text-green uppercase">Turnkey checklist</p>
            <h3 className="mt-2 font-serif text-2xl text-navy">Included in every plant</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ink">
              <li>• Free terrace shading &amp; EB bill assessment</li>
              <li>• MNRE-approved DCR panels (up to ₹78,000 subsidy)</li>
              <li>• Galvanised wind-resistant mounting structure</li>
              <li>• AC/DC protection, earthing &amp; lightning arrestor</li>
              <li>• TANGEDCO / TNPDCL net-metering coordination</li>
              <li>• Local Madipakkam support &amp; panel-cleaning AMC</li>
            </ul>
            <Link href="/quote" className="mt-6 inline-flex h-10 items-center bg-navy px-4 text-sm font-semibold text-white hover:bg-green">
              Request quote for {area.name}
            </Link>
          </aside>
        </Container>
      </section>

      <section className="border-y border-line bg-cream py-14">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Indicative systems"
            title={`Popular home solar packages for ${area.name}.`}
            lede="Final capacity and structure design are confirmed after our free roof visit."
          />
          <PackageTable areaName={area.name} />
          {area.slug === "madipakkam" ? (
            <SolarCalculator quoteHref="/quote" areaLabel="Madipakkam" />
          ) : null}
        </Container>
      </section>

      <section className="py-14">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Workmanship" title="Recent Chennai installations by ZeroEB." />
            <Link href="/our-work" className="text-sm font-semibold text-green">All {work.length} projects →</Link>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            {samplePhotos.map((photo) => (
              <div key={photo.src} className="relative aspect-[4/5] overflow-hidden bg-cream">
                <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(min-width: 768px) 25vw, 50vw" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-cream py-14">
        <Container className="space-y-10">
          <div className="max-w-3xl">
            <SectionHeading eyebrow="FAQs" title={`Solar questions for ${area.name} homeowners.`} />
            <div className="mt-6 divide-y divide-line">
              {localFaqs.map((item) => (
                <details key={item.q} className="py-4">
                  <summary className="cursor-pointer font-semibold text-navy">{item.q}</summary>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
          <TamilSummary areaName={`${area.name}, சென்னை`} />
        </Container>
      </section>

      <section className="border-t border-line py-12">
        <Container className="space-y-6">
          <div>
            <h2 className="font-serif text-2xl text-navy">Chennai &amp; Madipakkam Solar Guides</h2>
            <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
              <Link href="/areas/madipakkam/" className="text-green underline underline-offset-4">
                ZeroEB Madipakkam Office &amp; Solar Guide
              </Link>
              <Link href="/solar-installation-chennai/" className="text-green underline underline-offset-4">
                Chennai Turnkey Solar &amp; Calculator
              </Link>
              <Link href="/blog/3kw-vs-5kw-on-grid-solar-chennai-summer-ac/" className="text-green underline underline-offset-4">
                3 kW vs 5 kW for Summer AC Usage
              </Link>
              <Link href="/blog/tnpdcl-6000-eb-bill-solar-payback-chennai/" className="text-green underline underline-offset-4">
                ₹6,000 TNPDCL Bill Payback Math
              </Link>
            </div>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-navy">Nearby localities</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {nearby.map((item) => (
                <Link key={item.slug} href={`/areas/${item.slug}`} className="border border-line bg-white px-3 py-2 text-sm font-semibold text-navy hover:border-navy">
                  Solar in {item.name}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  )
}
