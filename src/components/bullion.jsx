import { WA, WaIcon } from './layout.jsx';

export const IMG = {
  silverBar: { src: '/images/bar-fine-999-v2.webp', w: 501, h: 960 },
  coin: { src: '/images/coin-silver-lakshmi-ganesh.webp', w: 640, h: 640 },
  grains: { src: '/images/grains-v3.webp', w: 376, h: 640 },
};

// Bars stand at heights that grow with their weight, so the shelf itself shows
// the difference between 100 g and a kilo.
const SILVER_SHELF = [
  { name: '100 gram silver bar', img: IMG.silverBar, h: '52%', alt: 'Diamond Palace Pvt. Ltd. 100 gram 999 fine silver bar',
    note: 'The usual first bar: easy to keep, easy to gift.',
    msg: 'Hello Diamond Palace Pvt. Ltd., I would like to enquire about a 100 gram Silver Bar (999). Please share today\u2019s price.' },
  { name: '500 gram silver bar', img: IMG.silverBar, h: '74%', alt: 'Diamond Palace Pvt. Ltd. 500 gram 999 fine silver bar',
    note: 'More metal for a smaller making charge per gram.',
    msg: 'Hello Diamond Palace Pvt. Ltd., I would like to enquire about a 500 gram Silver Bar (999). Please share today\u2019s price.' },
  { name: '1000 gram silver bar', img: IMG.silverBar, h: '96%', alt: 'Diamond Palace Pvt. Ltd. 1000 gram 999 fine silver bar',
    note: 'The lowest making charge per gram we offer.',
    msg: 'Hello Diamond Palace Pvt. Ltd., I would like to enquire about a 1000 gram Silver Bar (999). Please share today\u2019s price.' },
  { name: 'Silver coins', img: IMG.coin, h: '50%', alt: 'Diamond Palace Pvt. Ltd. Lakshmi Ganesh silver coin, 999 fine silver',
    note: '5, 10, 20 and 50 gram, including the Lakshmi Ganesh coin minted for Dhanteras.',
    msg: 'Hello Diamond Palace Pvt. Ltd., I would like to enquire about Silver Coins (999). Please share today\u2019s price and available weights.' },
  { name: 'Silver grains', img: IMG.grains, h: '60%', alt: 'Diamond Palace Pvt. Ltd. 999 fine silver grains',
    note: 'Loose fine silver sold to the gram, for jewellers and businesses.',
    msg: 'Hello Diamond Palace Pvt. Ltd., I would like to enquire about Silver Grains (999). Please share today\u2019s price.' },
];

export function SilverShelf() {
  return (
    <div id="silver" >
      <div className="max-w-2xl">
        <h2 className="engraved font-display text-silverhi text-[clamp(1.9rem,4.4vw,3rem)]">999 fine silver</h2>
        <p className="prose-justify mt-4 text-[0.98rem] leading-relaxed text-silver/80">
          Bars from 100 grams to a kilo, coins and loose grains, all 99.9% pure. Silver is sold by weight at the day’s rate
          with a minimal making charge, smaller per gram on larger bars.
        </p>
      </div>
      <ul className="shelf mt-10">
        {SILVER_SHELF.map((it) => (
          <li key={it.name} className="shelf-item text-center">
            <div className="shelf-stage">
              <img src={it.img.src} alt={it.alt} width={it.img.w} height={it.img.h} loading="lazy" decoding="async" style={{ height: it.h }} />
            </div>
            <h3 className="mt-4 font-display text-silverhi text-[1.05rem] leading-snug">{it.name}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-silver/65">{it.note}</p>
            <a href={WA(it.msg)} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-gold border-b border-gold/40 pb-0.5 transition-colors hover:text-gold-light">Enquire on WhatsApp</a>
          </li>
        ))}
      </ul>
      <p className="mt-10 max-w-3xl text-sm leading-relaxed text-silver/55">
        Pictures show the style of each piece; the stamping, finish and packaging of what is at the counter can differ.
        Weight and fineness are exactly as stated and are checked on the scale in front of you before you pay.
      </p>
    </div>
  );
}

/* Raw gold is supplied to businesses only. The quotation form enforces the
   same rule: Raw Gold is offered only when the customer type is Business. */
export function RawGold() {
  return (
    <div id="raw-gold" className="raw-gold mt-20 lg:mt-24">
      <div>
        <p className="raw-gold-tag">Business customers only</p>
        <h2 className="engraved mt-4 font-display text-silverhi text-[clamp(1.7rem,3.8vw,2.6rem)]">Raw gold for the trade</h2>
        <p className="prose-justify mt-5 max-w-xl text-[0.98rem] leading-relaxed text-silver/80">
          We supply raw gold to registered businesses that work the metal: jewellers, goldsmiths and manufacturers.
          It is not sold to personal customers. You buy it by the gram at the day’s published 999.9 gold rate, and the
          making charge is a separate line on the quotation and the invoice.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="/quotation" className="btn-gold">Get a business quotation</a>
          <a href={WA('Hello Diamond Palace Pvt. Ltd., I would like to enquire about raw gold for my business.')} target="_blank" rel="noopener noreferrer" className="btn-wa"><WaIcon /> Ask on WhatsApp</a>
        </div>
      </div>
      <dl className="raw-gold-facts">
        <div><dt>Who can buy</dt><dd>Registered businesses with a PAN</dd></div>
        <div><dt>Sold by</dt><dd>The gram</dd></div>
        <div><dt>Priced at</dt><dd>The day’s gold rate, plus making charge</dd></div>
        <div><dt>Quantity</dt><dd>Confirmed with the counter on 01-5915052</dd></div>
      </dl>
    </div>
  );
}
