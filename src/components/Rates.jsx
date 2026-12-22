import { useState } from 'react';
import { A, H2, P, Page } from './layout.jsx';
import PriceCard from './PriceCard.jsx';

/* The daily record. The middleware (functions/_middleware.js) writes the table
   into this slot before the page is sent, so search engines read it too; React
   keeps whatever is already there. The note below is what the slot holds until
   the first day is recorded. */
const NO_RECORD = '<p class="mt-4 text-[0.95rem] text-silver/65">The daily record starts from the first rate published after this page went live, and grows by one row each trading day.</p>';
const recordHtml = () => (typeof document !== 'undefined' && document.getElementById('history-slot')?.innerHTML) || NO_RECORD;

export default function RatesPage() {
  const [record] = useState(recordHtml);
  return (
    <Page
      current="rates"
      title="Today’s gold and silver price in Nepal"
      intro="The day’s selling and buying rates for 999.9 gold and 999 fine silver, per tola and per 10 grams, with a record of past days."
    >
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
        <div className="w-full max-w-[560px] mx-auto lg:mx-0"><PriceCard /></div>
        <div>
          <H2>Reading the rate board</H2>
          <P>
            <b className="text-silverhi font-medium">Sale</b> is the rate at which you buy; <b className="text-silverhi font-medium">purchase</b> is
            the rate at which metal is bought back from you. Each is given per tola (11.6638 grams) and per 10 grams. The rates
            are for the metal by weight; a making charge is added per bar or coin.
          </P>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="/quotation" className="btn-gold">Request a quotation</a>
            <a href="/products" className="btn-line">See the bullion</a>
          </div>
        </div>
      </div>

      <H2 id="history">Daily record</H2>
      <div id="history-slot" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: record }} />

      <H2>Where the rate comes from</H2>
      <P>
        Each morning the Kathmandu Gold and Silver Dealers’ Association publishes the reference rate for the Kathmandu market,
        and dealers across the valley price from it. We take our rates from that publication, with the Federation of Nepal
        Gold and Silver Dealers’ Association as the second source when the first is unavailable. The source is named on the
        rate board. If no rate has been published yet today, the board says so instead of showing yesterday’s figures.
      </P>

      <H2>What moves the price</H2>
      <P>
        Nepal’s rate follows the international price of gold and silver, converted into rupees, with import duties and costs
        added. A change in the world price or in the exchange rate shows up in the next morning’s rate. Our{' '}
        <A href="/articles/understanding-silver-prices-in-nepal">guide to how silver is priced in Nepal</A> and{' '}
        <A href="/articles/how-to-buy-gold-in-nepal">how to buy gold without being overcharged</A> explain this in more detail.
      </P>
    </Page>
  );
}
