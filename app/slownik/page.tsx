import { Notes } from "../notes";
import entries from "./entries.json";

export const metadata = { title: "Słownik pojęć | Last Dance" };

const sections = [...new Set(entries.map(entry => entry.section))];

export default function GlossaryPage() {
  return (
    <Notes title="Słownik pojęć">
      <section>
        <h2>AI Engineering</h2>
        <a href="/slownik/harness-engineering"><strong>Harness engineering</strong> →</a>
        <p>Co łączy magazyn z pracą agentów AI? Od głosówki do sprawdzonego hasła w Last Dance.</p>
      </section>
      {sections.map(section => (
        <section key={section}>
          <h2>{section}</h2>
          <dl>
            {entries.filter(entry => entry.section === section).map(({ term, description }) => (
              <div key={term}>
                <dt><strong>{term}</strong></dt>
                <dd>{description}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </Notes>
  );
}
