import "./notes.css";
import type { ReactNode } from "react";

export function Notes({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <header className="notes-header">
        <a className="brand" href="/"><i>LD</i> Last Dance</a>
        <nav aria-label="Materiały projektu">
          <a href="/wspolpraca-z-ai">Współpraca z AI</a>
          <a href="/slownik">Słownik</a>
          <a href="/tematy">Tematy do opracowania</a>
          <a href="/wdrozenia">Wdrożenia</a>
        </nav>
      </header>
      <main className="notes-page">
        <h1>{title}</h1>
        {children}
      </main>
    </>
  );
}
