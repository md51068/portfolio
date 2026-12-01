"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Letter() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const motto = section.querySelector<HTMLElement>(".letter__motto");
    const signature = section.querySelector<HTMLElement>(".letter__signature");
    const portrait = section.querySelector<HTMLElement>(".letter__portrait");
    const sheet = section.querySelector<HTMLElement>(".letter__sheet");

    const ctx = gsap.context(() => {
      // 1. Handwriting ink reveal animation for Margot's signature
      if (signature) {
        gsap.fromTo(
          signature,
          {
            clipPath: "inset(-40% 100% -40% -10%)",
            opacity: 0.7,
          },
          {
            scrollTrigger: {
              id: "letter:signature",
              trigger: signature,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
            clipPath: "inset(-40% -10% -40% -10%)",
            opacity: 1,
            duration: 1.8,
            ease: "power2.inOut",
          }
        );
      }

      // 2. Portrait entrance
      if (portrait) {
        gsap.fromTo(
          portrait,
          { y: 50, scale: 0.95, opacity: 0 },
          {
            scrollTrigger: {
              trigger: portrait,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.2,
            ease: "expo.out",
          }
        );
      }

      // 3. Letter sheet entrance
      if (sheet) {
        gsap.fromTo(
          sheet,
          { y: 40, opacity: 0 },
          {
            scrollTrigger: {
              trigger: sheet,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
            y: 0,
            opacity: 1,
            duration: 1.1,
            ease: "power2.out",
          }
        );
      }

      // 4. Motto exit scrub motion
      if (motto) {
        gsap
          .timeline({
            scrollTrigger: {
              id: "letter:exit",
              trigger: section,
              start: "bottom bottom",
              end: "bottom 25%",
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .fromTo(
            motto,
            { x: 0 },
            {
              x: () =>
                window.innerWidth * (window.innerWidth < 600 ? 0.18 : 0.25),
              ease: "none",
            }
          );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="letter"
      data-8b-section="letter"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="letter__layout">
        <div className="letter__portrait m-arch">
          <img
            src="https://images.unsplash.com/photo-1693846720620-f8395fce330d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjBpbiUyMHBpbmslMjBkcmVzcyUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMTY1NzR8MA&auto=format&fit=crop&w=600&q=80"
            alt="Margot Ellery, the founder, in a dusty-pink silk blouse, resting her chin on her hand"
            width={3886}
            height={5829}
            loading="lazy"
          />
        </div>
        <div className="letter__sheet m-surface-4">
          <h2 className="m-text-2">
            Dear <b>you,</b>
          </h2>
          <div className="letter__body">
            <p>
              I started softlife in 2019 after a year of saying yes to
              everything and enjoying almost none of it. I wanted a place where
              ambitious women could rest without apologising — somewhere with
              good chairs, better soup and a ban on the word hustle.
            </p>
            <p>
              Six years on there are eight hundred of us. We run companies, raise
              children, write books and occasionally do absolutely nothing. All
              of it counts.
            </p>
            <p>Come for a slow morning. Stay for supper.</p>
          </div>
          <div className="letter__sign">
            <p
              className="letter__signature m-text-5"
              data-8b-motion="ink"
              style={{
                display: "inline-block",
                willChange: "clip-path",
                clipPath: "inset(-40% 100% -40% -10%)",
              }}
            >
              Margot
            </p>
            <p className="m-text-3">Margot Ellery · Founder</p>
          </div>
        </div>
      </div>
      <p className="letter__motto" aria-hidden="true">
        <span>Soft lives,</span> <span>big ambitions.</span>
      </p>
    </section>
  );
}
