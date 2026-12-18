import Campaign from "./Campaign";
import { Notes } from "../notes";
import styles from "./harness.module.css";

export const metadata = {
  title: "Współpraca z AI · Last Dance",
  description: "Jak organizuję pracę z AI w Last Dance? Od harnessu i kontekstu po dobór modelu i poziomu rozumowania.",
};

export default function AiCollaboration() {
  return (
    <Notes title="Współpraca z AI">
      <div className={styles.meta}>
        <span>Część 01 · Od czego zacząłem</span>
        <span>Wersja robocza</span>
      </div>
      <div className={styles.layout}>
        <nav className={styles.toc} aria-label="Pytania w pierwszej części">
          <strong>W tej części</strong>
          <a href="#harness">Czym jest harness?</a>
          <a href="#od-promptu">Od promptu do środowiska</a>
          <a href="#kontekst">Ile kontekstu?</a>
          <a href="#badanie">Mniejszy czy większy model?</a>
          <a href="#mozliwosci">Co znaczy „mocniejszy”?</a>
          <a href="#suwaki">Co robią te suwaki?</a>
          <a href="#routing">Jaki poziom do jakiego zadania?</a>
        </nav>
        <article className={styles.article}>
          <section id="harness">
            <h2>Co to właściwie jest ten harness?</h2>
            <dl className={styles.definition}>
              <dt><dfn>Harness</dfn></dt>
              <dd>System, który umożliwia modelowi AI działanie w roli agenta. Przyjmuje zadanie, przekazuje modelowi potrzebne informacje, obsługuje wywołania narzędzi i zwraca ich wyniki do modelu. Cykl może zakończyć się wykonaniem zadania, zatrzymać na prośbie o zgodę lub zostać przerwany przez błąd albo limit. Może też zapisywać przebieg zadania i umożliwiać jego wznowienie.</dd>
              <dd><small>Parafraza · <a href="https://www.anthropic.com/research/demystifying-evals-for-ai-agents">Anthropic</a> i <a href="https://developers.openai.com/api/docs/guides/agents/sandboxes">OpenAI</a></small></dd>
            </dl>
            <p>Zacząłem od tego, że chciałem sobie zorganizować pracę z AI przy tworzeniu Last Dance. Wydzieliliśmy miejsce na bazę wiedzy, ustaliliśmy zasady współpracy, stworzyliśmy agentów odpowiedzialnych za różne zadania i opisaliśmy, jak mają przekazywać sobie efekty swojej pracy.</p>
            <p>No i zacząłem się zastanawiać, czy to, co właśnie zrobiliśmy, ma już jakąś branżową nazwę.</p>
            <p>Okazuje się, że całkiem sporo z tego, czym się zajmowaliśmy, mieści się w pojęciu <a href="https://openai.com/index/harness-engineering/"><strong>Harness Engineering</strong></a>, czyli projektowania środowiska pracy agentów AI.</p>
            <p>Dla mnie to w dużej mierze optymalizacja tego środowiska. Zbieram dostępną wiedzę, narzędzia i inne zasoby, ustalam zasady korzystania z nich i zastanawiam się, jak to wszystko ze sobą połączyć, żeby wykonywać zadania szybciej, lepiej, bezpieczniej i z bardziej przewidywalnym rezultatem.</p>
          </section>

          <section id="od-promptu">
            <h2>A jak doszliśmy od pisania promptów do projektowania całego środowiska?</h2>
            <p>Początkowo, kiedy chciałem uzyskać lepszą odpowiedź od AI, zastanawiałem się przede wszystkim nad tym, jak napisać lepszego prompta. Jak precyzyjniej opisać, czego oczekuję, jakie podać przykłady, jakich użyć sformułowań. To obszar <strong>Prompt Engineeringu</strong>.</p>
            <p>Potem dochodzi kwestia tego, na jakiej wiedzy model ma pracować. Mogę mu przecież udostępnić dokumentację, materiały referencyjne, wcześniejsze ustalenia czy know-how mojej firmy. Dobieraniem informacji, które model powinien mieć do dyspozycji w danym momencie, zajmuje się <button type="button" className={styles.term} popoverTarget="context-engineering" aria-haspopup="dialog" lang="en">Context Engineering</button>.</p>
            <div className={styles.panel} id="context-engineering" popover="auto" role="dialog" aria-labelledby="context-heading">
              <div className={styles.bar}>
                <span>Last Dance · Słownik</span>
                <button type="button" popoverTarget="context-engineering" popoverTargetAction="hide" autoFocus>
                  Zamknij <span aria-hidden="true">×</span>
                </button>
              </div>
              <h3 id="context-heading" lang="en">Context Engineering</h3>
              <p>Co agent powinien mieć przed oczami, kiedy zabiera się do pracy? Inżynieria kontekstu polega na dobieraniu i porządkowaniu instrukcji, materiałów i wyników wcześniejszych działań na potrzeby kolejnego kroku.</p>
              <Campaign />
              <p>Wystarczyły dwie liczby. Polecenie mówi agentowi, co ma policzyć, a wybrane fragmenty raportu i briefu dają mu potrzebne dane.</p>
              <small>Źródło · <a href="https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents" target="_blank" rel="noopener noreferrer">Anthropic, <cite lang="en">Effective context engineering for AI agents</cite> ↗</a></small>
            </div>
            <p>Przy harnessie zaczynam się zastanawiać, ile z tego mogę przygotować raz i wykorzystywać przy kolejnych zadaniach. Czy za każdym razem muszę sam pisać szczegółowe polecenie, załączać odpowiednie pliki i pilnować kolejności wykonywania pracy?</p>
            <p>W Last Dance chciałbym móc po prostu nagrać głosówkę, nawet dość chaotyczną, a agent miałby na jej podstawie ustalić, co chcę zrobić, podzielić to na zadania i przydzielić odpowiednie zasoby. Taką funkcję w zespole agentów może pełnić <a href="https://www.anthropic.com/research/building-effective-agents">orkiestrator</a>.</p>
          </section>

          <section id="kontekst">
            <h2>Tylko ile wiedzy właściwie powinien dostać agent?</h2>
            <p>Jeżeli każdy subagent musi przeczytać cały projekt, żeby zrobić jedną drobną rzecz, to chyba przepalamy masę tokenów. Do tego model ma ograniczone <strong>okno kontekstowe</strong> (<em>context window</em>), czyli określoną ilość informacji, którą może jednocześnie przetwarzać.</p>
            <p>Pierwsza intuicja była taka, żeby maksymalnie skracać przekazywany kontekst. Tylko że jeśli agent ma zredagować moje stanowisko na podstawie rozmowy, w której kilka razy zmieniłem zdanie, to może potrzebować całego jej przebiegu.</p>
            <p>Czyli właściwie chodzi o to, żeby każdy dostał tyle informacji, ile potrzebuje do swojej pracy.</p>
            <p>Zaciekawiło mnie jednak, jak dużo można w ogóle zyskać na samym zarządzaniu kontekstem.</p>
          </section>

          <section id="badanie">
            <h2>Czy mniejszy model może sobie poradzić lepiej niż większy?</h2>
            <p>Wydawało mi się, że przy odpowiednio skomplikowanym zadaniu ciężko będzie nadrobić różnicę w możliwościach modeli samą organizacją pracy.</p>
            <p>Tymczasem w <a href="https://arxiv.org/html/2609.20804v1#S3.T3">badaniu Fan i współautorów</a> porównano między innymi wyniki agentów rozwiązujących 500 zadań programistycznych z zestawu SWE-Bench Verified przy limicie kontekstu wynoszącym 64 tysiące tokenów.</p>
            <p>W jednej konfiguracji przekroczenie limitu kończyło próbę błędem. W drugiej automatyczne streszczanie wcześniejszego kontekstu pozwalało kontynuować pracę.</p>
            <table>
              <caption>Odsetek rozwiązanych zadań</caption>
              <thead>
                <tr><th scope="col">Model</th><th scope="col">Bez obsługi przepełnienia</th><th scope="col">Ze streszczaniem kontekstu</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Nemotron-3 120B</th><td>34,0%</td><td>43,6%</td></tr>
                <tr><th scope="row">Nemotron-3 550B</th><td>29,4%</td><td>65,8%</td></tr>
              </tbody>
            </table>
            <p>Mniejszy model ze streszczaniem rozwiązał więcej zadań niż większy bez tego mechanizmu. Kiedy jednak oba korzystały ze streszczania, większy wyraźnie go wyprzedził.</p>
            <p>Co ciekawe, wzrosły również szacowane średnie koszty próby. Dla modelu 120B z 0,10 do 0,23 USD, a dla 550B z 0,97 do 1,78 USD. Część tańszych prób po prostu wcześniej kończyła się błędem.</p>
            <p>To wyniki konkretnego eksperymentu opisanego w preprincie. Koszty oszacowano według cen tokenów OpenRouter z sierpnia 2026 roku.</p>
          </section>

          <section id="mozliwosci">
            <h2>A co właściwie znaczy, że model jest mocniejszy?</h2>
            <p>Sam do tej pory wrzucałem kilka różnych rzeczy do jednego worka pod nazwą „moc obliczeniowa”.</p>
            <ul>
              <li><strong>Model Capabilities</strong> — co model potrafi i jak dobrze radzi sobie z określonymi zadaniami.</li>
              <li><strong>Model Size</strong> — rozmiar modelu, często wyrażany liczbą parametrów.</li>
              <li><strong>Training Compute</strong> — zasoby obliczeniowe wykorzystane podczas trenowania modelu.</li>
              <li><strong>Inference Compute</strong> — obliczenia wykonywane podczas korzystania z wytrenowanego modelu.</li>
              <li><strong>Test-Time Compute</strong> — obliczenia przeznaczane na rozwiązanie konkretnego zadania, w tym dodatkowe próby czy rozumowanie. To pojęcie częściowo pokrywa się z inference compute.</li>
            </ul>
            <p>No dobrze, a którą z tych rzeczy zmieniam, kiedy przestawiam w Codexie poziom z Low na High?</p>
          </section>

          <section id="suwaki">
            <h2>Co robią te suwaki?</h2>
            <p>Wcześniej słyszałem o takim parametrze jak temperatura i wydawało mi się, że to właśnie ją zmieniam, kiedy przełączam się w Codexie z Low na High.</p>
            <p>Okazuje się, że <a href="https://developers.openai.com/api/reference/python/resources/responses/methods/create"><strong>Temperature</strong></a> wpływa na losowość wyboru kolejnych tokenów podczas generowania odpowiedzi. Przy wyższej temperaturze model ma większą szansę wybrać mniej oczywistą kontynuację wypowiedzi.</p>
            <p>A to, co zmieniam w Codexie, nazywa się <a href="https://developers.openai.com/api/docs/guides/reasoning"><strong>Reasoning Effort</strong></a>, czyli poziom wysiłku, jaki model może przeznaczyć na rozumowanie nad konkretnym zadaniem.</p>
            <p>Czyli cały czas pracuję na tym samym modelu, tylko daję mu możliwość poświęcenia większej ilości obliczeń na rozwiązanie mojego problemu. Może się to wiązać z dłuższym czasem oczekiwania na odpowiedź i większym zużyciem tokenów.</p>
          </section>

          <section id="routing">
            <h2>To po co właściwie cały czas pracować na High?</h2>
            <p>Przy prostych zadaniach zdarzało mi się mieć wrażenie, że na wyższych ustawieniach model strasznie przekombinowuje i szuka dziury w całym.</p>
            <p>Przypomniało mi się też, jak kiedyś kolega podpowiedział mi, żeby w zależności od tego, co akurat robię, przełączać się między modelami i nie przepalać bezsensownie tokenów.</p>
            <p>Okazuje się, że takie podejście ma już swoją nazwę. <a href="https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-routing.html"><strong>Model Routing</strong></a> polega na dobieraniu modelu do charakteru, trudności i wymagań konkretnego zadania.</p>
            <p>A skoro w ramach jednego modelu mogę jeszcze regulować poziom rozumowania, to jak bym go dobrał do tego, co robię w Last Dance?</p>
            <table className={styles.effort}>
              <caption>Od jakiego poziomu zacząłbym w Last Dance?</caption>
              <thead>
                <tr><th scope="col">Reasoning Effort</th><th scope="col">Zadanie</th><th scope="col">Dlaczego akurat tyle?</th></tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Low</th>
                  <td>Poprawienie literówek w gotowym artykule</td>
                  <td>Zakres zmian jest wąski i łatwo sprawdzić rezultat.</td>
                </tr>
                <tr>
                  <th scope="row">Medium</th>
                  <td>Przerobienie mojej głosówki na konkretne zadania dla agentów</td>
                  <td>Trzeba wyłapać intencję, uporządkować myśli i rozpoznać, które zadania są od siebie zależne.</td>
                </tr>
                <tr>
                  <th scope="row">High</th>
                  <td>Sprawdzenie, czy wnioski, które wyciągnąłem z badania, są uzasadnione</td>
                  <td>Trzeba zrozumieć metodologię, warunki eksperymentu i ograniczenia wyników.</td>
                </tr>
                <tr>
                  <th scope="row">Extra High</th>
                  <td>Ustalenie, dlaczego cały zespół agentów pomija ważny etap pracy mimo zapisanych instrukcji</td>
                  <td>Problem może wynikać z kilku nakładających się przyczyn. Trzeba prześledzić decyzje agentów, przekazywany kontekst i zależności między instrukcjami.</td>
                </tr>
              </tbody>
            </table>
            <p>Od takiego podziału zacząłbym testy. Ciekawi mnie jednak, czy przy dobrze przygotowanym środowisku pracy część zadań, które dzisiaj przypisałbym do High, dałoby się równie dobrze wykonać na Medium albo nawet Low.</p>
            <p>I ile faktycznie udałoby się w ten sposób zaoszczędzić, gdyby doliczyć wszystkie poprawki, dodatkowe próby i czas, który sam muszę na nie poświęcić?</p>
          </section>
          <script dangerouslySetInnerHTML={{ __html: `
            document.getElementById("context-engineering").addEventListener("focusout", function (event) {
              const next = event.relatedTarget;
              if (!next || this.contains(next) || !this.matches(":popover-open")) return;
              if (next.popoverTargetElement === this && next.matches(":active")) return;
              this.hidePopover();
            });
          ` }} />
        </article>
      </div>
    </Notes>
  );
}
