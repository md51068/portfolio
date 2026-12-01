"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function WeekProgramme() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    if (!section) return;

    const days = Array.from(section.querySelectorAll(".week__day")) as HTMLElement[];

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
        const parts = days.map((day) => ({
          frame: day.querySelector(".week__frame") as HTMLElement,
          swatch: day.querySelector(".week__swatch") as HTMLElement,
          img: day.querySelector(".week__frame img") as HTMLElement,
          text: day.querySelectorAll(".week__title, .week__note"),
        }));

        let sinks: number[] = [];
        const measure = () => {
          sinks = parts.map(
            (part) =>
              part.frame.offsetHeight -
              part.frame.offsetWidth * (desk ? 0.85 : 0.95)
          );
        };
        measure();

        const step = (
          timeline: gsap.core.Timeline,
          part: (typeof parts)[0],
          at: number
        ) =>
          timeline
            .fromTo(
              part.frame,
              { y: () => sinks[parts.indexOf(part)] },
              { y: 0, duration: 1, ease: "power2.inOut" },
              at
            )
            .fromTo(
              part.swatch,
              { y: 0, yPercent: 0 },
              { y: 0, yPercent: 101, duration: 0.8, ease: "power2.inOut" },
              at + 0.6
            )
            .fromTo(
              part.img,
              { scale: 1.35 },
              { scale: 1, duration: 1.1, ease: "power2.out" },
              at + 0.55
            )
            .fromTo(
              part.text,
              { y: 18, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.1,
                ease: "power2.out",
              },
              at + 0.9
            );

        if (desk) {
          const timeline = gsap.timeline({
            scrollTrigger: {
              id: "week",
              trigger: section,
              start: "top top",
              end: () => "+=" + window.innerHeight * 1.6,
              pin: true,
              pinSpacing: true,
              scrub: 0.5,
              invalidateOnRefresh: true,
              onRefreshInit: measure,
            },
          });
          parts.forEach((part, i) => step(timeline, part, i * 0.3));
        } else {
          parts.forEach((part, i) =>
            step(
              gsap.timeline({
                scrollTrigger: {
                  id: `week:day-${i + 1}`,
                  trigger: days[i],
                  start: "top 95%",
                  end: "top 50%",
                  scrub: 0.5,
                  invalidateOnRefresh: true,
                  onRefreshInit: i ? undefined : measure,
                },
              }),
              part,
              0
            )
          );
        }
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="week"
      data-8b-section="week"
      ref={sectionRef}
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="week__head">
        <h2 className="m-text-2">
          A week, <b>softly</b>
        </h2>
        <p className="m-text-6">
          Seven days, seven colours, one easy rhythm. Drop in for one or do the
          lot — the calendar resets every Monday and nobody keeps score.
        </p>
      </div>
      <ol className="week__days" data-8b-items=":scope > .week__day" data-8b-fixed="7">
        <li className="week__day">
          <div className="week__clip">
            <div className="week__frame m-arch">
              <img
                src="https://images.unsplash.com/photo-1747238415033-b74eec07eb59?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGlsYXRlcyUyMHdvbWFuJTIwc3R1ZGlvfGVufDF8MXx8fDE3OTEyMTA0OTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=260&q=60"
                alt="A woman stretching on a reformer in a white studio lined with arched mirrors"
                width="3257"
                height="4607"
                loading="lazy"
              />
              <span className="week__swatch" aria-hidden="true"></span>
            </div>
          </div>
          <h3 className="week__title m-text-4">
            Slow-start <b>pilates</b>
          </h3>
          <p className="week__meta m-text-3">Mon · Oxblood · 8:00</p>
          <p className="week__note">
            Reformer class, then pastries on the terrace.
          </p>
        </li>
        <li className="week__day">
          <div className="week__clip">
            <div className="week__frame m-arch">
              <img
                src="https://images.unsplash.com/photo-1507206130118-b5907f817163?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d29tYW4lMjBsYXB0b3AlMjBjYWZlfGVufDF8MXx8fDE3OTEyMTA0OTZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60"
                alt="A woman working at a laptop at a white table in a calm, sunlit room"
                width="3456"
                height="5184"
                loading="lazy"
              />
              <span className="week__swatch" aria-hidden="true"></span>
            </div>
          </div>
          <h3 className="week__title m-text-4">
            Desk &amp; <b>dumplings</b>
          </h3>
          <p className="week__meta m-text-3">Tue · Crimson · 10:00</p>
          <p className="week__note">
            Quiet co-working with a very long lunch.
          </p>
        </li>
        <li className="week__day">
          <div className="week__clip">
            <div className="week__frame m-arch">
              <img
                src="https://images.unsplash.com/photo-1548191194-b3d4f051fd7d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29tYW4lMjByZWFkaW5nJTIwYm9va3xlbnwxfDF8fHwxNzkxMjEwNDk2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60"
                alt="A woman in a striped jumper reading in bed under a white blanket"
                width="3536"
                height="5304"
                loading="lazy"
              />
              <span className="week__swatch" aria-hidden="true"></span>
            </div>
          </div>
          <h3 className="week__title m-text-4">
            Reading <b>in bed</b>
          </h3>
          <p className="week__meta m-text-3">Wed · Peony · 20:00</p>
          <p className="week__note">
            The reading room after dark. Pyjamas encouraged.
          </p>
        </li>
        <li className="week__day">
          <div className="week__clip">
            <div className="week__frame m-arch">
              <img
                src="https://images.unsplash.com/photo-1688437307687-fe226bddfab1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZGlubmVyJTIwcGFydHklMjB0YWJsZSUyMGNhbmRsZXN8ZW58MXwxfHx8MTc5MTIxMDQ5N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60"
                alt="A supper table set with tall candles, dried flowers, grapefruit and glasses"
                width="4233"
                height="6350"
                loading="lazy"
              />
              <span className="week__swatch" aria-hidden="true"></span>
            </div>
          </div>
          <h3 className="week__title m-text-4">
            Supper <b>club</b>
          </h3>
          <p className="week__meta m-text-3">Thu · Blush · 19:30</p>
          <p className="week__note">
            One long table, a guest cook, no phones.
          </p>
        </li>
        <li className="week__day">
          <div className="week__clip">
            <div className="week__frame m-arch">
              <img
                src="https://images.unsplash.com/photo-1660325120305-b6a1e515dd41?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c3dpbW1pbmclMjBwb29sJTIwd29tYW4lMjB8ZW58MXwxfHx8MTc5MTIxMDQ5N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60"
                alt="A swimmer gliding underwater through a turquoise pool"
                width="2687"
                height="3582"
                loading="lazy"
              />
              <span className="week__swatch" aria-hidden="true"></span>
            </div>
          </div>
          <h3 className="week__title m-text-4">
            Late <b>swim</b>
          </h3>
          <p className="week__meta m-text-3">Fri · Baby blue · 18:00</p>
          <p className="week__note">
            Lido laps and something cold after.
          </p>
        </li>
        <li className="week__day">
          <div className="week__clip">
            <div className="week__frame m-arch">
              <img
                src="https://images.unsplash.com/photo-1560453497-fdcb351a0c55?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Zmxvd2VyJTIwbWFya2V0fGVufDF8MXx8fDE3OTEyMTA0OTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=240&q=60"
                alt="A woman in a grey cardigan holding a bouquet of pink and white flowers at a market stall"
                width="3743"
                height="5698"
                loading="lazy"
              />
              <span className="week__swatch" aria-hidden="true"></span>
            </div>
          </div>
          <h3 className="week__title m-text-4">
            Market <b>run</b>
          </h3>
          <p className="week__meta m-text-3">Sat · Powder · 9:00</p>
          <p className="week__note">
            Flowers, bread and the week&apos;s gossip.
          </p>
        </li>
        <li className="week__day">
          <div className="week__clip">
            <div className="week__frame m-arch">
              <img
                src="https://images.unsplash.com/photo-1675125530909-15213f01a9e1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YnJlYWtmYXN0JTIwaW4lMjBiZWR8ZW58MXwxfHx8MTc5MTIxMDQ5OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60"
                alt="A breakfast tray with two coffees and croissants on rumpled white sheets"
                width="4480"
                height="6720"
                loading="lazy"
              />
              <span className="week__swatch" aria-hidden="true"></span>
            </div>
          </div>
          <h3 className="week__title m-text-4">
            Do nothing <b>day</b>
          </h3>
          <p className="week__meta m-text-3">Sun · Linen · All day</p>
          <p className="week__note">
            Breakfast in bed, officially.
          </p>
        </li>
      </ol>
    </section>
  );
}
