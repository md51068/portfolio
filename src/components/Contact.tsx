"use client";

import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const door = section.querySelector<HTMLElement>(".contact__door");
    if (!door) return;

    const leafL = door.querySelector<HTMLElement>(".contact__leaf--l");
    const leafR = door.querySelector<HTMLElement>(".contact__leaf--r");
    const img = door.querySelector<HTMLImageElement>("img");

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          id: "contact",
          trigger: door,
          start: "top 80%",
          end: "center 45%",
          scrub: 0.5,
        },
      });

      if (leafL && leafR && img) {
        tl.fromTo(
          leafL,
          { x: 0, xPercent: 0 },
          { x: 0, xPercent: -101, ease: "power2.inOut" },
          0
        )
          .fromTo(
            leafR,
            { x: 0, xPercent: 0 },
            { x: 0, xPercent: 101, ease: "power2.inOut" },
            0
          )
          .fromTo(img, { scale: 1.22 }, { scale: 1, ease: "power2.out" }, 0);
      }
    });

    return () => mm.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section
      id="contact"
      data-8b-section="contact"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="contact__layout">
        <div className="contact__door m-arch">
          <img
            src="https://images.unsplash.com/photo-1764253340476-879788b70779?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cGluayUyMGZyb250JTIwZG9vcnxlbnwxfDF8fHwxNzkxMjEwNTQzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80"
            alt="A bright pink front door under a white fanlight on a red-brick house framed by ivy"
            width={5152}
            height={7728}
            loading="lazy"
          />
          <span className="contact__leaf contact__leaf--l" aria-hidden="true" />
          <span className="contact__leaf contact__leaf--r" aria-hidden="true" />
        </div>

        <div className="contact__info">
          <h2 className="m-text-2">
            Come <b>over</b>
          </h2>
          <div className="contact__details">
            <div>
              <h3 className="m-text-3">The house</h3>
              <address>
                14 Linden Row
                <br />
                London W11 2QP
              </address>
            </div>
            <div>
              <h3 className="m-text-3">Hours</h3>
              <p>Daily 7:30–23:00</p>
            </div>
            <div>
              <h3 className="m-text-3">Write</h3>
              <p>
                <a
                  data-8b-placeholder="email"
                  className="m-link"
                  href="mailto:hello@softlife.example"
                >
                  hello@softlife.example
                </a>
              </p>
            </div>
            <div>
              <h3 className="m-text-3">Ring</h3>
              <p>
                <a
                  data-8b-placeholder="phone"
                  className="m-link"
                  href="tel:+442079460114"
                >
                  +44 20 7946 0114
                </a>
              </p>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit}>
            <label className="m-field">
              <span className="m-field__label">Your name</span>
              <input
                className="m-input"
                type="text"
                name="name"
                required
                autoComplete="name"
              />
            </label>
            <label className="m-field">
              <span className="m-field__label">Email address</span>
              <input
                className="m-input"
                type="email"
                name="email"
                required
                autoComplete="email"
              />
            </label>
            <label className="m-field">
              <span className="m-field__label">A note or question</span>
              <textarea className="m-textarea" name="message" rows={3} />
            </label>
            <button className="m-btn" type="submit">
              <span className="m-btn__label">
                {submitted ? "Message sent ✓" : "Send to the desk"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
