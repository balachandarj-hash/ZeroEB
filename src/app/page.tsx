import type { Metadata } from "next"
import { Image } from "@/components/image"
import Link from "next/link"
import { EnquiryForm } from "@/components/enquiry-form"
import { PackageTable } from "@/components/package-table"
import { Container, SectionHeading } from "@/components/section"
import { SolarCalculator } from "@/components/solar-calculator"
import { TamilSummary } from "@/components/tamil-summary"
import { areas, posts, work } from "@/lib/content"
import { faqs, reviews, site } from "@/lib/site"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

const featured = [
  "madipakkam",
  "medavakkam",
  "velachery",
  "nanganallur",
  "pallikaranai",
  "keelkattalai",
  "adyar",
  "tambaram",
  "anna-nagar",
  "porur",
  "sholinganallur",
]

const steps = [
  { n: "01", title: "Free roof survey", text: "Our Madipakkam team checks shadow-free terrace area, slab strength, and your EB bills." },
  { n: "02", title: "Custom plant quote", text: "Itemised 2 kW, 3 kW, or 5 kW proposal with DCR panels, inverter, and PM Surya Ghar subsidy math." },
  { n: "03", title: "Neat installation", text: "The same local crew builds the mounting structure, completes AC/DC wiring, earthing, and testing." },
  { n: "04", title: "Net meter & subsidy", text: "We handle TANGEDCO/TNPDCL net-metering paperwork and PM Surya Ghar subsidy filing up to ₹78,000." },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
}

