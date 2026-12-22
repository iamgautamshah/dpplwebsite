import { IMG } from './bullion.jsx';
import { A, H2, P, Page } from './layout.jsx';

export default function AboutPage() {
  return (
    <Page
      current="about"
      title="About Diamond Palace Pvt. Ltd."
      intro="A bullion counter on New Road, Kathmandu. We sell fine silver by weight, supply raw gold to businesses, publish the day’s rates, and buy back what we sell."
    >
      <div className="grid md:grid-cols-[1fr_auto] gap-10 items-start">
        <div>
          <H2>Who we are</H2>
          <P>
            Diamond Palace Pvt. Ltd. was established in 2080 B.S. and trades from the 5th floor of Sasa Complex on New Road,
            the street where Kathmandu has bought and sold precious metal for generations. We began with 999 fine silver:
            bars of 100 grams, 500 grams and a kilo, coins, and loose grains for jewellers and manufacturers. We now also supply
            raw gold, to businesses only.
          </P>
          <P>
            We are a bullion dealer rather than a jeweller. What we sell is metal of a stated weight and fineness, priced from
            the day’s published rate. That keeps the price easy to check, and it is why we can buy the same metal back.
          </P>
        </div>
        <img src="/images/logo-gold-square.webp" alt="Diamond Palace Pvt. Ltd. seal, established 2080 B.S., Kathmandu" width="512" height="512" loading="lazy" decoding="async" className="w-44 md:w-56 rounded-3xl mx-auto" />
      </div>

      <H2>What we sell</H2>
      <div className="mt-6 grid sm:grid-cols-2 gap-6">
        <div className="frame p-6 flex gap-5 items-center">
          <img src={IMG.silverBar.src} alt="999 fine silver bar" width={IMG.silverBar.w} height={IMG.silverBar.h} loading="lazy" className="h-28 w-auto drop-shadow-[0_12px_18px_rgba(0,0,0,0.5)]" />
          <div>
            <h3 className="font-display text-silverhi text-lg">Silver</h3>
            <p className="mt-2 text-sm leading-relaxed text-silver/75">999 fine bars of 100 grams, 500 grams and 1000 grams, coins of 5 to 50 grams, and grains sold to the gram.</p>
          </div>
        </div>
        <div className="frame p-6 flex items-center">
          <div>
            <h3 className="font-display text-silverhi text-lg">Raw gold</h3>
            <p className="mt-1 text-sm text-gold">Business customers only</p>
            <p className="mt-2 text-sm leading-relaxed text-silver/75">Sold by the gram to jewellers, goldsmiths, manufacturers and other registered businesses. We do not sell gold to personal customers.</p>
          </div>
        </div>
      </div>

      <H2>How buying from us works</H2>
      <ol className="mt-5 space-y-4 max-w-3xl">
        {[
          ['Check the day’s rate.', <>The sale and purchase rates for gold and silver are published each morning. You can see them on our <A href="/rates">rate page</A>, or ask the counter on WhatsApp.</>],
          ['Ask for a quotation if you want it in writing.', <>The <A href="/quotation">online quotation form</A> itemises the metal, the making charge and any fee, and sends it to us as a PDF on WhatsApp.</>],
          ['Your piece is weighed in front of you.', 'Every bar, coin and gram of grain is weighed on calibrated scales at the counter before you pay.'],
          ['You pay the rate by weight plus the making charge.', 'Silver bars and coins carry a small making charge, and raw gold has its own. It is always shown as a separate line.'],
          ['You receive a full VAT invoice.', 'It records the weight, fineness, rate, making charge and date. Keep it: it is what makes the metal easy to sell back.'],
        ].map(([t, d], i) => (
          <li key={i} className="flex gap-4">
            <span className="shrink-0 w-8 h-8 rounded-full border border-gold/50 text-gold flex items-center justify-center text-sm tnum">{i + 1}</span>
            <div className="pt-1">
              <p className="text-silverhi font-medium">{t}</p>
              <p className="mt-1 text-[0.95rem] leading-relaxed text-silver/75">{d}</p>
            </div>
          </li>
        ))}
      </ol>

      <H2>Selling back to us</H2>
      <P>
        We buy back the bullion we have sold at the purchase rate published on the day you sell. Bring the metal and the
        original invoice. The piece is weighed and checked against the invoice, and payment is made at the counter. The
        making charge you paid when buying is not refunded, because what we buy back is the metal.
      </P>

      <H2>Where our rates come from</H2>
      <P>
        The rates we publish follow the Kathmandu bullion market reference set each morning by the Kathmandu Gold and
        Silver Dealers’ Association, with the Federation of Nepal Gold and Silver Dealers’ Association as the second
        source. One tola is 11.6638 grams. You can read more about how the rate is set in the <A href="/articles">journal</A>.
      </P>

      <div className="mt-12 flex flex-wrap gap-3">
        <a href="/contact" className="btn-gold">Visit the counter</a>
        <a href="/products" className="btn-line">See the bullion</a>
      </div>
    </Page>
  );
}
