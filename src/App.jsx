import { useEffect, useState } from "react";

const BACK_ASSET_1 = "/assets/flipped/1.svg";
const BACK_ASSET_2 = "/assets/flipped/2.svg";
const BACK_ASSET_3 = "/assets/flipped/3.svg";
const BACK_ASSET_4 = "/assets/flipped/4.svg";
const BACK_ASSET_5 = "/assets/flipped/5.svg";
const BACK_ASSET_6 = "/assets/flipped/6.svg";

const CARD_DEFS = [
  { id: "l-1", x: 79, y: 93, w: 283, radius: 12, backType: "heroSymbol" },
  { id: "l-2", x: 372, y: 93, w: 160, radius: 12 },
  { id: "l-3", x: 542, y: 93, w: 109, radius: 12 },
  { id: "l-4", x: 79, y: 372, w: 160, radius: 12 },
  { id: "l-5", x: 249, y: 372, w: 283, radius: 12, backType: "stigo" },
  { id: "l-6", x: 542, y: 372, w: 109, radius: 12 },
  { id: "l-7", x: 79, y: 651, w: 283, radius: 12, backType: "specificIntelligence" },
  { id: "l-8", x: 372, y: 651, w: 279, radius: 12, backType: "mark" },
  { id: "r-1", x: 1274, y: 93, w: 147, radius: 12 },
  { id: "r-2", x: 1431, y: 93, w: 270, radius: 20, backType: "nonStopLearning" },
  { id: "r-3", x: 1711, y: 93, w: 130, radius: 12 },
  { id: "r-4", x: 1273, y: 372, w: 291, radius: 12, backType: "logits" },
  { id: "r-5", x: 1574, y: 372, w: 97, radius: 20 },
  { id: "r-6", x: 1681, y: 372, w: 160, radius: 12 },
  { id: "r-7", x: 1273, y: 651, w: 194, radius: 12, backType: "rl" },
  { id: "r-8", x: 1477, y: 651, w: 87, radius: 12 },
  { id: "r-9", x: 1574, y: 651, w: 269, radius: 20, backType: "network" },
];

const HORIZONTAL_LINES = [70, 945, 1044, 1080];
const DESKTOP_BASE_SCALE = 0.9;

const VERTICAL_LINES = [
  { x: 60, y: 94.5, h: 827.5 },
  { x: 1860, y: 94.5, h: 827.5 },
  { x: 191, y: 950.5, h: 81 },
  { x: 1728, y: 950.5, h: 81 },
];

