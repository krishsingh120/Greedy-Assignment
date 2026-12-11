"use client";

import { useRef, useState } from "react";
import { BLOG_POSTS, MEMORIES_REELS } from "@/data/media";

interface MemoriesAndBlogProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export function MemoriesAndBlog({ onOpenChat }: MemoriesAndBlogProps) {
  const reelsRef = useRef<HTMLDivElement>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);

  const scrollReels = (direction: "prev" | "next") => {
    const el = reelsRef.current;
    if (!el) return;
    const offset = direction === "next" ? 360 : -360;
    el.scrollBy({ left: offset, behavior: "smooth" });
  };

  const togglePlay = (id: string, videoEl: HTMLVideoElement | null) => {
    if (!videoEl) return;
    if (playingId === id && !videoEl.paused) {
      videoEl.pause();
      setPlayingId(null);
    } else {
      const container = reelsRef.current;
      container?.querySelectorAll("video").forEach((v) => {
        if (v !== videoEl) v.pause();
      });
      videoEl.play().catch(() => {});
      setPlayingId(id);
    }
  };

  return (
    <>
      <section className="wrap block" id="memories">
        <div className="block-head">
          <div>
            <p className="label">Memories</p>
            <h2 className="h2">From the plane door</h2>
          </div>
          <div className="head-actions">
            <div className="reel-nav">
              <button
                type="button"
                className="round-btn"
                aria-label="Scroll reels left"
                onClick={() => scrollReels("prev")}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="round-btn"
                aria-label="Scroll reels right"
                onClick={() => scrollReels("next")}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="reels" ref={reelsRef} role="region" aria-label="Reels from jumpers">
          {MEMORIES_REELS.map((reel) => {
            const isPlaying = playingId === reel.id;
            return (
              <figure
                key={reel.id}
                className="reel-card"
                onClick={(e) => {
                  const vid = e.currentTarget.querySelector("video");
                  togglePlay(reel.id, vid);
                }}
              >
                <video
                  muted
                  loop
                  playsInline
                  preload="none"
                  poster={reel.posterUrl}
                  src={reel.url}
                  aria-label={`${reel.title} in ${reel.countryName}: ${reel.caption}`}
                />
                <div className="reel-scrim" aria-hidden="true" />
                <span className="reel-loc">
                  <img
                    src={`https://cdn.jsdelivr.net/npm/flag-icons@7.2.3/flags/1x1/${reel.countryCode}.svg`}
                    alt=""
                    width={16}
                    height={16}
                    loading="lazy"
                  />
                  {reel.countryName}
                </span>
                {!isPlaying && (
                  <button
                    type="button"
                    className="reel-play-btn"
                    aria-label={`Play ${reel.title} video`}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5.5v13l11-6.5z" />
                    </svg>
                  </button>
                )}
                <figcaption>
                  <strong>{reel.title}</strong>
                  <span>{reel.caption}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <section className="wrap block" id="blog" aria-labelledby="blogTitle">
        <div className="block-head">
          <div>
            <p className="label">From the blog</p>
            <h2 className="h2" id="blogTitle">
              Read before you jump
            </h2>
          </div>
        </div>

        <ul className="stories">
          {BLOG_POSTS.map((post) => (
            <li key={post.slug} className="story">
              <button
                type="button"
                className="story-link text-left w-full border-0 bg-transparent p-0"
                onClick={() => onOpenChat(`Tell me about: ${post.title}`)}
              >
                <div className="story-img">
                  <img src={post.imageUrl} alt={post.imageAlt} loading="lazy" />
                </div>
                <h3>{post.title}</h3>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
