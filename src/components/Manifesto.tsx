"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const ground = section.querySelector(".manifesto__ground") as HTMLElement | null;
    const inner = section.querySelector(".manifesto__inner") as HTMLElement | null;
    const text = section.querySelector(".manifesto__text") as HTMLElement | null;
    if (!ground || !inner || !text) return;

    const slot = document.querySelector("#hero .hero__slot") as HTMLElement | null;
    let half = slot ? slot.offsetWidth / 2 : 32;

    const ctx = gsap.context(() => {
      // 1. Oxblood Ground Expansion connected seamlessly from hero's dome
      gsap
        .timeline({
          scrollTrigger: {
            id: "manifesto:entry",
            trigger: section,
            start: "top bottom",
            end: "top 30%",
            scrub: true,
            invalidateOnRefresh: true,
            onRefreshInit: () => {
              if (slot) half = slot.offsetWidth / 2;
            },
          },
        })
        .fromTo(
          ground,
          {
            clipPath: () =>
              `inset(0px calc(50% - ${half}px) 0px calc(50% - ${half}px))`,
          },
          {
            clipPath: "inset(0px calc(0% - 0px) 0px calc(0% - 0px))",
            ease: "none",
            duration: 1,
          },
          0
        )
        .fromTo(
          inner,
          { y: () => window.innerHeight * 0.16 },
          { y: 0, ease: "none", duration: 1 },
          0
        )
        .fromTo(
          inner,
          { opacity: 0 },
          { opacity: 1, ease: "power1.out", duration: 0.2 },
          0.8
        );

      // 2. Reading Text Animation (progressive illumination)
      const boldSpans = Array.from(text.querySelectorAll("b")) as HTMLElement[];

      gsap
        .timeline({
          scrollTrigger: {
            id: "manifesto:read",
            trigger: section,
            start: () => `top+=${text.offsetTop}px 80%`,
            end: () => `top+=${text.offsetTop + text.offsetHeight}px 45%`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          text,
          { fontWeight: 200 },
          { fontWeight: 300, duration: 1, ease: "power2.out" },
          0
        )
        .fromTo(
          boldSpans,
          { color: "var(--color-1)" },
          { color: "var(--color-4)", duration: 0.8, stagger: 0.15, ease: "none" },
          0.2
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="manifesto" data-8b-section="manifesto" ref={sectionRef}>
      <div className="manifesto__ground" aria-hidden="true"></div>
      <div className="manifesto__inner">
        <h2 className="m-rule" data-8b-motion="rule">
          <span className="m-rule__line" aria-hidden="true"></span>
          <span className="m-rule__label">The softlife principle</span>
          <span className="m-rule__line" aria-hidden="true"></span>
        </h2>
        <p className="manifesto__text m-text-2">
          {`We think the good life is not a race. `}
          <b>{`Rest is a strategy.`}</b>
          {` Softness is a `}
          <b>{`strength.`}</b>
          {` A slow morning is a perfectly serious plan, and the best ideas turn up somewhere between the second coffee and the long way home. So we built a house for doing `}
          <b>{`less, beautifully,`}</b>
          {` together.`}
        </p>
        <div className="manifesto__foot">
          <p className="manifesto__note">
            Founded in 2019 by Margot Ellery and eleven very tired friends. Eight
            hundred members later, the chairs are still the point.
          </p>
          <a className="m-link" href="#letter">
            Read Margot&apos;s note
          </a>
        </div>
      </div>
    </section>
  );
}
