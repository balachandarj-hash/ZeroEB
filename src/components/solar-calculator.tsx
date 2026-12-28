"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { site } from "@/lib/site"

type SystemSpec = {
  kw: number
  roofSqFt: string
  unitsPerMonth: number
  minCost: number
  maxCost: number
  centralSubsidy: number
  stateSubsidy: number
}

const SYSTEMS: SystemSpec[] = [
  { kw: 1, roofSqFt: "80 – 100 sq. ft.", unitsPerMonth: 120, minCost: 75000, maxCost: 90000, centralSubsidy: 30000, stateSubsidy: 0 },
  { kw: 2, roofSqFt: "160 – 200 sq. ft.", unitsPerMonth: 240, minCost: 130000, maxCost: 155000, centralSubsidy: 60000, stateSubsidy: 0 },
  { kw: 3, roofSqFt: "240 – 300 sq. ft.", unitsPerMonth: 360, minCost: 180000, maxCost: 215000, centralSubsidy: 78000, stateSubsidy: 22000 },
  { kw: 5, roofSqFt: "400 – 480 sq. ft.", unitsPerMonth: 600, minCost: 285000, maxCost: 335000, centralSubsidy: 78000, stateSubsidy: 22000 },
  { kw: 8, roofSqFt: "640 – 760 sq. ft.", unitsPerMonth: 960, minCost: 440000, maxCost: 510000, centralSubsidy: 78000, stateSubsidy: 22000 },
  { kw: 10, roofSqFt: "800 – 950 sq. ft.", unitsPerMonth: 1200, minCost: 530000, maxCost: 615000, centralSubsidy: 78000, stateSubsidy: 22000 },
]

type TrackingWindow = Window & {
  fbq?: (...args: unknown[]) => void
  gtag?: (...args: unknown[]) => void
}

function recommendKwFromBiMonthlyBill(bill: number): number {
  if (bill <= 2200) return 1
  if (bill <= 3800) return 2
  if (bill <= 6200) return 3
  if (bill <= 11000) return 5
  if (bill <= 17500) return 8
  return 10
}

