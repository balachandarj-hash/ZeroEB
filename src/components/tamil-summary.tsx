import Link from "next/link"
import { site } from "@/lib/site"

export function TamilSummary({ areaName = "சென்னை & மடிப்பாக்கம்" }: { areaName?: string }) {
  return (
    <div className="border border-line bg-white p-6 md:p-8" lang="ta">
      <p className="text-[0.72rem] font-bold tracking-[0.16em] text-green uppercase">
        தமிழ் தகவல் · Tamil Summary
      </p>
      <h2 className="mt-2 font-serif text-2xl text-navy md:text-3xl">
        {areaName} வீடுகளுக்கான ஆன்-கிரிட் சோலார் (On-Grid Rooftop Solar)
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-[#3c4d5c] md:text-base">
        Zero EB (மடிப்பாக்கம், மேடவாக்கம் மெயின் ரோடு — குமரன் தியேட்டர் எதிரில்) வீடுகளுக்கான ஆன்-கிரிட் சோலார் அமைப்பை முதல் மொட்டை மாடி ஆய்வு முதல் TANGEDCO நெட் மீட்டர் இணைப்பு வரை முழுமையாக செய்து தருகிறது.
      </p>
      <ul className="mt-4 grid gap-2.5 text-sm text-ink md:grid-cols-2">
        <li>• இலவச மொட்டை மாடி ஆய்வு மற்றும் மின்சார பில் கணக்கீடு</li>
        <li>• PM Surya Ghar திட்டத்தில் ₹78,000 வரை மத்திய அரசு மானியம் (DCR பேனல்கள்)</li>
        <li>• TANGEDCO / TNPDCL நெட் மீட்டர் (Net Metering) முழு வழிகாட்டுதல்</li>
        <li>• 2 kW, 3 kW, 5 kW+ வீட்டு சோலார் பிளான்ட்கள் &amp; பேனல் சுத்தம் (AMC)</li>
      </ul>
      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href="/quote"
          className="inline-flex h-10 items-center bg-navy px-4 text-sm font-semibold text-white hover:bg-green"
        >
          இலவச ஆலோசனை பெற (Free Quote)
        </Link>
        <a
          href={`tel:${site.phones[0].tel}`}
          className="inline-flex h-10 items-center border border-[#b8c4d0] px-4 text-sm font-semibold text-navy hover:border-navy"
        >
          அழைக்க: {site.phones[0].display}
        </a>
      </div>
    </div>
  )
}
