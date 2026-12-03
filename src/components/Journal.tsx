"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Journal() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const poster = section.querySelector<HTMLElement>(".journal__poster");
    const words = Array.from(section.querySelectorAll<HTMLElement>(".journal__word"));
    if (!poster || words.length < 2) return;

    const mm = gsap.matchMedia();
    mm.add(
      {
        desk: "(min-width: 900px)",
        phone: "(max-width: 899px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        if (!context.conditions?.motion) return;
        const desk = context.conditions.desk;
        const axis = desk ? "y" : "x";
        const room = (word: HTMLElement) =>
          Math.max(
            0,
            ((desk ? poster.clientHeight : poster.clientWidth) -
              (desk ? word.offsetHeight : word.offsetWidth)) /
              2 -
              18
          );
        const timeline = gsap.timeline({
          scrollTrigger: {
            id: "journal",
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
            invalidateOnRefresh: true,
          },
        });
        timeline
          .fromTo(
            words[0],
            { [axis]: () => room(words[0]) },
            { [axis]: 0, ease: "power1.out", duration: 1 },
            0
          )
          .fromTo(
            words[1],
            { [axis]: () => -room(words[1]) },
            { [axis]: 0, ease: "power1.out", duration: 1 },
            0
          )
          .to(
            words[0],
            { [axis]: () => -room(words[0]), ease: "power1.in", duration: 1 },
            1.5
          )
          .to(
            words[1],
            { [axis]: () => room(words[1]), ease: "power1.in", duration: 1 },
            1.5
          );
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="journal"
      data-8b-section="journal"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="journal__head">
        <h2 className="m-text-2">
          Notes from the <b>reading room</b>
        </h2>
        <Link className="m-link" href="/blogs">
          All notes
        </Link>
      </div>
      <div className="journal__layout">
        <div className="journal__poster m-surface" aria-hidden="true">
          <p className="journal__type">
            <span className="journal__word">Slow</span>
            <span className="journal__word">Reads</span>
          </p>
        </div>
        <ol className="journal__list" data-8b-items=":scope > .journal__entry">
          <li className="journal__entry">
            <div className="journal__thumb">
              <img
                src="https://images.unsplash.com/photo-1693219672898-4b5c40e404c7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bG9uZyUyMGx1bmNoJTIwd2luZSUyMGdsYXNzZXMlMjBzdW5saWdodHxlbnwxfDB8fHwxNzkxMjEwNTgxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80"
                alt="Two wine glasses casting long afternoon shadows across a table"
                width={5616}
                height={3744}
                loading="lazy"
              />
            </div>
            <div className="journal__text">
              <span className="m-badge">Rituals</span>
              <h3 className="m-text-4">
                The case for the <b>two-hour lunch</b>
              </h3>
              <p className="m-text-3">Margot Ellery · 4 min read</p>
              <p>
                Why we made the dining table the biggest piece of furniture in
                the house, and what happens when nobody rushes back to their
                desk.
              </p>
            </div>
          </li>
          <li className="journal__entry">
            <div className="journal__thumb">
              <img
                src="https://images.unsplash.com/photo-1747239202356-764770773c9a?auto=format&fit=crop&w=600&q=80"
                alt="A woman performing a reformer stretch in a warm sunlit studio with arched mirrors"
                width={600}
                height={800}
                loading="lazy"
              />
            </div>
            <div className="journal__text">
              <span className="m-badge">Body</span>
              <h3 className="m-text-4">
                Moving without <b>measuring</b>
              </h3>
              <p className="m-text-3">Lola Vance · 3 min read</p>
              <p>
                Our morning coach on why we took the clocks off the studio walls
                and what happens to your form when you stop counting calories.
              </p>
            </div>
          </li>
          <li className="journal__entry">
            <div className="journal__thumb">
              <img
                src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80"
                alt="Friends raising glasses of red wine together around an evening supper table"
                width={600}
                height={400}
                loading="lazy"
              />
            </div>
            <div className="journal__text">
              <span className="m-badge">Evenings</span>
              <h3 className="m-text-4">
                Thursday nights, <b>after ten</b>
              </h3>
              <p className="m-text-3">Clara Moss · 5 min read</p>
              <p>
                Dispatches from supper club: the unexpected collaborations, the
                salt-crust sea bass, and the regulars who forget they were
                strangers at seven.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
