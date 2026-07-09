import { PhoneCall } from "lucide-react";
import Image from "next/image";

export function PartnerCta() {
  return (
    <section className="partner-cta" id="buyers" aria-labelledby="partner-title" data-reveal>
      <Image
        src="/images/partner-coffee.jpg"
        alt="A cup of coffee surrounded by roasted beans"
        fill
        sizes="(max-width: 760px) calc(100vw - 28px), 1060px"
      />
      <div className="partner-cta__overlay" />
      <div className="partner-cta__content">
        <h2 id="partner-title">Partner with Gulmi Coffee</h2>
        <div className="partner-cta__rule" />
        <p>
          Source green coffee, private-label roasts, and cafe-ready specialty
          beans from one of Nepal&apos;s most promising hill-grown coffee origins.
        </p>
        <a className="button button--primary" href="tel:+9779800000000">
          <PhoneCall size={16} />
          Call Us Now
        </a>
      </div>
    </section>
  );
}