export default function HomePage() {
  const places = featured
    .map((slug) => areas.find((area) => area.slug === slug))
    .filter((area) => area !== undefined)

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <section className="bg-cream">
        <Container className="grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="text-[0.72rem] font-bold tracking-[0.16em] text-green uppercase">
              Madipakkam · Chennai Residential Solar Installers
            </p>
            <h1 className="mt-3 max-w-[16ch] font-serif text-[clamp(2.3rem,4.8vw,3.8rem)] leading-[1.08] font-semibold tracking-tight text-navy">
              Rooftop solar installers in Chennai &amp; Madipakkam.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#3c4d5c]">
              ZeroEB is a dedicated residential on-grid solar company in Madipakkam, Chennai—handling roof surveys, Made-in-India DCR panels, PM Surya Ghar subsidy up to ₹78,000, and TANGEDCO net metering.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#quote-form" className="inline-flex h-12 items-center bg-navy px-5 text-sm font-semibold text-white hover:bg-green">
                Get Free Home Survey
              </a>
              <a href={`tel:${site.phones[0].tel}`} className="inline-flex h-12 items-center border border-[#b8c4d0] bg-white px-5 text-sm font-semibold text-navy hover:border-navy">
                Call {site.phones[0].display}
              </a>
            </div>
            <p className="mt-6 text-sm font-semibold text-navy">
              5.0★ Google-rated in Madipakkam · 25+ year panel warranty · End-to-end subsidy support
            </p>
          </div>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden bg-navy">
              <Image
                src="/media/residential-solar-terrace-hero.jpg"
                alt="Rooftop solar panel installation by ZeroEB on a residential terrace in Chennai"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 520px, 100vw"
              />
            </div>
            <p className="absolute right-4 bottom-4 max-w-[17rem] bg-navy/90 px-3 py-2 text-xs font-semibold tracking-wide text-white">
              Madipakkam Office · Serving All Chennai Homes
            </p>
          </div>
        </Container>
      </section>

      <section className="border-b border-line">
        <Container className="grid gap-8 py-12 md:grid-cols-3">
          {[
            ["Cut EB bills up to 90%", "Generate ~120 units per kW every month and offset your bi-monthly TANGEDCO/TNPDCL slab charges."],
            ["Turnkey subsidy & net metering", "We manage PM Surya Ghar portal registration, DCR panel compliance, and EB bidirectional meter approval."],
            ["Local Madipakkam team", "Visit our Medavakkam Main Road office opposite Kumaran Theatre—the crew that installs stays available after switch-on."],
          ].map(([title, text]) => (
            <div key={title}>
              <h2 className="font-serif text-2xl text-navy">{title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            eyebrow="Our solar services"
            title="Complete rooftop solar for a Chennai home."
            lede="Full turnkey plants with subsidy paperwork, labour-only fitting if you already own the equipment, and scheduled panel maintenance."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              ["/solar-installation-chennai", "Turnkey rooftop solar installation", "2 kW to 10 kW grid-tied plants for Chennai residences, including DCR modules and PM Surya Ghar subsidy filing."],
              ["/installation-services", "Labour-only installation", "From ₹3,000 per kW when the panels and inverter are already yours. Civil work, mounting, wiring, and commissioning."],
              ["/panel-cleaning", "Cleaning & annual maintenance", "Per-kW foam wash and a 15-point electrical safety inspection, with 25% savings on annual maintenance contracts."],
            ].map(([href, title, text]) => (
              <Link key={href} href={href} className="border border-line p-6 hover:border-navy">
                <h3 className="text-lg font-semibold text-navy">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                <p className="mt-4 text-sm font-semibold text-green">See this service →</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-cream py-16 md:py-20">
        <Container className="space-y-10">
          <SectionHeading
            eyebrow="Solar cost & subsidy in Chennai"
            title="Popular home solar systems after PM Surya Ghar subsidy."
            lede="Compare typical 2 kW, 3 kW, and 5 kW plants for Chennai homes, or calculate your exact size from your bi-monthly EB bill."
          />
          <PackageTable areaName="Chennai" />
          <SolarCalculator quoteHref="#quote-form" areaLabel="Chennai & Madipakkam" />
        </Container>
      </section>

      <section className="bg-navy py-16 text-white md:py-20">
        <Container>
          <SectionHeading
            eyebrow="How a plant gets built"
            title="Four clear steps from terrace visit to grid switch-on."
            light
          />
          <ol className="mt-10 grid gap-6 md:grid-cols-4">
            {steps.map((step) => (
              <li key={step.n}>
                <p className="font-serif text-3xl text-gold">{step.n}</p>
                <h3 className="mt-2 text-lg font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="quote-form" className="py-16 md:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading
              eyebrow="Subsidy"
              title="Up to ₹78,000 for eligible homes."
              lede="We help with the PM Surya Ghar application and supporting documents. The amount and the approval follow current government rules—shown as a clear line item on your written quote."
            />
            <Link href="/blog/ndcr-vs-dcr-solar-panels" className="mt-6 inline-block text-sm font-semibold text-green underline underline-offset-4">
              Why DCR modules matter for that subsidy
            </Link>
          </div>
          <div className="border border-line bg-cream p-6 md:p-8">
            <p className="text-[0.72rem] font-bold tracking-[0.16em] text-green uppercase">Get a free solar quote</p>
            <h2 className="mt-2 font-serif text-3xl text-navy">Tell us about the bill.</h2>
            <p className="mt-2 mb-6 text-sm text-muted-foreground">We will call you to schedule a free roof visit. Nothing is ordered from this form.</p>
            <EnquiryForm
              source="quote"
              submitLabel="Get my free quote"
              note="No spam. Your information stays with ZeroEB."
              fields={[
                { name: "name", label: "Your name", required: true, placeholder: "Name" },
                { name: "phone", label: "Phone number", type: "tel", required: true, placeholder: "+91 98765 43210" },
                { name: "location", label: "Your area", required: true, placeholder: "e.g. Madipakkam, Velachery" },
                { name: "message", label: "Electricity bill", type: "textarea", required: true, placeholder: "Approximate 2-month EB bill or your question" },
              ]}
            />
          </div>
        </Container>
      </section>

      <section className="border-y border-line bg-cream py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              eyebrow="Google reviews"
              title="5.0★ rated by homeowners at Zero EB, Madipakkam."
            />
            <a
              href={site.gbpUrl}
              target="_blank"
              rel="noreferrer"
              className="text-sm font-semibold text-green underline underline-offset-4"
            >
              Read reviews on Google Maps →
            </a>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <figure key={review.name} className="bg-white p-5">
                <p className="text-gold" aria-label="5 stars">★★★★★</p>
                <blockquote className="mt-3 text-sm leading-relaxed text-ink">“{review.text}”</blockquote>
                <figcaption className="mt-4 text-xs font-bold tracking-wide text-navy uppercase">{review.name}</figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Our work" title="Roofs we have already finished." />
            <Link href="/our-work" className="text-sm font-semibold text-green">All {work.length} projects →</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">
            {work.slice(0, 8).map((photo) => (
              <div key={photo.src} className="relative aspect-[4/5] overflow-hidden bg-cream">
                <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(min-width: 768px) 25vw, 50vw" />
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-cream py-16">
        <Container>
          <SectionHeading
            eyebrow="Where we work"
            title="From our Madipakkam office, across Chennai."
            lede="Fastest response across South Chennai—Madipakkam, Medavakkam, Velachery, Nanganallur, Pallikaranai, and Tambaram—plus Anna Nagar, Porur, and OMR."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            {places.map((place) => (
              <Link key={place.slug} href={`/areas/${place.slug}`} className="border border-line bg-white px-3 py-2 text-sm font-semibold text-navy hover:border-navy">
                Solar in {place.name}
              </Link>
            ))}
            <Link href="/areas" className="px-3 py-2 text-sm font-semibold text-green">
              All {areas.length} localities →
            </Link>
          </div>
          <div className="mt-10">
            <TamilSummary />
          </div>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Questions" title="Before you book the visit." />
            <div className="mt-6 divide-y divide-line border-y border-line">
              {faqs.map((item) => (
                <details key={item.q} className="group py-4">
                  <summary className="cursor-pointer list-none font-semibold text-navy marker:content-none">
                    <span className="flex items-center justify-between gap-4">
                      {item.q}
                      <span className="text-gold group-open:rotate-45">+</span>
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <SectionHeading eyebrow="Guides" title="Read this before you compare quotes." />
            <ul className="mt-6 space-y-4">
              {posts.slice(0, 4).map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`} className="group block">
                    <p className="text-xs font-bold tracking-wide text-green uppercase">{post.category} · {post.date}</p>
                    <p className="mt-1 font-semibold text-navy group-hover:text-green">{post.title}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>
    </main>
  )
}
