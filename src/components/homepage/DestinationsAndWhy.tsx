"use client";

import { DESTINATIONS } from "@/data/packages";

interface DestinationsAndWhyProps {
  onSelectDestination: (destinationName: string, comingSoon: boolean) => void;
}

const WHY_ITEMS = [
  {
    title: "Vetted dropzones",
    subtitle: "Licensed. Rated. Checked.",
    tone: "sky" as const,
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 2 4 5v6.1c0 5.1 3.4 9.8 8 10.9 4.6-1.1 8-5.8 8-10.9V5l-8-3Z" />
        <path d="m9.2 12.2 2 2 3.8-4" />
      </svg>
    ),
  },
  {
    title: "Pick your date",
    subtitle: "Confirmed on WhatsApp",
    tone: "mint" as const,
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="17" rx="3" />
        <path d="M8 2v4M16 2v4M3 10h18" />
      </svg>
    ),
  },
  {
    title: "The price you see",
    subtitle: "No surprises at the desk",
    tone: "mist" as const,
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V4h9l8.6 8.6a2 2 0 0 1 0 2.8Z" />
        <circle cx="8.5" cy="8.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    title: "Free weather reschedule",
    subtitle: "Or your money back",
    tone: "sky" as const,
    icon: (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3a7 7 0 0 0-7 7h14a7 7 0 0 0-7-7Z" />
        <path d="M12 10v8a2 2 0 0 0 4 0" />
      </svg>
    ),
  },
];

export function DestinationsAndWhy({ onSelectDestination }: DestinationsAndWhyProps) {
  return (
    <>
      <section className="wrap places-block" id="destinations">
        <div className="places-head">
          <h2>Where to next?</h2>
          <a href="#experiences" className="see-more">
            Compare packages
          </a>
        </div>

        <div className="places" role="region" aria-label="Destinations">
          {DESTINATIONS.map((dest) => (
            <button
              key={dest.id}
              type="button"
              className={`place${dest.comingSoon ? " is-soon" : ""}`}
              onClick={() => onSelectDestination(dest.name, dest.comingSoon)}
            >
              <img
                className="place-img"
                src={dest.imageUrl}
                alt={dest.imageAlt}
                loading="lazy"
              />
              <div className="place-scrim" aria-hidden="true" />
              <div className="place-body">
                <img
                  className="place-flag"
                  src={dest.flagUrl}
                  alt=""
                  width={20}
                  height={20}
                  loading="lazy"
                />
                <h3 className="place-name">{dest.name}</h3>
                {dest.comingSoon ? (
                  <p className="place-soon">Coming soon</p>
                ) : (
                  <dl className="place-spec">
                    <div>
                      <dt>Altitude</dt>
                      <dd>{dest.altitude}</dd>
                    </div>
                    <div>
                      <dt>From</dt>
                      <dd>{dest.startingFrom}</dd>
                    </div>
                  </dl>
                )}
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="wrap why-block">
        <p className="label">Why</p>
        <h2 className="h2">Greedy Adventures</h2>
        <ul className="why-grid">
          {WHY_ITEMS.map((item) => (
            <li key={item.title} className="why-card">
              <div className={`why-art ${item.tone}`} aria-hidden="true">
                {item.icon}
              </div>
              <h3>{item.title}</h3>
              <p>{item.subtitle}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