export default function App() {
  const [pinnedCards, setPinnedCards] = useState(() => new Set());
  const allCardsFlipped = pinnedCards.size === CARD_DEFS.length;

  useEffect(() => {
    const updateScale = () => {
      const scale = Math.min(1, (window.innerWidth / 1920) * DESKTOP_BASE_SCALE);
      document.documentElement.style.setProperty("--landing-scale", scale.toFixed(4));
    };

    updateScale();
    window.addEventListener("resize", updateScale);

    return () => {
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const handleLogoReset = () => {
    setPinnedCards(() => new Set());

    if (typeof document !== "undefined") {
      const forms = document.querySelectorAll(".waitlist-form, .all-flipped-form");
      forms.forEach((form) => form.reset());
    }

    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  };

  const handleCardClick = (cardId) => {
    setPinnedCards((prev) => {
      const next = new Set(prev);
      if (next.has(cardId)) next.delete(cardId);
      else next.add(cardId);
      return next;
    });
  };

  const renderBackContent = (card) => {
    switch (card.backType) {
      case "heroSymbol":
        return (
          <img
            className="card-back-asset card-back-asset-1"
            src={BACK_ASSET_1}
            alt=""
            aria-hidden="true"
          />
        );
      case "stigo":
        return (
          <img className="card-back-asset card-back-asset-4" src={BACK_ASSET_4} alt="" aria-hidden="true" />
        );
      case "specificIntelligence":
        return (
          <p className="card-back-label card-back-specific">
            <span>SPECIFIC</span>
            <span>INTELLIGENCE</span>
          </p>
        );
      case "mark":
        return (
          <img
            className="card-back-asset card-back-asset-5"
            src={BACK_ASSET_5}
            alt=""
            aria-hidden="true"
          />
        );
      case "nonStopLearning":
        return (
          <div className="card-back-tv" aria-hidden="true">
            <div className="card-back-tv-screen">
              <div className="card-back-tv-x">
                <div className="card-back-tv-y">
                  <img
                    className="card-back-tv-logo"
                    src="/assets/flipped/5.svg"
                    alt=""
                    draggable="false"
                  />
                </div>
              </div>
            </div>
          </div>
        );
      case "logits":
        return (
          <img
            className="card-back-asset card-back-asset-6"
            src={BACK_ASSET_6}
            alt="Logits"
          />
        );
      case "rl":
        return (
          <img
            className="card-back-asset card-back-asset-3"
            src={BACK_ASSET_3}
            alt=""
            aria-hidden="true"
          />
        );
      case "network":
        return (
          <img
            className="card-back-asset card-back-asset-2"
            src={BACK_ASSET_2}
            alt=""
            aria-hidden="true"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="landing-stage">
      <main className="landing-canvas" aria-label="Logits landing page">
        <header className="top-bar">
          <button
            type="button"
            className="logo logo-button"
            aria-label="Return to home default"
            onClick={handleLogoReset}
          >
            <img className="logo-mark" src="/assets/logo-mark.svg" alt="" draggable="false" />
            <img className="logo-type" src="/assets/logo-type.svg" alt="Logits" draggable="false" />
          </button>
        </header>

        <section
          className={`figure-grid${allCardsFlipped ? " is-cleared" : ""}`}
          aria-label="Interactive cards"
        >
          {CARD_DEFS.map((card) => (
            <button
              key={card.id}
              type="button"
              className={`figure-card${card.radius === 20 ? " radius-20" : ""}${pinnedCards.has(card.id) ? " is-pinned" : ""}`}
              style={{ left: card.x, top: card.y, width: card.w }}
              onClick={() => handleCardClick(card.id)}
              aria-pressed={pinnedCards.has(card.id)}
              aria-label={`Card ${card.id}`}
            >
              <span className="figure-card-inner">
                <span className="figure-face figure-front" />
                <span className="figure-face figure-back">{renderBackContent(card)}</span>
              </span>
            </button>
          ))}
        </section>

        <section
          className={`all-flipped-reveal${allCardsFlipped ? " is-visible" : ""}`}
          aria-hidden={!allCardsFlipped}
        >
          <div className="all-flipped-single">
            <img
              className="all-flipped-mark"
              src="/assets/flipped/7.svg"
              alt=""
              aria-hidden="true"
              draggable="false"
            />
            <article className="all-flipped-copy">
              <p className="all-flipped-copy-line">
                You found the hidden layer. That kind of curiosity is exactly what we build for. Join the
                waitlist for priority API access and free credits.
              </p>
            </article>

            <form className="all-flipped-form" onSubmit={handleSubmit}>
              <label className="sr-only" htmlFor="special-access-email">
                Special access email
              </label>
              <input
                id="special-access-email"
                name="specialAccessEmail"
                type="email"
                autoComplete="email"
                placeholder="Get priority access"
              />
              <button type="submit">Join waitlist</button>
            </form>
          </div>
        </section>

        <section className={`center-panel${allCardsFlipped ? " is-shifted" : ""}`} aria-label="Core message">
          <h1 className="center-eyebrow">
            <span>THE FRONTIER IS SHIFTING FROM</span>
            <span>GENERAL MODELS</span>
            <span>TO SPECIFIC BEHAVIOR.</span>
          </h1>

          <div className="center-copy">
            <p className="copy-p1">
              <span className="trk-048">The biggest gains now come from RL because </span>
              <br />
              <span>the future is many models, each purpose tuned to its </span>
              <br />
              <span className="trk-n016">objective. If you can measure it, RL can optimize it.</span>
            </p>
            <p className="copy-p2">
              What matters now is research throughput:
              <br />
              how fast you can iterate, test ideas, and recover
              <br />
              from mistakes.
            </p>
            <p className="copy-p3">
              <span className="trk-032">Logits is the fastest and most affordable way to </span>
              <br />
              <span className="trk-064">post train models for researchers and developers.</span>
              <br />
              <span>Use simple primitives to implement custom RL runs</span>
              <br />
              <span className="trk-n016">and iterate quickly while we handle the execution layer </span>
              <br />
              <span className="trk-n016">behind the scenes.</span>
            </p>
            <p className="copy-p4">
              <span className="trk-n032">Focus on what excites you and leave the heavy lifting </span>
              <br />
              <span>of training infrastructure to us.</span>
            </p>
          </div>
        </section>

        <footer className="waitlist-row">
          <p className="waitlist-copy">
            We are launching a flexible API for post-training language models soon. If you are looking for
            reliable, easy-to-use pipelines that enables personalized intelligence, sign up to our waitlist here!
          </p>

          <form className="waitlist-form" onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="waitlist-email">
              Email
            </label>
            <input
              id="waitlist-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="|Enter your email address"
            />
            <button type="submit">Join waitlist</button>
          </form>
        </footer>

        {HORIZONTAL_LINES.map((top) => (
          <div key={`h-${top}`} className="line line-h" style={{ top }} />
        ))}

        {VERTICAL_LINES.map((line) => (
          <div
            key={`v-${line.x}-${line.y}`}
            className="line line-v"
            style={{ left: line.x, top: line.y, height: line.h }}
          />
        ))}
      </main>
    </div>
  );
}
