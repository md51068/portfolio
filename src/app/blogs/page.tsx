"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Search,
  Sparkles,
  Type,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  blogPosts,
  BlogPost,
  BlogTypeCategory,
} from "@/data/portfolioData";

const BLOG_TYPES: Array<"All" | BlogTypeCategory> = [
  "All",
  "Essays",
  "Rituals",
  "Body",
  "Evenings",
  "Conversations",
  "Reading",
];

function parseMinutes(readTime: string): number {
  const m = parseInt(readTime, 10);
  return Number.isNaN(m) ? 5 : m;
}

export default function BlogsPage() {
  const [selectedType, setSelectedType] = useState<"All" | BlogTypeCategory>(
    "All"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"featured" | "shortest">("featured");
  const [onlySaved, setOnlySaved] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [modalProgress, setModalProgress] = useState(0);
  const [largeText, setLargeText] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const spotlightImgRef = useRef<HTMLImageElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const featuredPost = blogPosts[spotlightIndex];

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = blogPosts.filter((post) => {
      if (selectedType !== "All" && post.blogType !== selectedType) return false;
      if (onlySaved && !savedIds.includes(post.id)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.boldWord.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.blogType.toLowerCase().includes(q)
      );
    });
    if (sortBy === "shortest") {
      return [...list].sort(
        (a, b) => parseMinutes(a.readTime) - parseMinutes(b.readTime)
      );
    }
    return list;
  }, [selectedType, searchQuery, sortBy, onlySaved, savedIds]);

  const toggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Master page & scroll choreography
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const container = pageRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Page reading progress bar scrubbed from top to bottom
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              id: "blogs:progress",
              trigger: container,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.2,
            },
          }
        );
      }

      // 2. Signature rule draw-in
      const ruleLines = container.querySelectorAll(".blogs__rule-line");
      if (ruleLines.length) {
        gsap.from(ruleLines, {
          scaleX: 0,
          duration: 1.2,
          ease: "power3.inOut",
          stagger: 0.1,
        });
      }

      // 3. Hero entrance & embolden morph
      gsap.fromTo(
        ".blogs__hero-item",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: "expo.out",
        }
      );

      const emboldenWord = container.querySelector(".blogs__embolden");
      if (emboldenWord) {
        gsap.fromTo(
          emboldenWord,
          { fontWeight: 200, letterSpacing: "0.04em" },
          {
            fontWeight: 700,
            letterSpacing: "-0.02em",
            duration: 1.3,
            delay: 0.25,
            ease: "power3.inOut",
          }
        );
      }

      // 4. Kinetic horizontal marquee scrubbed on scroll
      const marquee = container.querySelector(".blogs__marquee-track");
      if (marquee) {
        gsap.fromTo(
          marquee,
          { xPercent: 4 },
          {
            xPercent: -22,
            ease: "none",
            scrollTrigger: {
              id: "blogs:marquee",
              trigger: marquee,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      // 5. Cross-navigation banner parallax lift
      const crossBanner = container.querySelector(".blogs__cross-banner");
      if (crossBanner) {
        gsap.from(crossBanner, {
          y: 60,
          scale: 0.96,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          scrollTrigger: {
            trigger: crossBanner,
            start: "top 90%",
            once: true,
          },
        });
      }
    });

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => {
      clearTimeout(refreshId);
      mm.revert();
    };
  }, []);

  // Spotlight transition choreography when cycling featured essay
  useEffect(() => {
    if (typeof window === "undefined") return;
    const stage = spotlightRef.current;
    const img = spotlightImgRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage.querySelectorAll(".spotlight__stagger"),
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.07,
          ease: "power3.out",
        }
      );
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.16, clipPath: "inset(18% 0% 0% 0%)" },
          {
            scale: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            ease: "expo.out",
          }
        );
      }
    }, spotlightRef);

    return () => ctx.revert();
  }, [spotlightIndex]);

  // Cards setdown choreography whenever filter / search / sort changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".blogs__card"));
    if (!cards.length) return;

    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            y: 64,
            rotation: i % 2 === 0 ? -2.8 : 2.8,
            scale: 0.94,
            opacity: 0,
          },
          {
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 1.05,
            delay: (i % 3) * 0.08,
            ease: "expo.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
    }, gridRef);

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 80);
    return () => {
      clearTimeout(refreshId);
      ctx.revert();
    };
  }, [filteredPosts]);

  // Keyboard navigation in Reader modal
  useEffect(() => {
    if (!activePost) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePost(null);
      if (e.key === "ArrowRight") openAdjacent(1);
      if (e.key === "ArrowLeft") openAdjacent(-1);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  const openAdjacent = (direction: -1 | 1) => {
    if (!activePost) return;
    const idx = blogPosts.findIndex((p) => p.id === activePost.id);
    const nextIdx = (idx + direction + blogPosts.length) % blogPosts.length;
    setModalProgress(0);
    setActivePost(blogPosts[nextIdx]);
  };

  const handleCardPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -5;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 6;
    gsap.to(el, {
      rotateX: rx,
      rotateY: ry,
      transformPerspective: 900,
      duration: 0.4,
      ease: "power2.out",
    });
  };

  const handleCardPointerLeave = (e: React.MouseEvent<HTMLElement>) => {
    gsap.to(e.currentTarget, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.6,
      ease: "expo.out",
    });
  };

  const handleModalScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) {
      setModalProgress(100);
      return;
    }
    setModalProgress(Math.min(100, Math.round((el.scrollTop / max) * 100)));
  };

  return (
    <div
      ref={pageRef}
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--color-1)", color: "var(--color-2)" }}
    >
      {/* Top Scroll Reading Progress Line */}
      <div
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] pointer-events-none origin-left"
        style={{
          backgroundColor: "var(--color-3)",
          transform: "scaleX(0)",
        }}
        ref={progressBarRef}
        aria-hidden="true"
      />

      <Navbar />

      <main className="flex-1 pt-28 sm:pt-36 pb-20">
        {/* Page Header with Drawn Rule + Embolden Title */}
        <section
          style={{
            paddingLeft: "var(--space-1)",
            paddingRight: "var(--space-1)",
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <Link
              href="/"
              className="blogs__hero-item inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-oxblood/70 hover:text-crimson transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to the house
            </Link>
            <div className="blogs__hero-item flex items-center gap-3">
              <span className="m-badge" style={{ color: "var(--color-3)" }}>
                Slow Reads · {blogPosts.length} Dispatches
              </span>
            </div>
          </div>

          <div
            className="m-rule mb-8"
            style={{ color: "var(--color-3)" }}
          >
            <span
              className="m-rule__line blogs__rule-line origin-right"
              aria-hidden="true"
            />
            <span className="m-rule__label">The Reading Room Archive</span>
            <span
              className="m-rule__line blogs__rule-line origin-left"
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 border-b border-oxblood/15">
            <div className="lg:col-span-8 blogs__hero-item">
              <h1 className="m-text-2" style={{ color: "var(--color-3)" }}>
                Notes, essays &amp;{" "}
                <b className="blogs__embolden inline-block">blog types</b>
              </h1>
            </div>
            <div className="lg:col-span-4 blogs__hero-item">
              <p className="m-text-6 text-oxblood/85">
                Printed dispatches from 14 Linden Row—browse dynamically by mood,
                ritual, movement, or supper table conversation.
              </p>
            </div>
          </div>
        </section>

        {/* Scroll-Scrubbed Kinetic Editorial Ribbon */}
        <div
          className="overflow-hidden py-7 sm:py-9 select-none border-b border-oxblood/10"
          aria-hidden="true"
        >
          <p
            className="blogs__marquee-track whitespace-nowrap font-serif tracking-tight uppercase text-2xl sm:text-4xl lg:text-5xl opacity-25"
            style={{ color: "var(--color-3)" }}
          >
            Essays · Rituals · Body &amp; Movement · Thursday Evenings ·
            Conversations · Slow Sunday Reading · 14 Linden Row · Essays ·
            Rituals ·
          </p>
        </div>

        {/* Dynamic Spotlight Carousel Stage */}
        <section
          className="mt-10 sm:mt-14"
          style={{
            paddingLeft: "var(--space-1)",
            paddingRight: "var(--space-1)",
          }}
        >
          <div
            ref={spotlightRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 lg:p-12 border border-oxblood/10 transition-colors duration-700"
            style={{
              backgroundColor: featuredPost.surfaceBg,
              borderRadius: "var(--radius-1)",
            }}
          >
            <div className="lg:col-span-5">
              <div
                className="overflow-hidden aspect-[4/5] max-w-md mx-auto lg:mx-0 shadow-lg"
                style={{ borderRadius: "999px 999px 24px 24px" }}
              >
                <img
                  ref={spotlightImgRef}
                  src={featuredPost.image}
                  alt={featuredPost.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col items-start gap-5">
              <div className="spotlight__stagger w-full flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="m-badge" style={{ color: "var(--color-3)" }}>
                    Spotlight · {featuredPost.blogType}
                  </span>
                  <span className="m-text-3 text-oxblood/70">
                    {featuredPost.author} · {featuredPost.readTime}
                  </span>
                </div>

                {/* Spotlight Carousel Controls */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous featured essay"
                    onClick={() =>
                      setSpotlightIndex(
                        (i) => (i - 1 + blogPosts.length) % blogPosts.length
                      )
                    }
                    className="w-9 h-9 rounded-full border border-oxblood/25 flex items-center justify-center hover:bg-crimson hover:text-cream hover:border-crimson transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-semibold tracking-widest px-1 text-oxblood/70">
                    {spotlightIndex + 1} / {blogPosts.length}
                  </span>
                  <button
                    type="button"
                    aria-label="Next featured essay"
                    onClick={() =>
                      setSpotlightIndex((i) => (i + 1) % blogPosts.length)
                    }
                    className="w-9 h-9 rounded-full border border-oxblood/25 flex items-center justify-center hover:bg-crimson hover:text-cream hover:border-crimson transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h2
                className="spotlight__stagger m-text-2"
                style={{
                  color: "var(--color-3)",
                  fontSize: "clamp(2rem, 1.3rem + 2.6vw, 3.6rem)",
                }}
              >
                {featuredPost.title} <b>{featuredPost.boldWord}</b>
              </h2>

              <p className="spotlight__stagger m-text-6 text-oxblood/85 max-w-2xl">
                {featuredPost.excerpt}
              </p>

              <blockquote
                className="spotlight__stagger pl-5 border-l-2 italic text-base sm:text-lg text-oxblood/80"
                style={{ borderColor: "var(--color-3)" }}
              >
                &ldquo;{featuredPost.pullQuote}&rdquo;
              </blockquote>

              <div className="spotlight__stagger flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setModalProgress(0);
                    setActivePost(featuredPost);
                  }}
                  className="m-btn"
                >
                  <span className="m-btn__label">Read full essay</span>
                </button>
                <button
                  type="button"
                  onClick={(e) => toggleSave(e, featuredPost.id)}
                  className="btn-pill-outline text-xs py-3 px-5 inline-flex items-center gap-2"
                >
                  <Bookmark
                    className={`w-3.5 h-3.5 ${
                      savedIds.includes(featuredPost.id) ? "fill-current" : ""
                    }`}
                  />
                  {savedIds.includes(featuredPost.id)
                    ? "Saved in list"
                    : "Save for later"}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Dynamic Search + Blog Type Filter + Sort Bar */}
        <section
          className="mt-14 sm:mt-20"
          style={{
            paddingLeft: "var(--space-1)",
            paddingRight: "var(--space-1)",
          }}
        >
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-8 pb-6 border-b border-oxblood/15">
            {/* Search & Quick Controls */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 sm:flex-none sm:w-72">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-oxblood/50" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search essays, authors..."
                  aria-label="Search blog essays"
                  className="w-full pl-10 pr-9 py-2.5 rounded-full text-sm bg-transparent border border-oxblood/25 focus:outline-none focus:border-crimson transition-colors placeholder:text-oxblood/45"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-oxblood/60 hover:text-crimson"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() =>
                  setSortBy((s) => (s === "featured" ? "shortest" : "featured"))
                }
                className="px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] font-semibold border border-oxblood/25 hover:border-crimson transition-colors inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-crimson" />
                {sortBy === "featured" ? "Sort: Featured" : "Sort: Quickest"}
              </button>

              <button
                type="button"
                onClick={() => setOnlySaved((v) => !v)}
                className="px-4 py-2.5 rounded-full text-xs uppercase tracking-[0.14em] font-semibold border transition-colors inline-flex items-center gap-1.5"
                style={{
                  backgroundColor: onlySaved ? "var(--color-2)" : "transparent",
                  color: onlySaved ? "var(--color-1)" : "var(--color-2)",
                  borderColor: onlySaved
                    ? "var(--color-2)"
                    : "rgba(114, 8, 8, 0.25)",
                }}
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${onlySaved ? "fill-current" : ""}`}
                />
                Saved ({savedIds.length})
              </button>
            </div>

            {/* Blog Type Filter Tabs */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter articles by blog type"
            >
              {BLOG_TYPES.map((type) => {
                const isSelected = selectedType === type;
                const count =
                  type === "All"
                    ? blogPosts.length
                    : blogPosts.filter((p) => p.blogType === type).length;
                return (
                  <button
                    key={type}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedType(type)}
                    className="px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] font-semibold transition-all duration-300 border hover:-translate-y-0.5"
                    style={{
                      backgroundColor: isSelected
                        ? "var(--color-3)"
                        : "transparent",
                      color: isSelected ? "var(--color-1)" : "var(--color-2)",
                      borderColor: isSelected
                        ? "var(--color-3)"
                        : "rgba(114, 8, 8, 0.25)",
                    }}
                  >
                    {type} <span className="opacity-70 ml-1">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Articles Grid with Staggered Setdown & 3D Tilt */}
          {filteredPosts.length === 0 ? (
            <div
              className="p-12 text-center border border-oxblood/15"
              style={{
                backgroundColor: "var(--color-5)",
                borderRadius: "var(--radius-1)",
              }}
            >
              <p className="m-text-4 mb-3" style={{ color: "var(--color-3)" }}>
                No essays match this selection yet.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedType("All");
                  setSearchQuery("");
                  setOnlySaved(false);
                }}
                className="m-btn mt-2"
              >
                <span className="m-btn__label">Reset filters</span>
              </button>
            </div>
          ) : (
            <div
              ref={gridRef}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9"
            >
              {filteredPosts.map((post) => {
                const isSaved = savedIds.includes(post.id);
                return (
                  <article
                    key={post.id}
                    onClick={() => {
                      setModalProgress(0);
                      setActivePost(post);
                    }}
                    onMouseMove={handleCardPointerMove}
                    onMouseLeave={handleCardPointerLeave}
                    className="blogs__card group cursor-pointer flex flex-col justify-between p-6 border border-oxblood/10 will-change-transform shadow-sm hover:shadow-xl transition-shadow duration-500"
                    style={{
                      backgroundColor: post.surfaceBg,
                      borderRadius: "var(--radius-1)",
                    }}
                  >
                    <div>
                      <div
                        className="relative overflow-hidden aspect-[4/4.3] mb-6"
                        style={{ borderRadius: "999px 999px 20px 20px" }}
                      >
                        <img
                          src={post.image}
                          alt={post.alt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <button
                          type="button"
                          onClick={(e) => toggleSave(e, post.id)}
                          aria-label={
                            isSaved
                              ? `Remove ${post.title} from saved list`
                              : `Save ${post.title}`
                          }
                          className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-all duration-300 hover:scale-110"
                          style={{
                            backgroundColor: isSaved
                              ? "var(--color-3)"
                              : "rgba(252, 248, 243, 0.88)",
                            color: isSaved
                              ? "var(--color-1)"
                              : "var(--color-2)",
                          }}
                        >
                          <Bookmark
                            className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`}
                          />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span
                          className="m-badge"
                          style={{ color: "var(--color-3)" }}
                        >
                          {post.blogType}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-semibold text-oxblood/65">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3
                        className="m-text-4 mb-3"
                        style={{ color: "var(--color-3)" }}
                      >
                        {post.title} <b>{post.boldWord}</b>
                      </h3>

                      <p className="text-sm sm:text-[15px] leading-relaxed text-oxblood/80 mb-5">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-oxblood/15 flex items-center justify-between">
                      <span className="m-text-3 text-oxblood/70">
                        {post.author} · {post.date}
                      </span>
                      <span
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold group-hover:translate-x-1.5 transition-transform duration-300"
                        style={{ color: "var(--color-3)" }}
                      >
                        Read
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Cross-navigation banner to Videos page */}
        <section
          className="mt-16 sm:mt-24"
          style={{
            paddingLeft: "var(--space-1)",
            paddingRight: "var(--space-1)",
          }}
        >
          <div
            className="blogs__cross-banner p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            style={{
              backgroundColor: "var(--color-4)",
              borderRadius: "var(--radius-1)",
            }}
          >
            <div>
              <p className="m-text-3 text-oxblood/75 mb-2">
                Also from Linden Row
              </p>
              <h2
                className="m-text-2"
                style={{
                  color: "var(--color-3)",
                  fontSize: "clamp(1.75rem, 1.2rem + 2vw, 3rem)",
                }}
              >
                Prefer moving pictures? <b>Watch house films</b>
              </h2>
            </div>
            <Link href="/videos" className="m-btn shrink-0">
              <span className="m-btn__label">Explore Videos</span>
            </Link>
          </div>
        </section>
      </main>

      {/* Dynamic Essay Reader Modal with Live Scroll Progress & Font Switcher */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-oxblood/55 backdrop-blur-sm animate-fadeIn"
          onClick={() => setActivePost(null)}
        >
          <div
            onScroll={handleModalScroll}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border border-oxblood/15"
            style={{
              backgroundColor: "var(--color-1)",
              borderRadius: "var(--radius-1)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Sticky Progress + Controls */}
            <div
              className="sticky top-0 z-10 -mx-6 sm:-mx-10 -mt-6 sm:-mt-10 px-6 sm:px-10 py-4 mb-6 border-b border-oxblood/10 flex items-center justify-between backdrop-blur-md"
              style={{ backgroundColor: "rgba(252, 248, 243, 0.92)" }}
            >
              <div className="flex items-center gap-3">
                <span className="m-badge" style={{ color: "var(--color-3)" }}>
                  {activePost.blogType}
                </span>
                <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-oxblood/65">
                  {modalProgress}% read
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLargeText((v) => !v)}
                  title="Toggle reading text size"
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border border-oxblood/20 hover:border-crimson inline-flex items-center gap-1.5 transition-colors"
                >
                  <Type className="w-3.5 h-3.5" />
                  {largeText ? "Standard" : "Larger"}
                </button>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  aria-label="Close essay"
                  className="p-2 rounded-full border border-oxblood/20 hover:bg-pink-soft transition-colors"
                  style={{ color: "var(--color-2)" }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div
                className="absolute bottom-0 left-0 h-[2px] transition-all duration-150"
                style={{
                  width: `${modalProgress}%`,
                  backgroundColor: "var(--color-3)",
                }}
              />
            </div>

            <p className="m-text-3 text-oxblood/70 mb-3">
              {activePost.author} · {activePost.date} · {activePost.readTime}
            </p>

            <h2
              className="m-text-2 mb-6"
              style={{
                color: "var(--color-3)",
                fontSize: "clamp(2rem, 1.4rem + 2.2vw, 3.2rem)",
              }}
            >
              {activePost.title} <b>{activePost.boldWord}</b>
            </h2>

            <div
              className="overflow-hidden aspect-[16/9] mb-8"
              style={{ borderRadius: "24px" }}
            >
              <img
                src={activePost.image}
                alt={activePost.alt}
                className="w-full h-full object-cover"
              />
            </div>

            <blockquote
              className="p-5 mb-7 border-l-2 italic text-lg text-oxblood/90"
              style={{
                backgroundColor: "var(--color-5)",
                borderColor: "var(--color-3)",
                borderRadius: "0 16px 16px 0",
              }}
            >
              &ldquo;{activePost.pullQuote}&rdquo;
            </blockquote>

            <div
              className={`space-y-5 leading-relaxed text-oxblood/90 transition-all ${
                largeText ? "text-lg sm:text-[20px]" : "text-base sm:text-[17px]"
              }`}
            >
              {activePost.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-oxblood/15 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => openAdjacent(-1)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold hover:text-crimson transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous essay
              </button>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-oxblood/60">
                <BookOpen className="w-4 h-4" />
                softlife Reading Room
              </span>
              <button
                type="button"
                onClick={() => openAdjacent(1)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold hover:text-crimson transition-colors"
              >
                Next essay
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
