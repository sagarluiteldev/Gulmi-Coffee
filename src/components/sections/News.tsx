import { ArrowRight, ChevronRight } from "lucide-react";
import Image from "next/image";
import { stories } from "@/data/site";

export function News() {
  return (
    <section className="news-section" id="events" aria-labelledby="news-title">
      <div className="section-heading-row">
        <div>
          <p className="section-eyebrow" data-reveal>
            Latest News
          </p>
          <h2 className="sr-only" id="news-title">
            Latest stories from Gulmi Coffee
          </h2>
        </div>
        <a className="view-all" href="#top">
          Read All
          <ChevronRight size={14} />
        </a>
      </div>
      <p className="news-section__intro" data-reveal>
        Follow harvest updates, cupping notes, buyer visits, and field stories
        from the farms and roasting room behind Gulmi Coffee.
      </p>
      <div className="story-list">
        {stories.map((story) => (
          <article className="story-row" key={story.title} data-reveal>
            <Image
              src={story.image}
              alt={story.imageAlt}
              width={490}
              height={330}
              sizes="(max-width: 760px) calc(100vw - 28px), 245px"
            />
            <div>
              <h3>{story.title}</h3>
              <p>{story.summary}</p>
              <a className="button button--primary story-row__button" href="#top">
                Read More
                <ArrowRight size={14} />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
