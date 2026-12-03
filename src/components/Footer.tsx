"use client";

import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="footer__mark" aria-hidden="true">
        <span style={{ ["--len" as string]: 8 }}>
          soft<b>life</b>
        </span>
      </p>

      <div className="footer__cols">
        <div>
          <h2 className="m-text-3">Visit</h2>
          <p>
            14 Linden Row
            <br />
            London W11 2QP
          </p>
        </div>
        <div>
          <h2 className="m-text-3">Hours</h2>
          <p>
            Mon–Fri 7:30–23:00
            <br />
            Sat–Sun 9:00–23:00
          </p>
        </div>
        <div>
          <h2 className="m-text-3">Write</h2>
          <ul>
            <li>
              <a
                data-8b-placeholder="email"
                className="m-link"
                href="mailto:hello@softlife.example"
              >
                hello@softlife.example
              </a>
            </li>
            <li>
              <a
                data-8b-placeholder="phone"
                className="m-link"
                href="tel:+442079460114"
              >
                +44 20 7946 0114
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="m-text-3">House rules</h2>
          <ul>
            <li>No laptops after six</li>
            <li>Guests welcome at supper</li>
            <li>Shoes off in the library</li>
            <li>Kindness is not optional</li>
          </ul>
        </div>
      </div>

      <div className="footer__base">
        <p className="footer__copy">
          © 2026 softlife Ltd. A gentler pace for ambitious women.
        </p>
        <ul className="footer__legal">
          <li>
            <Link className="m-link" href="/blogs">
              Blogs Type
            </Link>
          </li>
          <li>
            <Link className="m-link" href="/videos">
              Videos
            </Link>
          </li>
          <li>
            <a className="m-link" href="/#faq">
              FAQ
            </a>
          </li>
          <li>
            <a className="m-link" href="#privacy">
              Privacy
            </a>
          </li>
          <li>
            <a className="m-link" href="#terms">
              Terms
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
