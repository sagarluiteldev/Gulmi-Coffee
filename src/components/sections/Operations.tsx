import { Factory, Handshake, Leaf, ShieldCheck } from "lucide-react";

const operations = [
  {
    title: "Farm Partnerships",
    copy: "Direct relationships with Gulmi producers and seasonal lot selection.",
    icon: Handshake,
  },
  {
    title: "Clean Processing",
    copy: "Washed and honey processes dialed for clarity, sweetness, and shelf stability.",
    icon: Leaf,
  },
  {
    title: "Roast Control",
    copy: "Sample roasting, production curves, and wholesale profiles for cafes.",
    icon: Factory,
  },
  {
    title: "Buyer Assurance",
    copy: "Traceable lots, consistent packing, and responsive support for partners.",
    icon: ShieldCheck,
  },
];

export function Operations() {
  return (
    <section className="operations-section" id="operations" aria-labelledby="operations-title">
      <div className="operations-section__heading">
        <p className="section-eyebrow" data-reveal>
          Operations
        </p>
        <h2 id="operations-title" data-reveal>
          Built For Specialty Coffee Buyers
        </h2>
      </div>
      <div className="operations-grid" data-stagger>
        {operations.map((item) => {
          const Icon = item.icon;
          return (
            <article className="operation-item" key={item.title} data-stagger-item>
              <Icon size={30} />
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
