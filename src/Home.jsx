import "./Home.css";

const doodles = ["✳", "♡", "⌁", "＋", "✦", "☏", "↗", "◌"];

export default function Home({ onSelectService }) {
  return (
    <main className="ak-home">
      <div className="ak-grain" aria-hidden="true" />

      {/* NAVIGATION */}
      <nav className="ak-nav">
        <a
          className="ak-wordmark"
          href="#top"
          aria-label="Android Kunjappan home"
        >
          <img
            className="ak-mascot"
            src="/kunjappan-mascot.png"
            alt="Android Kunjappan mascot"
          />
          <span className="ak-wordmark-name">
            ANDROID
            <br />
            KUNJAPPAN
          </span>
        </a>

        <div className="ak-nav-center">
          <span className="ak-nav-dot" />
          YOUR WHATSAPP SIDEKICK
        </div>

        <div className="ak-nav-services">
          <button
            className="ak-nav-service"
            onClick={() => onSelectService?.("dp")}
          >
            DP STUDIO <span>↗</span>
          </button>

          <button
            className="ak-nav-service nav-bot"
            onClick={() => onSelectService?.("bot")}
          >
            WHATSAPP BOT <span>↗</span>
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="ak-hero" id="top">
        <div className="ak-hero-copy">
          <div className="ak-overline">
            <span>INDEPENDENT WHATSAPP TOOLS</span>
            <span>NO. 001 — 2026</span>
          </div>

          <h1>
            Make
            <br />
            WhatsApp
            <br />
            <em>yours.</em>
          </h1>

          <div className="ak-hero-bottom">
            <p>
              Little tools for a more personal WhatsApp. Build your look,
              connect your number, and let the everyday stuff feel a little more
              yours.
            </p>

            <button
              className="ak-round-link"
              onClick={() => onSelectService?.("bot")}
              aria-label="Explore WhatsApp Bot"
            >
              ↘
            </button>
          </div>
        </div>

        {/* HERO ARTWORK */}
        <div
          className="ak-hero-art"
          aria-label="Decorative WhatsApp doodle illustration"
        >
          <div className="ak-art-sticker sticker-top">
            YOUR
            <br />
            SPACE
            <br />
            <b>✳</b>
          </div>

          <div className="ak-orbit orbit-a" />
          <div className="ak-orbit orbit-b" />

          <div className="ak-chat-shape chat-back">
            <span>hey!</span>
            <i>⌁</i>
          </div>

          <div className="ak-chat-shape chat-front">
            <span>
              make it
              <br />
              personal.
            </span>
            <b>↗</b>
          </div>

          <div className="ak-hero-smile">☺</div>

          <div className="ak-art-sticker sticker-bottom">
            MADE FOR
            <br />
            YOUR
            <br />
            POCKET <b>♡</b>
          </div>

          {doodles.map((d, i) => (
            <span key={i} className={`ak-doodle doodle-${i}`}>
              {d}
            </span>
          ))}

          <span className="ak-art-caption">A LITTLE MORE YOU, EVERY DAY.</span>
        </div>

        <div className="ak-hero-index">
          <span>SCROLL TO EXPLORE</span>
          <span>↓</span>
          <span>01 / 03</span>
        </div>
      </section>

      {/* MANIFESTO */}
      <section className="ak-manifesto">
        <span className="ak-section-index">[ THE IDEA ]</span>

        <p>
          Not another <span>dashboard.</span>
          <br />
          Just useful things with
          <br />
          <i>a little personality.</i>
        </p>

        <span className="ak-manifesto-note">
          TWO SMALL TOOLS.
          <br />A BETTER DAILY FLOW.
        </span>
      </section>

      {/* SERVICES */}
      <section className="ak-services" id="services">
        <div className="ak-services-heading">
          <div>
            <span className="ak-section-index">[ PICK YOUR PLAYGROUND ]</span>

            <h2>
              What are we
              <br />
              <i>making today?</i>
            </h2>
          </div>

          <span className="ak-services-count">
            02
            <br />
            WAYS IN
          </span>
        </div>

        {/* 01 — WHATSAPP BOT */}
        <article
          className="ak-service-card ak-bot-card"
          onClick={() => onSelectService?.("bot")}
        >
          <div className="ak-card-meta">
            <span>01 / AUTOMATION TOOL</span>
            <span>YOUR PERSONAL BOT</span>
          </div>

          <div className="ak-card-visual ak-bot-visual">
            <div className="ak-phone-doodle">
              <div className="phone-speaker" />

              <div className="phone-chat chat-one">
                yo! <span>09:41</span>
              </div>

              <div className="phone-chat chat-two">
                on it ✳ <span>09:41</span>
              </div>

              <div className="phone-chat chat-three">
                your bot is ready <span>09:42</span>
              </div>

              <div className="phone-input-doodle">
                Message <b>＋</b>
              </div>
            </div>

            <span className="bot-star star-a">✳</span>
            <span className="bot-star star-b">✦</span>

            <span className="bot-side-note">
              CONNECTED
              <br />
              TO YOUR
              <br />
              OWN NUMBER
            </span>
          </div>

          <div className="ak-card-foot">
            <div>
              <span className="ak-card-kicker">LET THE ROUTINE RUN</span>

              <h3>
                WhatsApp Bot<span>®</span>
              </h3>

              <p>
                Link your own number with a QR code and manage your connected
                WhatsApp accounts.
              </p>
            </div>

            <button
              className="ak-card-arrow"
              aria-label="Open WhatsApp Bot"
              onClick={(e) => {
                e.stopPropagation();
                onSelectService?.("bot");
              }}
            >
              ↗
            </button>
          </div>
        </article>

        {/* 02 — DP STUDIO */}
        <article
          className="ak-service-card ak-dp-card"
          onClick={() => onSelectService?.("dp")}
        >
          <div className="ak-card-meta">
            <span>02 / CREATIVE TOOL</span>
            <span>PROFILE PICTURE STUDIO</span>
          </div>

          <div className="ak-card-visual ak-dp-visual">
            <span className="ak-visual-note note-left">
              NO MORE
              <br />
              AWKWARD CROPS ↗
            </span>

            <div className="ak-avatar-frame">
              <div className="ak-avatar-inner">DP</div>
              <span className="avatar-spark">✳</span>
            </div>

            <span className="ak-visual-note note-right">
              YOUR PHOTO.
              <br />
              YOUR RULES.
            </span>

            <span className="ak-visual-giant">DP</span>
          </div>

          <div className="ak-card-foot">
            <div>
              <span className="ak-card-kicker">MAKE YOUR MARK</span>

              <h3>
                DP Studio<span>®</span>
              </h3>

              <p>
                Fit the full photo. Play with the background. Export a profile
                picture that actually feels like you.
              </p>
            </div>

            <button
              className="ak-card-arrow"
              aria-label="Open DP Studio"
              onClick={(e) => {
                e.stopPropagation();
                onSelectService?.("dp");
              }}
            >
              ↗
            </button>
          </div>
        </article>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-ticker">
          <div className="footer-ticker-track">
            {[0, 1].map((item) => (
              <div
                className="footer-ticker-group"
                key={item}
                aria-hidden={item === 1}
              >
                <img
                  src="/kunjappan-mascot.png"
                  alt="Android Kunjappan mascot"
                  className="footer-mascot"
                />
                <span>ANDROID KUNJAPPAN WHATSAPP BOT</span>
                <span className="ticker-dot">✳</span>
                <span>YOUR LITTLE WHATSAPP SIDEKICK</span>
                <span className="ticker-dot">✳</span>
              </div>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <a
            className="github-link"
            href="https://github.com/fawaas/"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span>↗</span>
          </a>

          <span className="copyright">© 2026 MOHD FAWAS</span>
        </div>
      </footer>
    </main>
  );
}
