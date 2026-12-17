import styles from "./home.module.css";
import Script from "next/script";

export default function Home() {
  return (
    <div className={styles.home}>
      <header>
        <a className="brand" href="/" aria-label="Last Dance — strona główna">
          <svg width="48" height="48" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="32" cy="32" r="25" /><path d="M8 32q24-29 48 0-24 29-48 0Z" /><circle cx="32" cy="32" r="6" /></svg>
        </a>
        <nav style={{ flexWrap: "wrap" }}>
          <a href="/lessons/01-ga4.html">Dokumentacja GA4</a>
          <a href="#dziennik">Dziennik</a>
          <a href="/statystyka">Statystyka</a>
          <a href="/wspolpraca-z-ai">Współpraca z AI</a>
          <a href="/slownik">Słownik</a>
          <a href="/tematy">Tematy do opracowania</a>
          <a href="/wdrozenia">Wdrożenia</a>
          <a href="/las">Las</a>
        </nav>
      </header>
      <main>
        <section className="hero">
          <div className="intro">
            <p className="kicker">Marketing / Laboratorium nauki</p>
            <h1>
              Last
              <br />
              <em>Dance.</em>
            </h1>
            <p className="lead">
              Uczę się marketingu na własnej stronie. Zbieram własną
              dokumentację, porządkuję teorię i zapisuję wyniki samodzielnych
              wdrożeń.
            </p>
            <div className={styles.topics}>
              <a href="/lessons/01-ga4.html">
                <small>Dokumentacja</small>
                <span>GA4 i GTM</span>
              </a>
              <a href="/wspolpraca-z-ai">
                <small>Część 01 · Harness</small>
                <span>Współpraca z AI</span>
              </a>
            </div>
          </div>
          <figure>
            <img src="/assets/portret.jpg" alt="Andrzej nad górskim jeziorem" />
            <figcaption>
              <span className="kicker">Do końca 2026</span>
              <div
                id="clock"
                role="timer"
                aria-label="Czas do końca roku"
              ></div>
            </figcaption>
          </figure>
        </section>
        <section className="journal" id="dziennik">
          <div>
            <p className="kicker">Dziennik nauki</p>
            <h2>Co dziś zrobiłem?</h2>
            <p>
              Dodaj datę, krótką notatkę i oceń swój postęp w całym planie
              nauki.
            </p>
            <small>Wpisy zapisują się w tej przeglądarce.</small>
          </div>
          <div>
            <form id="entry">
              <label>
                Data <input id="day" required type="date" />
              </label>
              <label>
                Moja notatka
                <textarea
                  id="note"
                  required
                  maxLength={5000}
                  placeholder="Dziś udało mi się…"
                ></textarea>
              </label>
              <label>
                Postęp w planie <output id="pct">0%</output>
                <input
                  id="progress"
                  type="range"
                  defaultValue="0"
                  min="0"
                  max="100"
                />
              </label>
              <button>Zapisz wpis</button>
              <span id="status" role="status"></span>
            </form>
            <h3>Historia nauki</h3>
            <div id="history"></div>
          </div>
        </section>
      </main>
      <footer>
        Last Dance <span>Osobiste laboratorium marketingu</span>
      </footer>
      <Script src="/assets/home.js" strategy="afterInteractive" />
    </div>
  );
}
