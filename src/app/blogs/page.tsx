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
  Clock,
  Search,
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

export default function BlogsPage() {
  const [selectedType, setSelectedType] = useState<"All" | BlogTypeCategory>(
    "All"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [modalProgress, setModalProgress] = useState(0);
  const [largeText, setLargeText] = useState(false);

  const pageRef = useRef<HTMLDivElement>(null);
  const ideaStageRef = useRef<HTMLElement>(null);
  const revealWrapRef = useRef<HTMLDivElement>(null);
  const ideaTitleRef = useRef<HTMLDivElement>(null);
  const masterpieceTitleRef = useRef<HTMLHeadingElement>(null);
  const directoryRef = useRef<HTMLElement>(null);

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      if (selectedType !== "All" && post.blogType !== selectedType) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.boldWord.toLowerCase().includes(q) ||
        post.author.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.blogType.toLowerCase().includes(q)
      );
    });
  }, [selectedType, searchQuery]);

  const toggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // GSAP ScrollTrigger Choreography
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Pinned "FROM AN IDEA" -> "TO A MASTERPIECE" Scroll Reveal
      const stage = ideaStageRef.current;
      const revealWrap = revealWrapRef.current;
      const ideaTitle = ideaTitleRef.current;
      const masterTitle = masterpieceTitleRef.current;

      if (stage && revealWrap && ideaTitle && masterTitle) {
        const tl = gsap.timeline({
          scrollTrigger: {
            id: "blogs:idea-reveal",
            trigger: stage,
            start: "top top",
            end: "+=135%",
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          revealWrap,
          { clipPath: "inset(78% 23% 0% 23%)" },
          { clipPath: "inset(6% 4% 0% 4%)", ease: "power2.inOut", duration: 1 },
          0
        )
          .fromTo(
            ideaTitle,
            { y: 0, opacity: 1 },
            { y: -45, opacity: 0.15, ease: "power1.in", duration: 0.7 },
            0
          )
          .fromTo(
            masterTitle,
            { y: 40, opacity: 0, scale: 0.96 },
            { y: 0, opacity: 1, scale: 1, ease: "power2.out", duration: 0.75 },
            0.2
          );
      }
    });

    const refreshId = setTimeout(() => ScrollTrigger.refresh(), 160);
    return () => {
      clearTimeout(refreshId);
      mm.revert();
    };
  }, []);

  // Re-animate essay cards cleanly on category change
  useEffect(() => {
    if (typeof window === "undefined") return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".blogs__editorial-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, directoryRef);

    return () => ctx.revert();
  }, [filteredPosts]);

  // Modal keyboard controls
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
      style={{ backgroundColor: "#fcf8f2", color: "#2d2926" }}
    >
      <Navbar />

      <main className="flex-1">
        {/* ================================================================
            PART 1: "FROM AN IDEA" -> "TO A MASTERPIECE" SCROLL REVEAL
            (Aligned Architectural Pencil Sketch -> Expanding Full-Color Sanctuary)
        ================================================================ */}
        <section
          ref={ideaStageRef}
          className="relative w-full h-[100svh] overflow-hidden select-none"
          style={{ backgroundColor: "#fcf8f2" }}
        >
          {/* Base Layer: Architectural Pencil Sketch */}
          <img
            src="/images/idea-sketch.jpg"
            alt="Architectural pencil study of the sunlit arched sanctuary"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          {/* Centered Dark Serif Heading on Sketch */}
          <div
            ref={ideaTitleRef}
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
          >
            <span className="text-[11px] uppercase tracking-[0.26em] font-semibold text-[#1c1b18]/60 mb-3">
              Softlife Editorial · Blog Types
            </span>
            <h1
              className="text-4xl sm:text-6xl lg:text-7xl font-normal uppercase tracking-tight"
              style={{
                fontFamily: "var(--font-1)",
                color: "#141413",
              }}
            >
              FROM AN IDEA
            </h1>
            <p className="mt-5 text-[11px] uppercase tracking-[0.24em] text-[#1c1b18]/50">
              Scroll to reveal ↓
            </p>
          </div>

          {/* Rising & Expanding Full-Color Sanctuary Layer */}
          <div
            ref={revealWrapRef}
            className="absolute inset-0 w-full h-full will-change-[clip-path]"
            style={{ clipPath: "inset(78% 23% 0% 23%)" }}
          >
            <img
              src="/images/idea-real.jpg"
              alt="Sunlit arched indoor conservatory pool lounge"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/25" />

            <div className="absolute inset-0 flex items-center justify-center px-6 text-center pointer-events-none">
              <h2
                ref={masterpieceTitleRef}
                className="text-4xl sm:text-6xl lg:text-7xl font-normal uppercase tracking-tight drop-shadow-md"
                style={{
                  fontFamily: "var(--font-1)",
                  color: "#fcf8f2",
                }}
              >
                TO A MASTERPIECE
              </h2>
            </div>
          </div>
        </section>

        {/* ================================================================
            PART 2: INTERACTIVE BLOG DISPATCHES ARCHIVE (#fcf8f2 Cream Ground)
        ================================================================ */}
        <section
          ref={directoryRef}
          className="py-16 sm:py-24 border-t border-[#720808]/15"
          style={{
            backgroundColor: "#fcf8f2",
            color: "#720808",
            paddingLeft: "var(--space-1)",
            paddingRight: "var(--space-1)",
          }}
        >
          {/* Filter + Search Header */}
          <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-6 pb-8 border-b border-[#720808]/15 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#a10728] font-semibold mb-2">
                The Reading Room Dispatches
              </p>
              <h2
                className="text-3xl sm:text-5xl font-light uppercase tracking-tight"
                style={{ fontFamily: "var(--font-1)", color: "#a10728" }}
              >
                {selectedType === "All" ? "ALL BLOG TYPES" : selectedType}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-4">
              {/* Search Box */}
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#720808]/45" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search essays, authors..."
                  aria-label="Search essays"
                  className="w-full pl-10 pr-9 py-2 bg-white/50 border border-[#720808]/20 rounded-[4px] text-sm text-[#720808] focus:outline-none focus:border-[#a10728] transition-colors placeholder:text-[#720808]/45"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear filter"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#720808]/60 hover:text-[#a10728]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Category Filter Tabs */}
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Filter essays by blog type"
              >
                {BLOG_TYPES.map((type) => {
                  const isSelected = selectedType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setSelectedType(type)}
                      className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.16em] font-medium rounded-[4px] border transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#a10728] bg-[#a10728] text-[#fcf8f2]"
                          : "border-[#720808]/20 bg-transparent text-[#720808]/80 hover:border-[#a10728]"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Dispatches Grid */}
          {filteredPosts.length === 0 ? (
            <div className="p-12 text-center border border-[#720808]/15 rounded-[4px] bg-[#f6e6e5]/40">
              <p
                className="text-2xl mb-4"
                style={{ fontFamily: "var(--font-1)", color: "#a10728" }}
              >
                No essays match this search yet.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedType("All");
                  setSearchQuery("");
                }}
                className="px-6 py-2.5 rounded-full border border-[#a10728] text-xs uppercase tracking-[0.18em] text-[#a10728] hover:bg-[#a10728] hover:text-[#fcf8f2] transition-colors"
              >
                Show all essays
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredPosts.map((post) => {
                const isSaved = savedIds.includes(post.id);
                return (
                  <article
                    key={post.id}
                    onClick={() => {
                      setModalProgress(0);
                      setActivePost(post);
                    }}
                    className="blogs__editorial-card group cursor-pointer flex flex-col justify-between p-6 rounded-[4px] border border-[#720808]/15 bg-white/40 hover:border-[#a10728] hover:bg-[#f6e6e5]/35 transition-all duration-300"
                  >
                    <div>
                      <div className="relative overflow-hidden aspect-[4/3] mb-6 rounded-[2px]">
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
                          className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md transition-transform hover:scale-110"
                          style={{
                            backgroundColor: isSaved
                              ? "#a10728"
                              : "rgba(252, 248, 242, 0.88)",
                            color: isSaved ? "#fcf8f2" : "#720808",
                          }}
                        >
                          <Bookmark
                            className={`w-4 h-4 ${isSaved ? "fill-current" : ""}`}
                          />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="m-badge" style={{ color: "#a10728" }}>
                          {post.blogType}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.15em] text-[#720808]/60">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3
                        className="text-2xl mb-3"
                        style={{
                          fontFamily: "var(--font-1)",
                          color: "#a10728",
                        }}
                      >
                        {post.title} <b>{post.boldWord}</b>
                      </h3>

                      <p className="text-sm leading-relaxed text-[#720808]/80 mb-6">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-[#720808]/12 flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-[0.15em] text-[#720808]/65">
                        {post.author} · {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-semibold text-[#a10728] group-hover:translate-x-1 transition-transform">
                        Read <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Cross-navigation banner to Videos page */}
          <div className="mt-16 p-8 sm:p-12 rounded-[4px] border border-[#720808]/15 bg-[#fec6d3]/45 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#a10728] font-semibold mb-2">
                Next Chapter · Moving Pictures
              </p>
              <h2
                className="text-2xl sm:text-4xl font-normal uppercase tracking-tight"
                style={{ fontFamily: "var(--font-1)", color: "#a10728" }}
              >
                Experience the house <b>in motion</b>
              </h2>
            </div>
            <Link href="/videos" className="m-btn shrink-0">
              <span className="m-btn__label">Explore Videos →</span>
            </Link>
          </div>
        </section>
      </main>

      {/* Full Essay Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
          onClick={() => setActivePost(null)}
        >
          <div
            onScroll={handleModalScroll}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-10 shadow-2xl border border-[#720808]/15"
            style={{
              backgroundColor: "#fcf8f2",
              color: "#2d2926",
              borderRadius: "8px",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="sticky top-0 z-10 -mx-6 sm:-mx-10 -mt-6 sm:-mt-10 px-6 sm:px-10 py-4 mb-6 border-b border-[#2d2926]/15 flex items-center justify-between backdrop-blur-md"
              style={{ backgroundColor: "rgba(252, 248, 242, 0.94)" }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="m-badge"
                  style={{ color: "var(--color-3)" }}
                >
                  {activePost.blogType}
                </span>
                <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-[#2d2926]/70">
                  {modalProgress}% read
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setLargeText((v) => !v)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border border-[#2d2926]/20 hover:border-[#a10728] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Type className="w-3.5 h-3.5" />
                  {largeText ? "Standard" : "Larger"}
                </button>
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  aria-label="Close essay"
                  className="p-2 rounded-full border border-[#2d2926]/20 hover:bg-[#a10728] hover:text-[#fcf8f3] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div
                className="absolute bottom-0 left-0 h-[3px] transition-all duration-150"
                style={{
                  width: `${modalProgress}%`,
                  backgroundColor: "var(--color-3)",
                }}
              />
            </div>

            <p className="text-[11px] uppercase tracking-[0.18em] font-semibold text-[#2d2926]/65 mb-2">
              {activePost.author} · {activePost.date} · {activePost.readTime}
            </p>

            <h2
              className="text-3xl sm:text-5xl mb-6"
              style={{ fontFamily: "var(--font-1)", color: "var(--color-3)" }}
            >
              {activePost.title} <b>{activePost.boldWord}</b>
            </h2>

            <div className="overflow-hidden aspect-[16/9] mb-8 rounded-[4px]">
              <img
                src={activePost.image}
                alt={activePost.alt}
                className="w-full h-full object-cover"
              />
            </div>

            <blockquote
              className="p-5 mb-7 border-l-4 italic text-lg"
              style={{
                borderColor: "var(--color-3)",
                backgroundColor: "var(--color-5)",
              }}
            >
              &ldquo;{activePost.pullQuote}&rdquo;
            </blockquote>

            <div
              className={`space-y-5 leading-relaxed text-[#2d2926]/90 transition-all ${
                largeText ? "text-lg sm:text-[20px]" : "text-base sm:text-[17px]"
              }`}
            >
              {activePost.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-[#2d2926]/15 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => openAdjacent(-1)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold hover:text-[#a10728] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Previous essay
              </button>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#2d2926]/60">
                <BookOpen className="w-4 h-4" />
                softlife Reading Room
              </span>
              <button
                type="button"
                onClick={() => openAdjacent(1)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-bold hover:text-[#a10728] transition-colors cursor-pointer"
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
