"use client";

interface HeroSectionProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export function HeroSection({ onOpenChat }: HeroSectionProps) {
  return (
    <section className="hero">
      <img
        className="hero-bg"
        src="https://images.unsplash.com/photo-1659901992446-832c80b26354?auto=format&fit=crop&w=2800&q=80"
        alt="A camera flyer and a tandem pair in freefall high above the horizon"
      />
      <div className="hero-shade" aria-hidden="true" />

      <header className="nav" role="banner">
        <a href="#main" className="brand">
          <img
            src="https://v2studio.greedyadventures.com/brand/greedy-adventures.png"
            alt="Greedy Adventures"
            className="logo-invert"
            width={78}
            height={36}
          />
        </a>

        <nav className="nav-links" aria-label="Primary">
          <a href="#destinations">Destinations</a>
          <a href="#learn">Learn</a>
          <a href="#blog">Blog</a>
        </nav>

        <div className="nav-end">
          <button
            type="button"
            className="btn btn-glass btn-nav"
            onClick={() => onOpenChat()}
          >
            Ask assistant
          </button>
        </div>
      </header>

      <div className="hero-content">
        <h1>Find your kind of adventure</h1>
        <p className="hero-sub">Skydive around the world</p>
        <div className="hero-btns">
          <a href="#destinations" className="btn btn-white">
            Destinations
          </a>
          <a href="#learn" className="btn btn-dark">
            Learn
          </a>
        </div>
      </div>

      <a
        className="hero-scroll"
        href="#destinations"
        aria-label="Scroll to destinations"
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
          <path d="m6 9 6 6 6-6" />
        </svg>
      </a>
    </section>
  );
}
