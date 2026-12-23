import Link from "next/link"
import { systemPackages } from "@/lib/site"

export function PackageTable({ areaName = "Chennai" }: { areaName?: string }) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {systemPackages.map((pkg) => (
        <article
          key={pkg.kw}
          className="flex flex-col justify-between border border-line bg-white p-6"
        >
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="font-serif text-3xl text-navy">{pkg.kw}</h3>
              <span className="bg-cream px-2.5 py-1 text-xs font-bold text-green">
                Subsidy {pkg.subsidy}
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">{pkg.idealFor}</p>
            <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-sm">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">2-month EB bill</dt>
                <dd className="font-semibold text-navy">{pkg.billRange}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Generation</dt>
                <dd className="font-semibold text-navy">{pkg.unitsPerMonth}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Roof needed</dt>
                <dd className="font-semibold text-navy">{pkg.roofArea}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Before subsidy</dt>
                <dd className="font-semibold text-navy">{pkg.beforeSubsidy}</dd>
              </div>
              <div className="flex justify-between gap-3 border-t border-line pt-2.5">
                <dt className="font-semibold text-navy">Net after subsidy*</dt>
                <dd className="font-bold text-green">{pkg.netCost}</dd>
              </div>
            </dl>
          </div>
          <Link
            href="/quote"
            className="mt-6 inline-flex h-10 items-center justify-center border border-navy px-4 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
          >
            Get {pkg.kw} quote in {areaName}
          </Link>
        </article>
      ))}
    </div>
  )
}
