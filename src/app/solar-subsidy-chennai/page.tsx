import type { Metadata } from "next"
import { Image } from "@/components/image"
import { Container, SectionHeading } from "@/components/section"
import { SolarCalculator } from "@/components/solar-calculator"
import { reviews, site } from "@/lib/site"

export const metadata: Metadata = {
  title: "₹1,00,000 Solar Subsidy in Chennai | Calculator & Free Survey",
  description:
    "Check your Chennai home solar requirement & ₹1,00,000 total govt subsidy (₹78,000 Central PM Surya Ghar + ₹22,000 TN State subsidy). Book a free roof survey with ZeroEB.",
  alternates: { canonical: "/solar-subsidy-chennai/" },
  openGraph: {
    title: "₹1,00,000 Solar Subsidy in Chennai | ZeroEB Calculator",
    description:
      "Calculate your kW size, ₹78,000 Central + ₹22,000 State subsidy, and monthly EB savings for your Chennai home.",
    url: `${site.url}/solar-subsidy-chennai/`,
    images: [{ url: "/media/residential-solar-terrace-hero.jpg", width: 864, height: 640 }],
  },
}

const pagePhone = {
  display: "+91 70104 42618",
  tel: "+917010442618",
  whatsapp: "917010442618",
}

const whatsappUrl = `https://wa.me/${pagePhone.whatsapp}?text=${encodeURIComponent(
  "Hi ZeroEB, I'd like to check my ₹1,00,000 solar subsidy eligibility and kW requirement for my Chennai home.",
)}`

const processSteps = [
  {
    n: "01",
    title: "Free Roof Survey",
    text: "Our Chennai solar engineer inspects your terrace shadow-free area, slab strength, and last 2–3 TANGEDCO bills.",
  },
  {
    n: "02",
    title: "Custom ₹1L Subsidy Quote",
    text: "Transparent itemised proposal showing Tier-1 DCR panels, inverter, ₹78,000 Central + ₹22,000 State subsidy, and net cost.",
  },
  {
    n: "03",
    title: "2-Day Neat Installation",
    text: "Our in-house Chennai crew completes mounting structure, AC/DC wiring, earthing, and lightning protection.",
  },
  {
    n: "04",
    title: "Net Meter & Subsidy Credit",
    text: "We handle TANGEDCO bidirectional net-metering and full PM Surya Ghar + State subsidy documentation end-to-end.",
  },
]

const trustPillars = [
  {
    title: "100% DCR Approved Panels",
    text: "Only Made-in-India DCR-compliant panels eligible for both Central (₹78,000) and State (₹22,000) subsidies.",
  },
  {
    title: "Complete Subsidy Paperwork",
    text: "Zero confusion — we manage portal registration, TANGEDCO feasibility, net meter inspection, and subsidy claim.",
  },
  {
    title: "Sized for Your Actual EB Bill",
    text: "No under-sized cheap quotations. We design for Chennai summer loads and ~4 units/kW/day real generation.",
  },
  {
    title: "Transparent Pricing",
    text: "Written quote upfront with zero hidden charges after installation — plus long-term monitoring & local support.",
  },
]

