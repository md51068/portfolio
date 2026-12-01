"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Membership() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const cards = Array.from(section.querySelectorAll<HTMLElement>(".membership__card"));
    const title = section.querySelector<HTMLElement>(".membership__title");
    const cardsList = section.querySelector<HTMLElement>(".membership__cards");

    const mm = gsap.matchMedia();
    mm.add(
      {
        desk: "(min-width: 900px)",
        phone: "(max-width: 899px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      (context) => {
        if (!context.conditions?.motion) return;

        if (title) {
          gsap
            .timeline({
              scrollTrigger: {
                id: "membership:entry",
                trigger: section,
                start: "top bottom",
                end: "top 25%",
                scrub: true,
                invalidateOnRefresh: true,
              },
            })
            .fromTo(
              title,
              {
                x: () =>
                  -window.innerWidth *
                  (window.innerWidth < 600 ? 0.18 : 0.25),
              },
              { x: 0, ease: "none", duration: 1 },
              0
            );
        }

        if (cardsList && cards.length > 0) {
          const timeline = gsap.timeline({
            scrollTrigger: {
              id: "membership:cards",
              trigger: cardsList,
              start: "top 80%",
              once: true,
            },
          });
          cards.forEach((card, i) => {
            const flip = card.querySelector<HTMLElement>(".membership__flip");
            if (flip) {
              timeline.from(
                flip,
                { rotationY: 180, duration: 1.2, ease: "power2.inOut" },
                i * 0.22
              );
            }
          });
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="membership"
      data-8b-section="membership"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="membership__head">
        <h2
          className="membership__title m-text-2"
          style={{ ["--len" as string]: 13 }}
        >
          Join the <b>club</b>
        </h2>
        <p className="m-text-6">
          Three ways in. No joining fee, no minimum term, and all of them
          include the good chairs.
        </p>
      </div>

      <ul
        className="membership__cards"
        data-8b-items=":scope > .membership__card"
        data-8b-fixed="3"
      >
        <li className="membership__card">
          <div className="membership__flip">
            <div className="membership__back m-surface-2" aria-hidden="true">
              <span className="membership__mono">
                s<b>l</b>
              </span>
              <span className="m-text-3">Day pass</span>
            </div>
            <article className="membership__front m-surface">
              <h3 className="m-text-4">
                Day <b>pass</b>
              </h3>
              <p className="membership__price">
                <data value="25">£25</data>
                <span className="m-text-3">per visit</span>
              </p>
              <p>For trying us on.</p>
              <ul className="membership__perks">
                <li>Any one club session</li>
                <li>Reading room access all day</li>
                <li>Filtered origin coffee &amp; tea</li>
                <li>Bring a guest for lunch</li>
              </ul>
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a pass</span>
              </a>
            </article>
          </div>
        </li>

        <li className="membership__card">
          <div className="membership__flip">
            <div className="membership__back m-surface-3" aria-hidden="true">
              <span className="membership__mono">
                s<b>l</b>
              </span>
              <span className="m-text-3">House</span>
            </div>
            <article className="membership__front m-surface">
              <h3 className="m-text-4">
                House <b>membership</b>
              </h3>
              <p className="membership__price">
                <data value="160">£160</data>
                <span className="m-text-3">per month</span>
              </p>
              <p>The whole run of the house.</p>
              <ul className="membership__perks">
                <li>Unlimited Morning Club &amp; pilates</li>
                <li>Supper Club priority bookings</li>
                <li>Office hours desks &amp; quiet booths</li>
                <li>Guest privileges at all houses</li>
              </ul>
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Apply to join</span>
              </a>
            </article>
          </div>
        </li>

        <li className="membership__card">
          <div className="membership__flip">
            <div className="membership__back m-surface-4" aria-hidden="true">
              <span className="membership__mono">
                s<b>l</b>
              </span>
              <span className="m-text-3">Full</span>
            </div>
            <article className="membership__front m-surface">
              <h3 className="m-text-4">
                Full <b>house</b>
              </h3>
              <p className="membership__price">
                <data value="240">£240</data>
                <span className="m-text-3">per month</span>
              </p>
              <p>Everything, always.</p>
              <ul className="membership__perks">
                <li>House membership plus a guest, always</li>
                <li>Four Supper Club seats a month</li>
                <li>Private studio hire included</li>
                <li>The Edit quarterly parcel</li>
              </ul>
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Apply to join</span>
              </a>
            </article>
          </div>
        </li>
      </ul>
    </section>
  );
}