function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`
}

export function SolarCalculator({
  quoteHref = "/quote",
  areaLabel = "Chennai",
  phoneDisplay = site.phones[0].display,
  phoneTel = site.phones[0].tel,
}: {
  quoteHref?: string
  areaLabel?: string
  phoneDisplay?: string
  phoneTel?: string
}) {
  const [biMonthlyBill, setBiMonthlyBill] = useState<number>(5000)
  const [manualKw, setManualKw] = useState<number | null>(null)
  const [roofType, setRoofType] = useState<"concrete" | "sheet">("concrete")
  const [leadStatus, setLeadStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [leadMessage, setLeadMessage] = useState("")

  const selectedKw = manualKw ?? recommendKwFromBiMonthlyBill(biMonthlyBill)
  const spec = useMemo(
    () => SYSTEMS.find((item) => item.kw === selectedKw) ?? SYSTEMS[2],
    [selectedKw],
  )

  const roofAdjustment = roofType === "sheet" ? 0.96 : 1
  const minPrice = Math.round((spec.minCost * roofAdjustment) / 1000) * 1000
  const maxPrice = Math.round((spec.maxCost * roofAdjustment) / 1000) * 1000
  const totalSubsidy = spec.centralSubsidy + spec.stateSubsidy
  const netMin = Math.max(0, minPrice - totalSubsidy)
  const netMax = Math.max(0, maxPrice - totalSubsidy)
  const estimatedMonthlySavings = Math.round(spec.unitsPerMonth * 6.5)
  const estimatedAnnualSavings = estimatedMonthlySavings * 12

  async function onLeadSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())
    if (String(data.company || "").trim()) {
      form.reset()
      setLeadStatus("sent")
      setLeadMessage("Thank you. Your solar quote request has been sent to ZeroEB.")
      return
    }
    const name = String(data.name || "").trim()
    const phone = String(data.phone || "").trim()
    if (name.length < 2 || phone.replace(/\D/g, "").length < 10) {
      setLeadStatus("error")
      setLeadMessage("Please enter your name and a valid 10-digit phone number.")
      return
    }

    setLeadStatus("sending")
    setLeadMessage("Sending your quote request…")

    const payload: Record<string, string | boolean> = {
      _subject: `New ZeroEB ${spec.kw} kW Calculator Lead from ${name}`,
      _template: "table",
      _captcha: "false",
      name,
      phone,
      source: "solar-calculator",
      whatsapp_opt_in: data.whatsapp_opt_in === "yes",
      area: areaLabel,
      bi_monthly_eb_bill: formatInr(biMonthlyBill),
      recommended_kw: `${spec.kw} kW`,
      roof_type: roofType === "concrete" ? "Concrete terrace" : "Metal sheet roof",
      estimated_subsidy: formatInr(totalSubsidy),
      estimated_net_cost: `${formatInr(netMin)} – ${formatInr(netMax)}`,
      source_page: typeof window !== "undefined" ? window.location.pathname : "",
    }
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search)
      const utmSource = params.get("utm_source")
      const utmCampaign = params.get("utm_campaign")
      if (utmSource) payload.utm_source = utmSource.slice(0, 100)
      if (utmCampaign) payload.utm_campaign = utmCampaign.slice(0, 100)
    }

    try {
      let delivered = false
      if (site.crmIntakeUrl) {
        try {
          const crmResp = await fetch(site.crmIntakeUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
          })
          if (crmResp.ok) delivered = true
        } catch {
          // Fall back to FormSubmit email delivery below if CRM is unreachable
        }
      }
      if (!delivered) {
        const response = await fetch(`https://formsubmit.co/ajax/${site.email}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(payload),
        })
        if (!response.ok) throw new Error("Unable to send right now.")
      }

      if (typeof window !== "undefined") {
        const w = window as TrackingWindow
        w.fbq?.("track", "Lead", {
          content_name: `${spec.kw} kW Solar Calculator`,
          content_category: areaLabel,
          value: netMin,
          currency: "INR",
        })
        w.gtag?.("event", "generate_lead", {
          event_category: "solar-calculator",
          currency: "INR",
          value: netMin,
        })
      }

      form.reset()
      setLeadStatus("sent")
      setLeadMessage(
        `Thank you, ${name}! Our ${areaLabel} solar engineer will call you shortly with your exact ${spec.kw} kW & ${formatInr(totalSubsidy)} subsidy plan.`,
      )
    } catch (error) {
      setLeadStatus("error")
      setLeadMessage(
        `${error instanceof Error ? error.message : "Unable to send right now."} Please call ${phoneDisplay}.`,
      )
    }
  }

  return (
    <div className="border border-line bg-white p-6 md:p-8">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="text-[0.72rem] font-bold tracking-[0.16em] text-green uppercase">
            {areaLabel} Solar &amp; Subsidy Calculator
          </p>
          <h3 className="mt-2 font-serif text-2xl text-navy md:text-3xl">
            Estimate your system size &amp; PM Surya Ghar subsidy.
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Based on typical TNPDCL (TANGEDCO) bi-monthly domestic electricity bills and ~4 units/kW/day Chennai generation.
          </p>

          <div className="mt-6">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor="eb-bill-range" className="text-sm font-semibold text-navy">
                Bi-monthly EB bill (2 months)
              </label>
              <span className="font-serif text-2xl text-navy">{formatInr(biMonthlyBill)}</span>
            </div>
            <input
              id="eb-bill-range"
              type="range"
              min={1500}
              max={25000}
              step={500}
              value={biMonthlyBill}
              onChange={(e) => {
                setBiMonthlyBill(Number(e.target.value))
                setManualKw(null)
              }}
              className="mt-3 w-full accent-green"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              {[2500, 4500, 7500, 12000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setBiMonthlyBill(preset)
                    setManualKw(null)
                  }}
                  className={`border px-2.5 py-1 text-xs font-semibold transition-colors ${
                    biMonthlyBill === preset && manualKw === null
                      ? "border-navy bg-navy text-white"
                      : "border-line bg-cream text-navy hover:border-navy"
                  }`}
                >
                  {formatInr(preset)}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold text-navy">Or pick a system capacity</p>
            <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {SYSTEMS.map((item) => (
                <button
                  key={item.kw}
                  type="button"
                  onClick={() => setManualKw(item.kw)}
                  className={`border py-2 text-sm font-semibold transition-colors ${
                    selectedKw === item.kw
                      ? "border-navy bg-navy text-white"
                      : "border-line bg-white text-navy hover:border-navy"
                  }`}
                >
                  {item.kw} kW
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-semibold text-navy">Roof type</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setRoofType("concrete")}
                className={`border px-3 py-2 text-sm font-semibold transition-colors ${
                  roofType === "concrete"
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-navy hover:border-navy"
                }`}
              >
                Concrete terrace
              </button>
              <button
                type="button"
                onClick={() => setRoofType("sheet")}
                className={`border px-3 py-2 text-sm font-semibold transition-colors ${
                  roofType === "sheet"
                    ? "border-navy bg-navy text-white"
                    : "border-line bg-white text-navy hover:border-navy"
                }`}
              >
                Metal sheet roof
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between bg-cream p-6">
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-4">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-green uppercase">Recommended Plant</p>
                <p className="mt-1 font-serif text-4xl text-navy">{spec.kw} kW Grid-Tied</p>
              </div>
              <p className="text-xs font-semibold text-muted-foreground">Space: {spec.roofSqFt}</p>
            </div>

            <dl className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Estimated monthly solar units</dt>
                <dd className="font-semibold text-navy">~{spec.unitsPerMonth} units / mo</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Indicative plant cost (incl. GST)</dt>
                <dd className="font-semibold text-navy">
                  {formatInr(minPrice)} – {formatInr(maxPrice)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">PM Surya Ghar central subsidy (DCR)</dt>
                <dd className="font-semibold text-green">− {formatInr(spec.centralSubsidy)}</dd>
              </div>
              {spec.stateSubsidy > 0 ? (
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-muted-foreground">TN State Govt subsidy</dt>
                  <dd className="font-semibold text-green">− {formatInr(spec.stateSubsidy)}</dd>
                </div>
              ) : null}
              <div className="flex items-center justify-between gap-4">
                <dt className="font-semibold text-navy">Total Govt subsidy</dt>
                <dd className="font-bold text-green">− {formatInr(totalSubsidy)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-line pt-3">
                <dt className="font-semibold text-navy">Indicative net cost after subsidy</dt>
                <dd className="font-serif text-2xl font-semibold text-navy">
                  {formatInr(netMin)} – {formatInr(netMax)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-muted-foreground">Estimated annual EB bill savings</dt>
                <dd className="font-semibold text-green">~{formatInr(estimatedAnnualSavings)} / yr</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 space-y-3 border-t border-line pt-4">
            <form onSubmit={onLeadSubmit} className="space-y-3">
              <input
                type="text"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                className="absolute -left-[9999px] h-0 w-0 opacity-0"
                aria-hidden="true"
              />
              <p className="text-sm font-semibold text-navy">
                Get your exact {spec.kw} kW quote &amp; {formatInr(totalSubsidy)} subsidy check:
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name *"
                  aria-label="Your Name"
                  className="h-11 w-full rounded-sm border border-input bg-white px-3 text-base text-ink md:text-sm"
                />
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="10-digit Phone / WhatsApp *"
                  aria-label="Phone Number"
                  className="h-11 w-full rounded-sm border border-input bg-white px-3 text-base text-ink md:text-sm"
                />
              </div>
              <label className="flex items-start gap-2.5 text-xs leading-snug text-ink">
                <input
                  type="checkbox"
                  name="whatsapp_opt_in"
                  value="yes"
                  defaultChecked
                  className="mt-0.5 size-4 accent-green"
                />
                <span>Send {spec.kw} kW quote &amp; subsidy details on WhatsApp</span>
              </label>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={leadStatus === "sending"}
                  className="inline-flex h-11 cursor-pointer items-center bg-navy px-5 text-sm font-semibold text-white transition-colors hover:bg-green disabled:opacity-60"
                >
                  {leadStatus === "sending" ? "Sending…" : `Get Free ${spec.kw} kW Quote`}
                </button>
                <a
                  href={`tel:${phoneTel}`}
                  className="inline-flex h-11 items-center border border-[#b8c4d0] bg-white px-4 text-sm font-semibold text-navy hover:border-navy"
                >
                  Call {phoneDisplay}
                </a>
              </div>
              {leadMessage ? (
                <p
                  role="status"
                  className={
                    leadStatus === "error"
                      ? "text-sm font-medium text-destructive"
                      : leadStatus === "sent"
                        ? "text-sm font-medium text-green"
                        : "text-sm text-muted-foreground"
                  }
                >
                  {leadMessage}
                </p>
              ) : null}
            </form>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
              <span>
                Indicative {areaLabel} estimates only. Final sizing confirmed after free terrace inspection.
              </span>
              <Link href={quoteHref} className="font-semibold text-navy underline hover:text-green">
                Full quote form →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
