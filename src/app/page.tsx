import { About } from "@/components/sections/About";
import { Hero } from "@/components/sections/Hero";
import { News } from "@/components/sections/News";
import { Operations } from "@/components/sections/Operations";
import { PartnerCta } from "@/components/sections/PartnerCta";
import { ShopBy } from "@/components/sections/ShopBy";

export default function Home() {
  return (
    <main>
      <Hero />
      <ShopBy />
      <About />
      <News />
      <PartnerCta />
      <Operations />
    </main>
  );
}
