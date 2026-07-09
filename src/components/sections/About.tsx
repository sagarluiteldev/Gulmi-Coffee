import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionEyebrow } from "@/components/ui/SectionEyebrow";

export function About() {
  return (
    <section className="about-section" id="green-coffee" aria-labelledby="about-title">
      <div className="about-section__image" data-reveal>
        <Image
          src="/images/gulmi-hills.jpg"
          alt="Terraced green hills where coffee grows in Nepal"
          fill
          sizes="(max-width: 980px) calc(100vw - 40px), 510px"
        />
      </div>
      <div className="about-section__content">
        <SectionEyebrow>About Us</SectionEyebrow>
        <h2 id="about-title" data-reveal>
          We Travel The Hills Of Nepal In Search Of The Best Coffee For You
        </h2>
        <p data-reveal>
          Gulmi Coffee works with hill farmers, careful processors, and
          small-batch roasters to bring Nepal&apos;s best Arabica lots to cafes,
          green coffee buyers, hotels, and specialty coffee programs.
        </p>
        <ButtonLink href="#operations" data-reveal>
          Read More
          <ArrowRight size={15} />
        </ButtonLink>
      </div>
    </section>
  );
}