export default function SolarSubsidyChennaiPage() {
  const featuredReviews = reviews.slice(0, 3)

  return (
    <main>
      <section className="bg-cream border-b border-line">
        <Container className="grid items-center gap-10 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-16">
          <div>
            <p className="text-[0.72rem] font-bold tracking-[0.16em] text-green uppercase">
              Chennai Residential Solar · ₹1,00,000 Govt Subsidy
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.1rem,4.5vw,3.4rem)] leading-[1.08] font-semibold tracking-tight text-navy">
              Cut your Chennai EB bill up to 90% with ₹1,00,000 subsidy.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#3c4d5c] md:text-lg">
              Get{" "}
              <strong className="text-navy">
                ₹78,000 Central (PM Surya Ghar) + ₹22,000 TN State Govt Subsidy
              </strong>{" "}
              on 3 kW+ rooftop solar systems. Check your exact kW size and net cost below in 15 seconds.
            </p>

            <div className="mt-6 grid max-w-lg grid-cols-3 gap-3 border border-line bg-white p-4 text-center">
              <div>
                <p className="font-serif text-xl font-semibold text-green md:text-2xl">₹78,000</p>
                <p className="mt-0.5 text-[0.72rem] font-semibold text-muted-foreground uppercase">
                  Central Subsidy
                </p>
              </div>
              <div className="border-x border-line px-2">
                <p className="font-serif text-xl font-semibold text-green md:text-2xl">₹22,000</p>
                <p className="mt-0.5 text-[0.72rem] font-semibold text-muted-foreground uppercase">
                  State Subsidy
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-navy md:text-2xl">₹1,00,000</p>
                <p className="mt-0.5 text-[0.72rem] font-semibold text-navy uppercase">
                  Total Benefit
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#calculator"
                className="inline-flex h-12 items-center bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-green"
              >
                Calculate Your kW &amp; Subsidy ↓
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center border border-green bg-white px-5 text-sm font-semibold text-green transition-colors hover:bg-green hover:text-white"
              >
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${pagePhone.tel}`}
                className="inline-flex h-12 items-center border border-[#b8c4d0] bg-white px-4 text-sm font-semibold text-navy hover:border-navy"
              >
                Call {pagePhone.display}
              </a>
            </div>
            <p className="mt-5 text-sm font-semibold text-navy">
              5.0★ Google-rated · Serving All Chennai Homes · 25-Year Panel Warranty
            </p>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden bg-navy">
              <Image
                src="/media/residential-solar-terrace-hero.jpg"
                alt="ZeroEB residential rooftop solar installation in Chennai"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 480px, 100vw"
              />
            </div>
            <p className="absolute right-4 bottom-4 max-w-[18rem] bg-navy/90 px-3 py-2 text-xs font-semibold tracking-wide text-white">
              Free Site Survey Across All Chennai Zones
            </p>
          </div>
        </Container>
      </section>

      <section id="calculator" className="py-12 md:py-16">
        <Container>
          <SolarCalculator
            areaLabel="Chennai"
            quoteHref="/quote"
            phoneDisplay={pagePhone.display}
            phoneTel={pagePhone.tel}
          />
        </Container>
      </section>

      <section className="border-y border-line bg-cream py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow="Why ZeroEB"
            title="Solar installation is easy. Choosing the right partner protects your ₹1,00,000 subsidy."
            lede="Cheap quotations often cut corners on DCR panel eligibility, structure strength, or TANGEDCO paperwork. Here is what every ZeroEB system includes:"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {trustPillars.map((item) => (
              <div key={item.title} className="border border-line bg-white p-6">
                <h3 className="font-serif text-xl font-semibold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow="How It Works"
            title="From EB bill check to ₹0 EB bill in 4 simple steps."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.n} className="border-t-2 border-navy pt-4">
                <p className="text-xs font-bold tracking-[0.16em] text-green uppercase">Step {step.n}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-navy">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-cream py-14 md:py-16">
        <Container>
          <SectionHeading
            eyebrow="5.0★ Chennai Reviews"
            title="Trusted by homeowners across Chennai."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredReviews.map((review) => (
              <div key={review.name} className="border border-line bg-white p-6">
                <p className="text-xs font-bold tracking-wider text-gold uppercase">★★★★★ 5.0</p>
                <p className="mt-3 text-sm leading-relaxed text-ink">“{review.text}”</p>
                <p className="mt-4 text-xs font-bold tracking-wide text-navy uppercase">{review.name}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-navy py-12 text-white">
        <Container className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-gold uppercase">
              Already Submitted Your Details?
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold md:text-3xl">
              Want an instant EB bill calculation on WhatsApp?
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/80">
              Send us a photo of your latest TANGEDCO EB bill on WhatsApp and our engineer will reply with your exact kW recommendation and ₹1,00,000 subsidy eligibility.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center bg-green px-6 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-navy"
            >
              Send EB Bill on WhatsApp
            </a>
            <a
              href={`tel:${pagePhone.tel}`}
              className="inline-flex h-12 items-center border border-white/40 px-5 text-sm font-semibold text-white hover:bg-white hover:text-navy"
            >
              Call {pagePhone.display}
            </a>
          </div>
        </Container>
      </section>
    </main>
  )
}
