"use client";

interface FinaleAndFooterProps {
  onOpenChat: (initialPrompt?: string) => void;
}

export function FinaleAndFooter({ onOpenChat }: FinaleAndFooterProps) {
  return (
    <>
      <section className="finale" id="contact">
        <img
          className="finale-bg"
          src="https://images.unsplash.com/photo-1659221876406-31a3746f41b9?auto=format&fit=crop&w=2400&q=80"
          alt="Skydivers descending under parachute"
          loading="lazy"
        />
        <div className="wrap finale-cta">
          <h2>
            Nervous?
            <br />
            Good.
            <br />
            Ask away.
          </h2>
          <p>
            The questions first-timers ask most. Anything else, leave your number and a real
            person calls you back.
          </p>
          <button
            type="button"
            className="btn btn-dark btn-wa"
            onClick={() => onOpenChat()}
          >
            Ask us anything
          </button>
        </div>
      </section>

      <footer className="footer-band">
        <div className="wrap footer">
          <div className="footer-grid">
            <div className="footer-brand">
              <p className="brand-dark">
                <img
                  src="https://v2studio.greedyadventures.com/brand/greedy-adventures.png"
                  alt="Greedy Adventures"
                  className="logo-invert"
                  width={87}
                  height={40}
                />
              </p>
            </div>

            <div>
              <h4>Destinations</h4>
              <a href="#destinations">Pattaya</a>
              <a href="#destinations">Nepal</a>
              <a href="#destinations">Mount Abu</a>
              <a href="#destinations">Dubai</a>
            </div>

            <div>
              <h4>Company</h4>
              <a href="#memories">Memories</a>
              <a href="#blog">Blog</a>
              <button
                type="button"
                onClick={() => onOpenChat("I would like to speak with a human representative.")}
              >
                Contact us
              </button>
            </div>

            <div>
              <h4>Help</h4>
              <button
                type="button"
                onClick={() => onOpenChat("What is your weather and cancellation policy?")}
              >
                Cancellations
              </button>
              <button
                type="button"
                onClick={() => onOpenChat("I want to book my first tandem jump.")}
              >
                Book a jump
              </button>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Greedy Adventures</span>
            <nav aria-label="Legal">
              <a href="#main">Privacy</a>
              <a href="#main">Terms</a>
            </nav>
          </div>
        </div>
      </footer>
    </>
  );
}
