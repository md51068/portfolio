"use client";

import React from "react";

export default function Faq() {
  return (
    <section
      id="faq"
      data-8b-section="faq"
      style={{ backgroundColor: "var(--color-1)", position: "relative" }}
    >
      <div className="faq__layout">
        <div className="faq__intro">
          <h2 className="m-text-2">
            Good <b>questions</b>
          </h2>
          <p>
            Anything else, write to us — a real person answers within a day.
          </p>
          <a
            data-8b-placeholder="email"
            className="m-link"
            href="mailto:hello@softlife.example"
          >
            hello@softlife.example
          </a>
        </div>
        <div className="faq__list" data-8b-items=":scope > .faq__item">
          <details className="faq__item" open>
            <summary className="faq__q">
              <span className="m-text-4">
                Do I need to be a member to visit?
              </span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill"></span>
              </span>
            </summary>
            <p className="faq__a">
              No. A day pass gets you through the door for any one session plus
              the reading room. Most members started that way.
            </p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Who is the house for?</span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill"></span>
              </span>
            </summary>
            <p className="faq__a">
              The house is built for women and non-binary people. Guests of any
              gender are welcome at supper club and on open evenings.
            </p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">Can I work from here all day?</span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill"></span>
              </span>
            </summary>
            <p className="faq__a">
              Yes. Office hours runs 9:00 to 18:00 with sunlit oak desks, quiet
              phone booths and fast Wi-Fi. Laptops close at six.
            </p>
          </details>
          <details className="faq__item">
            <summary className="faq__q">
              <span className="m-text-4">What happens if I need to pause?</span>
              <span className="faq__icon" aria-hidden="true">
                <span className="faq__fill"></span>
              </span>
            </summary>
            <p className="faq__a">
              Pause for up to three months a year at no charge. Babies, book
              leaves, long trips — life happens and we keep your seat.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
