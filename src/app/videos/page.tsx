"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Film,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Repeat,
  Search,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { videoStories, VideoStory } from "@/data/portfolioData";

const VIDEO_CATEGORIES: Array<
  "All" | "Morning Club" | "Movement" | "Supper Club" | "Reading Room"
> = ["All", "Morning Club", "Movement", "Supper Club", "Reading Room"];

function formatSeconds(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function VideosPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | VideoStory["category"]
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeVideo, setActiveVideo] = useState<VideoStory>(videoStories[0]);
  const [hoveredVideoId, setHoveredVideoId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [theatreMode, setTheatreMode] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const pageRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLVideoElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const stageVideoBoxRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return videoStories.filter((v) => {
      if (selectedCategory !== "All" && v.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.boldWord.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.director.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  // Master page & scroll choreography
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    const container = pageRef.current;
    if (!container) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              id: "videos:progress",
              trigger: container,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.2,
            },
          }
        );
      }

      const ruleLines = container.querySelectorAll(".videos__rule-line");
      if (ruleLines.length) {
        gsap.from(ruleLines, {
          scaleX: 0,
          duration: 1.2,
          ease: "power3.inOut",
          stagger: 0.1,
        });
      }

      gsap.fromTo(
        ".videos__hero-item",
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.1,
          ease: "expo.out",
        }
      );

      const emboldenWord = container.querySelector(".videos__embolden");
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

      const marquee = container.querySelector(".videos__marquee-track");
      if (marquee) {
        gsap.fromTo(
          marquee,
          { xPercent: -18 },
          {
            xPercent: 4,
            ease: "none",
            scrollTrigger: {
              id: "videos:marquee",
              trigger: marquee,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }

      const crossBanner = container.querySelector(".videos__cross-banner");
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

  // GSAP stage transition when active film changes
  useEffect(() => {
    if (typeof window === "undefined") return;
    const stage = stageRef.current;
    const box = stageVideoBoxRef.current;
    if (!stage) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage.querySelectorAll(".stage__stagger"),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.07,
          ease: "power3.out",
        }
      );
      if (box) {
        gsap.fromTo(
          box,
          { scale: 0.96, clipPath: "inset(6% 0% 6% 0% round 28px)" },
          {
            scale: 1,
            clipPath: "inset(0% 0% 0% 0% round 28px)",
            duration: 0.95,
            ease: "expo.out",
          }
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [activeVideo.id]);

  // Cards setdown choreography when filtered list updates
  useEffect(() => {
    if (typeof window === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);
    const grid = gridRef.current;
    if (!grid) return;

    const cards = Array.from(grid.querySelectorAll<HTMLElement>(".videos__card"));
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
  }, [filteredVideos]);

  const handleSelectVideo = (video: VideoStory, shouldScroll = true) => {
    setActiveVideo(video);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
    if (shouldScroll) {
      stageRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setTimeout(() => {
      if (playerRef.current) {
        playerRef.current.load();
        playerRef.current.play().catch(() => {
          setIsPlaying(false);
        });
      }
    }, 60);
  };

  const stepChapter = (direction: -1 | 1) => {
    const idx = videoStories.findIndex((v) => v.id === activeVideo.id);
    const nextIdx = (idx + direction + videoStories.length) % videoStories.length;
    handleSelectVideo(videoStories[nextIdx], false);
  };

  const togglePlay = () => {
    const vid = playerRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play().catch(() => {});
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = playerRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  const handleScrubTimeline = (e: React.MouseEvent<HTMLDivElement>) => {
    const vid = playerRef.current;
    if (!vid || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    vid.currentTime = ratio * duration;
    setCurrentTime(vid.currentTime);
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (autoAdvance) {
      stepChapter(1);
    }
  };

  const progressPct =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={pageRef}
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--color-1)", color: "var(--color-2)" }}
    >
      {/* Top Scroll Progress Line */}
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
              className="videos__hero-item inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-oxblood/70 hover:text-crimson transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to the house
            </Link>
            <span
              className="videos__hero-item m-badge"
              style={{ color: "var(--color-3)" }}
            >
              House Films · {videoStories.length} Chapters
            </span>
          </div>

          <div
            className="m-rule mb-8"
            style={{ color: "var(--color-3)" }}
          >
            <span
              className="m-rule__line videos__rule-line origin-right"
              aria-hidden="true"
            />
            <span className="m-rule__label">16mm &amp; Digital Reels</span>
            <span
              className="m-rule__line videos__rule-line origin-left"
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-10 border-b border-oxblood/15">
            <div className="lg:col-span-8 videos__hero-item">
              <h1 className="m-text-2" style={{ color: "var(--color-3)" }}>
                Inside the house,{" "}
                <b className="videos__embolden inline-block">in motion</b>
              </h1>
            </div>
            <div className="lg:col-span-4 videos__hero-item">
              <p className="m-text-6 text-oxblood/85">
                Hover any chapter card to preview live motion, or screen each
                film inside the interactive cinema stage below.
              </p>
            </div>
          </div>
        </section>

        {/* Scroll-Scrubbed Kinetic Chapter Ribbon */}
        <div
          className="overflow-hidden py-7 sm:py-9 select-none border-b border-oxblood/10"
          aria-hidden="true"
        >
          <p
            className="videos__marquee-track whitespace-nowrap font-serif tracking-tight uppercase text-2xl sm:text-4xl lg:text-5xl opacity-25"
            style={{ color: "var(--color-3)" }}
          >
            Morning Club · Slow Reformer · Candlelit Supper · Reading Room ·
            14 Linden Row · 16mm Reels · Morning Club · Slow Reformer ·
          </p>
        </div>

        {/* Interactive Cinema Stage */}
        <section
          ref={stageRef}
          className="mt-10 sm:mt-14"
          style={{
            paddingLeft: "var(--space-1)",
            paddingRight: "var(--space-1)",
          }}
        >
          <div
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-6 sm:p-10 lg:p-12 border border-oxblood/10 transition-colors duration-700"
            style={{
              backgroundColor: activeVideo.surfaceBg,
              borderRadius: "var(--radius-1)",
            }}
          >
            {/* Video Player Column */}
            <div className={theatreMode ? "lg:col-span-12" : "lg:col-span-7"}>
              <div
                ref={stageVideoBoxRef}
                className="relative overflow-hidden aspect-video shadow-xl bg-oxblood/10"
                style={{ borderRadius: "28px" }}
              >
                <video
                  ref={playerRef}
                  key={activeVideo.id}
                  src={activeVideo.videoUrl}
                  poster={activeVideo.poster}
                  muted={isMuted}
                  playsInline
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onTimeUpdate={(e) =>
                    setCurrentTime(e.currentTarget.currentTime)
                  }
                  onLoadedMetadata={(e) =>
                    setDuration(e.currentTarget.duration || 0)
                  }
                  onEnded={handleVideoEnded}
                  onClick={togglePlay}
                  className="w-full h-full object-cover cursor-pointer"
                />

                {!isPlaying && (
                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={`Play ${activeVideo.title} ${activeVideo.boldWord}`}
                    className="absolute inset-0 flex items-center justify-center bg-oxblood/20 hover:bg-oxblood/10 transition-colors group"
                  >
                    <span
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: "var(--color-3)",
                        color: "var(--color-1)",
                      }}
                    >
                      <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-1 fill-current" />
                    </span>
                  </button>
                )}

                {/* Top Overlay Status Pill */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <span
                    className="px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.16em] font-semibold backdrop-blur-md"
                    style={{
                      backgroundColor: "rgba(252, 248, 243, 0.88)",
                      color: "var(--color-2)",
                    }}
                  >
                    {isPlaying ? "● Playing" : "Paused"} · {activeVideo.category}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setTheatreMode((t) => !t);
                    }}
                    aria-label={
                      theatreMode ? "Exit theatre width" : "Expand theatre width"
                    }
                    className="pointer-events-auto p-2 rounded-full backdrop-blur-md transition-transform hover:scale-110"
                    style={{
                      backgroundColor: "rgba(252, 248, 243, 0.88)",
                      color: "var(--color-2)",
                    }}
                  >
                    {theatreMode ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Interactive Custom Scrub Timeline Bar */}
              <div className="mt-4 flex items-center gap-3">
                <span className="text-xs font-mono font-semibold text-oxblood/75 w-11">
                  {formatSeconds(currentTime)}
                </span>
                <div
                  role="slider"
                  tabIndex={0}
                  aria-label="Seek video timeline"
                  aria-valuemin={0}
                  aria-valuemax={Math.round(duration)}
                  aria-valuenow={Math.round(currentTime)}
                  onClick={handleScrubTimeline}
                  className="flex-1 h-2 rounded-full cursor-pointer overflow-hidden bg-oxblood/15 relative group"
                >
                  <div
                    className="h-full rounded-full transition-all duration-100"
                    style={{
                      width: `${progressPct}%`,
                      backgroundColor: "var(--color-3)",
                    }}
                  />
                </div>
                <span className="text-xs font-mono font-semibold text-oxblood/75 w-11 text-right">
                  {duration > 0 ? formatSeconds(duration) : activeVideo.duration}
                </span>
              </div>
            </div>

            {/* Active Film Details + Stage Controls */}
            <div
              className={`${
                theatreMode ? "lg:col-span-12" : "lg:col-span-5"
              } flex flex-col items-start gap-5`}
            >
              <div className="stage__stagger w-full flex flex-wrap items-center justify-between gap-3">
                <span className="m-badge" style={{ color: "var(--color-3)" }}>
                  Now Screening · {activeVideo.category}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous chapter"
                    onClick={() => stepChapter(-1)}
                    className="w-9 h-9 rounded-full border border-oxblood/25 flex items-center justify-center hover:bg-crimson hover:text-cream hover:border-crimson transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next chapter"
                    onClick={() => stepChapter(1)}
                    className="w-9 h-9 rounded-full border border-oxblood/25 flex items-center justify-center hover:bg-crimson hover:text-cream hover:border-crimson transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h2
                className="stage__stagger m-text-2"
                style={{
                  color: "var(--color-3)",
                  fontSize: "clamp(1.9rem, 1.3rem + 2.3vw, 3.3rem)",
                }}
              >
                {activeVideo.title} <b>{activeVideo.boldWord}</b>
              </h2>

              <p className="stage__stagger m-text-6 text-oxblood/85">
                {activeVideo.description}
              </p>

              <p className="stage__stagger m-text-3 text-oxblood/70">
                {activeVideo.director} · {activeVideo.date}
              </p>

              <div className="stage__stagger flex flex-wrap items-center gap-3 pt-1">
                <button type="button" onClick={togglePlay} className="m-btn">
                  <span className="m-btn__label inline-flex items-center gap-2">
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        Pause film
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        Watch film
                      </>
                    )}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  className="btn-pill-outline text-xs py-3 px-4 inline-flex items-center gap-1.5"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-4 h-4" />
                      Muted
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" />
                      Audio
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setAutoAdvance((a) => !a)}
                  className="px-4 py-3 rounded-full text-xs uppercase tracking-[0.14em] font-semibold border transition-colors inline-flex items-center gap-1.5"
                  style={{
                    backgroundColor: autoAdvance
                      ? "var(--color-2)"
                      : "transparent",
                    color: autoAdvance ? "var(--color-1)" : "var(--color-2)",
                    borderColor: autoAdvance
                      ? "var(--color-2)"
                      : "rgba(114, 8, 8, 0.3)",
                  }}
                >
                  <Repeat className="w-3.5 h-3.5" />
                  Auto-next: {autoAdvance ? "On" : "Off"}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Search + Category Filter Bar */}
        <section
          className="mt-14 sm:mt-20"
          style={{
            paddingLeft: "var(--space-1)",
            paddingRight: "var(--space-1)",
          }}
        >
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 mb-8 pb-6 border-b border-oxblood/15">
            <div className="flex flex-wrap items-center gap-4">
              <p className="m-text-3 text-oxblood/70 inline-flex items-center gap-2">
                <Film className="w-4 h-4" />
                Select a chapter
              </p>

              <div className="relative flex-1 sm:flex-none sm:w-64">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-oxblood/50" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search house films..."
                  aria-label="Search house films"
                  className="w-full pl-10 pr-9 py-2 rounded-full text-sm bg-transparent border border-oxblood/25 focus:outline-none focus:border-crimson transition-colors placeholder:text-oxblood/45"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear film search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-oxblood/60 hover:text-crimson"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter house films by club"
            >
              {VIDEO_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                const count =
                  category === "All"
                    ? videoStories.length
                    : videoStories.filter((v) => v.category === category).length;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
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
                    {category}{" "}
                    <span className="opacity-70 ml-1">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Hover-Preview Video Cards Grid */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-9"
          >
            {filteredVideos.map((video) => {
              const isCurrent = activeVideo.id === video.id;
              const isHovered = hoveredVideoId === video.id;
              return (
                <article
                  key={video.id}
                  onClick={() => handleSelectVideo(video)}
                  onMouseEnter={() => setHoveredVideoId(video.id)}
                  onMouseLeave={() =>
                    setHoveredVideoId((prev) =>
                      prev === video.id ? null : prev
                    )
                  }
                  className={`videos__card group cursor-pointer flex flex-col justify-between p-6 transition-all duration-500 hover:-translate-y-1.5 border ${
                    isCurrent
                      ? "border-crimson ring-2 ring-crimson/35 shadow-lg"
                      : "border-oxblood/10 hover:shadow-xl"
                  }`}
                  style={{
                    backgroundColor: "var(--color-5)",
                    borderRadius: "var(--radius-1)",
                  }}
                >
                  <div>
                    <div
                      className="relative overflow-hidden aspect-[4/3] mb-5 bg-oxblood/10"
                      style={{ borderRadius: "24px" }}
                    >
                      <img
                        src={video.poster}
                        alt={`${video.title} ${video.boldWord}`}
                        loading="lazy"
                        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                          isHovered ? "opacity-0" : "opacity-100"
                        }`}
                      />

                      {/* Live Silent Video Preview on Hover */}
                      {isHovered && (
                        <video
                          src={video.videoUrl}
                          autoPlay
                          muted
                          loop
                          playsInline
                          className="absolute inset-0 w-full h-full object-cover"
                        />
                      )}

                      <div
                        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                          isHovered
                            ? "opacity-0"
                            : "bg-oxblood/15 group-hover:bg-oxblood/5 opacity-100"
                        }`}
                      >
                        <span
                          className="w-12 h-12 rounded-full flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-110"
                          style={{
                            backgroundColor: isCurrent
                              ? "var(--color-2)"
                              : "var(--color-3)",
                            color: "var(--color-1)",
                          }}
                        >
                          <Play className="w-4 h-4 ml-0.5 fill-current" />
                        </span>
                      </div>

                      <span
                        className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md transition-opacity duration-200"
                        style={{
                          backgroundColor: isHovered
                            ? "rgba(161, 7, 40, 0.9)"
                            : "rgba(252, 248, 243, 0.9)",
                          color: isHovered
                            ? "var(--color-1)"
                            : "var(--color-2)",
                        }}
                      >
                        {isHovered ? "● Previewing" : "Hover preview"}
                      </span>

                      <span
                        className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wider uppercase"
                        style={{
                          backgroundColor: "rgba(252, 248, 243, 0.92)",
                          color: "var(--color-2)",
                        }}
                      >
                        {video.duration}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="m-badge"
                        style={{ color: "var(--color-3)" }}
                      >
                        {video.category}
                      </span>
                      {isCurrent && (
                        <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-crimson">
                          Loaded in stage
                        </span>
                      )}
                    </div>

                    <h3
                      className="m-text-4 mb-2"
                      style={{ color: "var(--color-3)" }}
                    >
                      {video.title} <b>{video.boldWord}</b>
                    </h3>

                    <p className="text-sm sm:text-[15px] leading-relaxed text-oxblood/80 mb-4">
                      {video.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-oxblood/15 flex items-center justify-between">
                    <span className="m-text-3 text-oxblood/70">
                      {video.date}
                    </span>
                    <span
                      className="text-xs uppercase tracking-[0.16em] font-semibold group-hover:translate-x-1 transition-transform"
                      style={{ color: "var(--color-3)" }}
                    >
                      {isCurrent ? "Screening above" : "Play film →"}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Cross-navigation banner to Blogs Type page */}
        <section
          className="mt-16 sm:mt-24"
          style={{
            paddingLeft: "var(--space-1)",
            paddingRight: "var(--space-1)",
          }}
        >
          <div
            className="videos__cross-banner p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            style={{
              backgroundColor: "var(--color-6)",
              borderRadius: "var(--radius-1)",
            }}
          >
            <div>
              <p className="m-text-3 text-oxblood/75 mb-2">
                Notes from the Reading Room
              </p>
              <h2
                className="m-text-2"
                style={{
                  color: "var(--color-3)",
                  fontSize: "clamp(1.75rem, 1.2rem + 2vw, 3rem)",
                }}
              >
                Sit down with our <b>blog essays</b>
              </h2>
            </div>
            <Link href="/blogs" className="m-btn shrink-0">
              <span className="m-btn__label">Explore Blogs Type</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
