import { Notes } from "../../notes";
import styles from "./harness.module.css";

export const metadata = {
  title: "Harness engineering | Słownik Last Dance",
  description: "Co łączy pracę agentów AI z organizacją magazynu? Od głosówki do sprawdzonego hasła w Last Dance.",
};

const wyniki = [
  { model: "120B", bez: 34.0, ze: 43.6, kosztBez: "0,10", kosztZe: "0,23" },
  { model: "550B", bez: 29.4, ze: 65.8, kosztBez: "0,97", kosztZe: "1,78" },
];

export default function HarnessEngineering() {
  return (
    <Notes title="Harness engineering">
      <article className={styles.article}>
        <div className={styles.meta}>
          <a href="/slownik">← Słownik</a>
          <span>AI Engineering</span>
          <time dateTime="2026-12-17">17.12.2026</time>
        </div>
        <p className={styles.lead}>
          <strong>Harness</strong> to środowisko, w którym agent AI wykonuje zadanie.
          {" "}<strong>Harness engineering</strong> to projektowanie tego środowiska.
          Ustalamy, skąd agent bierze informacje, jakich narzędzi używa, co może zrobić
          i jak sprawdzi, czy osiągnął cel. <a href="#z1">[1]</a>
        </p>

        <section>
          <h2>Jak ja to rozumiem</h2>
          <blockquote className={styles.quote}>
            <p>„Teraz bardzo mocno skojarzyło mi się z tym, co miałem na studiach.
              Tam właśnie zajmowaliśmy się optymalizacją jakichś środowisk pracy,
              ale bardziej magazynowych, czy bardziej fabrykowych […]”</p>
            <p>„Wydaje mi się, że tym jest dla mnie harness engineering, czyli taka
              optymalizacja tego środowiska pracy, żeby coś robić szybciej,
              lepiej, bezpieczniej według ustalonych reguł.”</p>
          </blockquote>
          <small>Andrzej · fragmenty głosówki</small>
          <p>W magazynie majster rozdziela zamówienia. Ktoś wcześniej zaplanował
            układ regałów, oznaczył miejsca na produkty i ustalił, kiedy skaner
            ma zgłosić pomyłkę. W Last Dance rolę majstra pełni <strong>orkiestrator</strong>,
            który rozdziela zadania i łączy wyniki. <a href="#z2">[2]</a>
            {" "}Projektowanie całego stanowiska pracy to harness engineering.</p>
        </section>

        <section>
          <h2>Od głosówki do hasła w Last Dance</h2>
          <ol className={styles.flow}>
            <li><strong>Głosówka</strong><span>Co już wiem?</span></li>
            <li><strong>Research</strong><span>Skąd to wiem?</span></li>
            <li><strong>Dwie kontrole</strong><span>Czy wniosek się broni?</span></li>
            <li><strong>Decyzja autora</strong><span>Co publikuję?</span></li>
          </ol>
          <p>Orkiestrator wyłuskuje z wypowiedzi pytanie i oddziela je od hipotezy.
            Researcher szuka dowodów. Audytor ocenia źródła, a Fact Checker niezależnie
            sprawdza wnioski. Jeśli brakuje dowodu, pytanie wraca do badacza.
            O publikacji decyduje autor. <a href="#z3">[3]</a></p>
          <details>
            <summary>Co wtedy staje się bardziej przewidywalne?</summary>
            <p>Dwa teksty mogą być napisane zupełnie inaczej. Oba powinny jednak
              przejść te same kontrole. Na przykład jeśli trzy artykuły cytują ten
              sam raport, wciąż mamy jedno badanie. Taką pomyłkę chcemy wychwycić
              za każdym razem. Sama instrukcja nie gwarantuje sukcesu.</p>
          </details>
        </section>

        <section>
          <h2>Jak sprawdzić 30 twierdzeń?</h2>
          <p><strong>Pomysł Andrzeja do przetestowania.</strong> Najpierw pogrupować
            twierdzenia, a dopiero później przekazać je do weryfikacji. W tym przykładzie
            zmieniamy poziom rozumowania w ramach jednego modelu.</p>
          <dl className={styles.levels}>
            <div><dt>Medium</dt><dd>Przegląd wszystkich 30 twierdzeń i podział według trudności.</dd></div>
            <div><dt>Low</dt><dd>25 prostych informacji do porównania z dokumentacją.</dd></div>
            <div><dt>High</dt><dd>5 wniosków wymagających oceny metodologii badań lub rozstrzygnięcia sprzeczności.</dd></div>
          </dl>
          <details>
            <summary>Czy Low i High to temperatura?</summary>
            <p><strong>Reasoning effort</strong> określa, ile wysiłku model ma przeznaczyć na rozumowanie.
              Zwiększenie tego ustawienia nie powiększa modelu. <strong>Temperatura</strong> wpływa na
              losowość wyboru kolejnych tokenów. Dostępne ustawienia zależą od modelu.
              {" "}<a href="#z4">[4]</a></p>
          </details>
        </section>

        <section>
          <h2>Czy lepszy wynik kosztuje mniej?</h2>
          <p>W jednym z eksperymentów mniejszy model ze streszczaniem kontekstu
            rozwiązał 43,6% zadań, a większy bez zarządzania kontekstem 29,4%.
            Gdy oba korzystały ze streszczania, większy osiągnął 65,8%. <a href="#z5">[5]</a></p>
          <figure className={styles.chart}>
            <figcaption>SWE-Bench Verified · okno 64K · odsetek rozwiązanych zadań i szacowany średni koszt zadania</figcaption>
            {wyniki.map(({ model, bez, ze, kosztBez, kosztZe }) => (
              <div key={model}>
                <strong>Nemotron-3 {model}</strong>
                {[bez, ze].map((value, i) => (
                  <div key={value} className={styles.bar}>
                    <span>{i ? "Streszczanie" : "Bez zarządzania"}</span>
                    <i aria-hidden="true"><b style={{ width: value + "%" }} /></i>
                    <span>{value.toFixed(1).replace(".", ",")}%</span>
                    <span>{i ? kosztZe : kosztBez} USD</span>
                  </div>
                ))}
              </div>
            ))}
          </figure>
          <p>Oba modele ze streszczaniem rozwiązały więcej zadań. W obu przypadkach
            wzrósł też szacowany średni koszt zadania. Autorzy przeliczyli zużycie
            tokenów według cen OpenRouter z sierpnia 2026 r. Próba obejmowała 500 zadań.</p>
          <details>
            <summary>Dlaczego ten wynik nie rozstrzyga, czy Low wystarczy?</summary>
            <p>Badacze zmieniali sposób zarządzania kontekstem. W wariancie bez
              zarządzania przekroczenie limitu kończyło próbę błędem.
              To porównanie dotyczy zadań programistycznych. Nie testowano tutaj
              naszego podziału 25 + 5 ani kosztów abonamentu. Żeby ocenić pomysł
              w Last Dance, trzeba porównać jakość weryfikacji i koszt wszystkich
              prób, w tym poprawek, na tych samych twierdzeniach.</p>
          </details>
        </section>

        <section className={styles.sources}>
          <h2>Źródła i materiały</h2>
          <ol>
            <li id="z1">OpenAI · <a href="https://openai.com/index/harness-engineering/">Harness engineering</a> — narzędzia i kontrola wyników.</li>
            <li id="z2">Anthropic · <a href="https://www.anthropic.com/research/building-effective-agents">Building effective agents</a> — podział pracy w modelu orchestrator–workers.</li>
            <li id="z3">Last Dance · <a href="https://github.com/AndrzejGrabarz/last-dance/blob/7d3f83908a109b58c959a22d62bcdb6a07ee0e1d/AGENTS.md">Zasady projektu</a> oraz <a href="https://github.com/AndrzejGrabarz/last-dance/blob/7d3f83908a109b58c959a22d62bcdb6a07ee0e1d/.agents/skills/ld-research/SKILL.md">procedura weryfikacji źródeł i wniosków</a>.</li>
            <li id="z4">OpenAI · <a href="https://developers.openai.com/api/docs/guides/reasoning">Reasoning effort</a> i <a href="https://developers.openai.com/api/reference/python/resources/responses/methods/create">temperature</a>.</li>
            <li id="z5">Preprint · <a href="https://arxiv.org/html/2609.20804v1#S3.T3">An Empirical Study of Harness Design for Coding Agents</a>, § 3.1, tabela 3 (T0 i T3), rys. 3.</li>
          </ol>
        </section>
      </article>
    </Notes>
  );
}
