import { RawGold, SilverShelf } from './bullion.jsx';
import { Page } from './layout.jsx';

export default function ProductsPage() {
  return (
    <Page
      current="products"
      title="Silver bullion, and raw gold for business"
      intro="999 fine silver bars, coins and grains, sold by weight at the day’s published rate from our counter on New Road, Kathmandu. Raw gold is available to business customers only."
    >
      <SilverShelf />
      <RawGold />
      <div className="mt-14 frame p-6 sm:p-8 flex flex-col md:flex-row md:items-center gap-6">
        <div className="flex-1">
          <h2 className="font-display text-silverhi text-[clamp(1.2rem,2.6vw,1.5rem)]">Need a written price?</h2>
          <p className="mt-2 text-[0.98rem] leading-relaxed text-silver/80 max-w-2xl">
            Choose your bars or coins online and see the itemised price at today’s rate, with the making charge on its own
            line. The quotation is sent to us as a PDF on WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a href="/quotation" className="btn-gold">Request a quotation</a>
          <a href="/rates" className="btn-line">Today’s rate</a>
        </div>
      </div>
    </Page>
  );
}
