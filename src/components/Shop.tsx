"use client";

import React, { useState, useEffect, useRef } from "react";
import { useCart } from "@/context/CartContext";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ProductData {
  id: string;
  title: string;
  boldWord: string;
  specs: string;
  description: string;
  price: number;
  bgVar: string;
  image: string;
  alt: string;
}

const shopProducts: ProductData[] = [
  {
    id: "silk-set",
    title: "Sunday",
    boldWord: "silk set",
    specs: "Washed silk · Peony · S–XL",
    description:
      "Pyjamas cut loose enough for a long lie-in and smart enough for the door when the pastries arrive.",
    price: 120,
    bgVar: "var(--color-6)",
    image:
      "https://images.unsplash.com/photo-1768696082668-411638a55476?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2lsayUyMHBhamFtYXN8ZW58MXwxfHx8MTc5MTIxMDU0MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80",
    alt: "A pink pyjama set with white piping on a hanger",
  },
  {
    id: "candle",
    title: "Slow hour",
    boldWord: "candle",
    specs: "Fig leaf · Linen · Smoke",
    description:
      "Poured in the house kitchen. Burns for sixty slow evenings, or one very long bath.",
    price: 38,
    bgVar: "var(--color-4)",
    image:
      "https://images.unsplash.com/photo-1611497402455-9848faa74cfc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2FuZGxlJTIwcGlua3xlbnwxfDF8fHwxNzkxMjEwNTQxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80",
    alt: "A lit candle in a glass beside pastel macarons on a windowsill",
  },
  {
    id: "planner",
    title: "Do-less",
    boldWord: "planner",
    specs: "Undated · Cloth bound",
    description:
      "One task per day and a whole page for lunch plans. Comes with a gold pen and no guilt.",
    price: 24,
    bgVar: "var(--color-7)",
    image:
      "https://images.unsplash.com/photo-1590708024614-4edd2104a840?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bm90ZWJvb2slMjBwZW4lMjBwaW5rJTIwZGVza3xlbnwxfDF8fHwxNzkxMjEwNTQxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80",
    alt: "A pink notebook and a gold pen among peonies on a white desk",
  },
  {
    id: "soak",
    title: "Petal",
    boldWord: "soak",
    specs: "Rose · Pink salt · 400 g",
    description:
      "Dried petals and pink salt for a bath that takes up the whole evening on purpose.",
    price: 28,
    bgVar: "var(--color-2)",
    image:
      "https://images.unsplash.com/photo-1785365801490-6ffde36bd1fe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmF0aCUyMHNhbHRzJTIwcGlua3xlbnwxfDF8fHwxNzkxMjEwNTQyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80",
    alt: "A bathtub of pink water scattered with dried flowers",
  },
];

export default function Shop() {
  const [addedId, setAddedId] = useState<string | null>(null);
  const { addToCart } = useCart();
  const sectionRef = useRef<HTMLElement>(null);

  const handleAdd = (product: ProductData) => {
    addToCart({
      id: product.id,
      title: `${product.title} ${product.boldWord}`,
      price: product.price,
      priceFormatted: `£${product.price}`,
      tagline: product.specs,
      details: product.description,
      category: "The Edit",
      image: product.image,
      bg: product.bgVar,
      alt: product.alt,
    });
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1800);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      () => {
        const shots = Array.from(
          section.querySelectorAll<HTMLElement>(".edit__shot")
        );
        const list = section.querySelector<HTMLElement>(".edit__list");
        if (shots.length === 0 || !list) return;

        section.setAttribute("data-staged", "");

        const timeline = gsap.timeline({
          scrollTrigger: {
            id: "edit",
            trigger: list,
            start: "top 30%",
            end: "bottom 70%",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });

        // Counter-sliding curtain-wipe reveal for shots 2, 3, and 4
        shots.slice(1).forEach((shot, i) => {
          const at = i * 1.5 + 0.4;
          const slide = shot.querySelector<HTMLElement>(".edit__slide");
          const hold = shot.querySelector<HTMLElement>(".edit__hold");
          const arch = shot.querySelector<HTMLElement>(".edit__arch");

          if (slide && hold && arch) {
            timeline
              .fromTo(
                slide,
                { y: 0, yPercent: 100 },
                { y: 0, yPercent: 0, duration: 1, ease: "power2.inOut" },
                at
              )
              .fromTo(
                hold,
                { y: 0, yPercent: -100 },
                { y: 0, yPercent: 0, duration: 1, ease: "power2.inOut" },
                at
              )
              .fromTo(
                arch,
                { scale: 1.12 },
                { scale: 1, duration: 1.3, ease: "power2.out" },
                at + 0.2
              );
          }
        });

        timeline.to({}, { duration: 0.4 });

        return () => {
          section.removeAttribute("data-staged");
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="edit"
      data-8b-section="edit"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      {/* Anchor bookmark for navbar navigation */}
      <div id="shop" style={{ position: "absolute", top: "-80px" }} />

      <div className="edit__head">
        <h2 className="m-text-2">
          The soft <b>edit</b>
        </h2>
        <p className="m-text-6">
          Things from the house you can take home, made in small runs with people
          we like.
        </p>
      </div>

      <div className="edit__body">
        {/* Sticky Arched Shot Stage (desktop sticky curtain-wipe, mobile 2x2 grid) */}
        <div
          className="edit__stage"
          data-8b-items=":scope > .edit__shot"
          data-8b-fixed="4"
        >
          {shopProducts.map((p, idx) => (
            <figure
              key={p.id}
              className="edit__shot"
              style={{
                // Explicit z-index ensuring clean stacking order
                zIndex: idx + 1,
              }}
            >
              <div
                className="edit__slide"
                style={{ backgroundColor: p.bgVar }}
              >
                <div className="edit__hold">
                  <div className="edit__arch m-arch">
                    <img
                      src={p.image}
                      alt={p.alt}
                      width={600}
                      height={800}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </figure>
          ))}
        </div>

        {/* Product Items List */}
        <div className="edit__list" data-8b-items=":scope > .edit__item">
          {shopProducts.map((p) => (
            <article key={p.id} className="edit__item">
              <h3 className="m-text-4">
                {p.title} <b>{p.boldWord}</b>
              </h3>
              <p className="m-text-3">{p.specs}</p>
              <p>{p.description}</p>
              <p className="edit__price">
                <data value={p.price}>£{p.price}</data>
              </p>
              <button
                className="m-btn"
                type="button"
                onClick={() => handleAdd(p)}
              >
                <span className="m-btn__label">
                  {addedId === p.id ? "Added to bag ✓" : "Add to bag"}
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
