"use client";

import { useEffect, useState } from "react";
import styles from "./stats.module.css";

export default function Statistics() {
  const [days, setDays] = useState<number | null>(null);
  const [entries, setEntries] = useState(0);
  const [error, setError] = useState(false);

  useEffect(() => {
    function refresh() {
      try {
        const journal = JSON.parse(localStorage.getItem("last-dance.entries.v1") ?? "[]");
        if (!Array.isArray(journal)) throw new Error("Invalid journal");
        const valid = journal.filter(entry => typeof entry?.day === "string");
        setDays(new Set(valid.map(entry => entry.day)).size);
        setEntries(valid.length);
        setError(false);
      } catch {
        setError(true);
      }
    }
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, []);

  const xp = (days ?? 0) * 20;
  return (
    <>
      <header><a className="brand" href="/"><i>LD</i> Last Dance</a><nav><a href="/#dziennik">Dziennik</a></nav></header>
      <main className={styles.dashboard}>
        <h1>Statystyka</h1>
        {error ? <p>Nie udało się odczytać dziennika z tej przeglądarki.</p> : days === null ? <p>Wczytywanie dziennika…</p> : (
          <>
            <section className={styles.level}>
              <h2>Poziom {1 + Math.floor(xp / 100)}</h2>
              <p>{xp} XP łącznie · Do kolejnego poziomu: {100 - xp % 100} XP</p>
              <progress aria-label="Postęp do kolejnego poziomu" max={100} value={xp % 100} />
              <p>Każdy dzień z wpisem daje 20 XP. Co 100 XP zdobywasz poziom.</p>
            </section>
            <dl className={styles.metrics}>
              <div><dt>Dni aktywności</dt><dd>{days}</dd></div>
              <div><dt>Wpisy w dzienniku</dt><dd>{entries}</dd></div>
            </dl>
            <p>Dane pochodzą z dziennika w tej przeglądarce.</p>
            <a href="/#dziennik">{entries ? "Otwórz dziennik" : "Dodaj pierwszy wpis"}</a>
          </>
        )}
      </main>
    </>
  );
}
