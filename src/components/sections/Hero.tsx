"use client";

import { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";

const mockups = [
  {
    id: "black",
    src: "/images/mockup-black.png",
    label: "Dark Roast Arabica",
    desc: "Robust flavor profile with tasting notes of dark chocolate, brown sugar, and a full body.",
  },
  {
    id: "white",
    src: "/images/mockup-white.png",
    label: "Honey Process Specialty",
    desc: "Sweet and balanced cup with notes of red apple, honey sweetness, and complex fruit acidity.",
  },
  {
    id: "gold",
    src: "/images/mockup-gold.png",
    label: "Premium Varietal Selection",
    desc: "Light, bright cup showcasing orange blossom aroma, stone fruit complexity, and a clean finish.",
  },
  {
    id: "red",
    src: "/images/mockup-red.png",
    label: "Single-Origin Honey",
    desc: "Rich, floral cup featuring raspberry notes, high sweetness, and a smooth sugarcane finish.",
  },
];

// Duplicate items to ensure smooth infinite loop
const slideItems = [...mockups, ...mockups, ...mockups, ...mockups, ...mockups];
const START_INDEX = 8; // Center of the duplicated list

export function Hero() {
  const [index, setIndex] = useState(START_INDEX);
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    const nextSlide = () => {
      setIsTransitioning(true);
      setIndex((prev) => prev + 1);
    };

    const interval = setInterval(nextSlide, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleTransitionEnd = (e: React.TransitionEvent) => {
    // Only handle transition end for the track element itself, not its children
    if (e.target !== e.currentTarget) return;

    // When we slide past the 4th item of the current loop, reset index to the equivalent middle index without transition
    if (index >= START_INDEX + mockups.length) {
      setIsTransitioning(false);
      setIndex(START_INDEX + (index % mockups.length));
    }
  };

  const activeMockup = mockups[index % mockups.length];

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-carousel">
        <div
          className="hero-carousel__track"
          onTransitionEnd={handleTransitionEnd}
          style={{
            transform: `translateX(calc(-${index} * var(--slide-width) + 50vw - var(--slide-width) / 2))`,
            transition: isTransitioning ? "transform 1.0s cubic-bezier(0.25, 1, 0.5, 1)" : "none",
          }}
        >
          {slideItems.map((item, idx) => {
            const isActive = idx % mockups.length === index % mockups.length;
            return (
              <div
                key={`${item.id}-${idx}`}
                className={`hero-carousel__slide ${isActive ? "hero-carousel__slide--active" : ""}`}
              >
                <div className="hero-carousel__image-wrapper">
                  <Image
                    src={item.src}
                    alt={item.label}
                    fill
                    priority={idx >= START_INDEX && idx < START_INDEX + 4}
                    sizes="(max-width: 768px) 92vw, 33vw"
                    className="hero-carousel__image"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="hero-content-panel">
        <span className="hero-kicker">Specialty Grade Arabica</span>
        <h1 className="hero-title" id="hero-title">{activeMockup.label}</h1>
        <p className="hero-description">{activeMockup.desc}</p>
        <ButtonLink href="#origins" className="hero-cta">
          Shop Wholesale
          <ArrowRight size={16} />
        </ButtonLink>
      </div>
    </section>
  );
}
