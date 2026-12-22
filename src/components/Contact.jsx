import KathmanduMap from './KathmanduMap.jsx';
import { A, H2, MAPS_URL, Page, PhoneIcon, WA, WaIcon } from './layout.jsx';

export default function ContactPage() {
  return (
    <Page
      current="contact"
      title="Contact and visit the counter"
      intro="Come to the counter on New Road, call, or message us on WhatsApp. We answer questions about rates, weights and availability."
    >
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <H2>Address</H2>
          <address className="not-italic text-[1.05rem] leading-relaxed text-silver/85">
            <b className="text-gold font-medium">Diamond Palace Pvt. Ltd.</b><br />
            5th Floor, Sasa Complex<br />
            New Road, Kathmandu 44600<br />
            Nepal
          </address>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-gold border-b border-gold/40 hover:border-gold">Open in Google Maps</a>

          <H2>Opening hours</H2>
          <table className="text-[0.98rem] text-silver/85">
            <tbody>
              <tr><th scope="row" className="pr-6 py-1 text-left font-normal text-silver/60">Sunday to Friday</th><td className="tnum">10:30 to 18:00 (Nepal time)</td></tr>
              <tr><th scope="row" className="pr-6 py-1 text-left font-normal text-silver/60">Saturday</th><td>Closed</td></tr>
              <tr><th scope="row" className="pr-6 py-1 text-left font-normal text-silver/60">Public holidays</th><td>Closed</td></tr>
            </tbody>
          </table>

          <H2>Phone, WhatsApp and email</H2>
          <ul className="space-y-2.5 text-[0.98rem] text-silver/85">
            <li>Counter: <a href="tel:+97715915052" className="tnum text-silverhi hover:text-gold">01-5915052</a></li>
            <li>Mobile and WhatsApp: <a href="tel:+9779805617932" className="tnum text-silverhi hover:text-gold">+977 9805617932</a></li>
            <li>Email: <a href="mailto:dppl2080@gmail.com" className="text-silverhi hover:text-gold break-all">dppl2080@gmail.com</a></li>
          </ul>
          <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            <a href="tel:+97715915052" className="btn-gold inline-flex items-center justify-center gap-2"><PhoneIcon /> Call the counter</a>
            <a href={WA('Hello Diamond Palace Pvt. Ltd., I have an enquiry.')} target="_blank" rel="noopener noreferrer" className="btn-wa"><WaIcon /> WhatsApp us</a>
          </div>
        </div>
        <div className="border border-gold/30 rounded-2xl overflow-hidden min-h-[360px] md:min-h-full relative bg-[#0A0E15]">
          <KathmanduMap className="absolute inset-0 w-full h-full" />
        </div>
      </div>

      <H2>Before you visit</H2>
      <ul className="mt-2 space-y-3 max-w-3xl text-[0.98rem] leading-relaxed text-silver/80 list-disc pl-5">
        <li>Check <A href="/rates">today’s rate</A>. The rate applied to a purchase is the one confirmed at the counter at the time of sale.</li>
        <li>For a written price in advance, use the <A href="/quotation">quotation form</A>. It asks for an ID number (National ID, citizenship, PAN or licence; PAN for businesses) and contact details so the quotation can be prepared in your name.</li>
        <li>Selling back? Bring the metal and the original invoice.</li>
        <li>Raw gold is supplied to businesses only. Bring your business PAN, and call the counter first so the quantity can be arranged. The same goes for larger silver orders.</li>
      </ul>
    </Page>
  );
}
