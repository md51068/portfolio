"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Clubs() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const tiles = Array.from(
      section.querySelectorAll(".clubs__tile")
    ) as HTMLElement[];

    const ctx = gsap.context(() => {
      tiles.forEach((tile, index) => {
        gsap
          .timeline({
            scrollTrigger: {
              id: `effect:setdown:clubs:${index + 1}`,
              trigger: tile,
              start: "top 88%",
              once: true,
            },
          })
          .from(tile, {
            y: 90,
            rotation: index % 2 ? 5 : -5,
            scale: 0.94,
            duration: 1.3,
            ease: "expo.out",
          })
          .from(tile, { opacity: 0, duration: 0.45, ease: "none" }, 0);
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="clubs"
      data-8b-section="clubs"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="clubs__head">
        <h2 className="m-text-2">
          Four clubs, <b>one house</b>
        </h2>
        <p className="m-text-6">
          Every member belongs to all four. Turn up when you like, leave when
          you&apos;re sleepy, and bring the friend who needs it most.
        </p>
      </div>
      <ul className="clubs__grid">
        <li className="clubs__tile m-surface">
          <span className="clubs__mono" aria-hidden="true">
            M<span className="clubs__seal">softlife</span>
          </span>
          <h3 className="m-text-4">
            Morning <b>Club</b>
          </h3>
          <p className="clubs__when m-text-3">Daily · 7:30–10:00</p>
          <p className="clubs__text">
            Pilates, swims and walks before nine, then a breakfast that lasts
            until ten.
          </p>
        </li>
        <li className="clubs__tile m-surface-2">
          <span className="clubs__mono" aria-hidden="true">
            S<span className="clubs__seal">softlife</span>
          </span>
          <h3 className="m-text-4">
            Supper <b>Club</b>
          </h3>
          <p className="clubs__when m-text-3">Thursdays · 19:30</p>
          <p className="clubs__text">
            One long table, a guest cook, seasonal plates and strangers who
            become regulars by dessert.
          </p>
        </li>
        <li className="clubs__tile m-surface-3">
          <span className="clubs__mono" aria-hidden="true">
            R<span className="clubs__seal">softlife</span>
          </span>
          <h3 className="m-text-4">
            Reading <b>Room</b>
          </h3>
          <p className="clubs__when m-text-3">Daily · 12:00–23:00</p>
          <p className="clubs__text">
            Silent hours, two thousand well-thumbed books and armchairs that are
            very hard to leave.
          </p>
        </li>
        <li className="clubs__tile m-surface-4">
          <span className="clubs__mono" aria-hidden="true">
            O<span className="clubs__seal">softlife</span>
          </span>
          <h3 className="m-text-4">
            Office <b>Hours</b>
          </h3>
          <p className="clubs__when m-text-3">Weekdays · 9:00–18:00</p>
          <p className="clubs__text">
            Quiet desks, good light and a strict no-hustle policy. Laptops close
            at six.
          </p>
        </li>
      </ul>
    </section>
  );
}
