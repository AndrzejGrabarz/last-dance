import { Notes } from "../notes";

export const metadata = { title: "Tematy do opracowania | Last Dance" };

export default function TopicsPage() {
  return (
    <Notes title="Tematy do opracowania">
      <section>
        <h2>GA4 i e-commerce</h2>
        <ul>
          <li><strong>ID zamówienia.</strong> U klienta zgłoszono problem z przekazywaniem ID. Prześledzić próbne zamówienie od sklepu przez dataLayer i GTM do parametru <code>transaction_id</code> w zdarzeniu <code>purchase</code> w GA4. Sprawdzić też ponowną wysyłkę po odświeżeniu potwierdzenia.</li>
          <li><strong>Zakładki GA4.</strong> Dla każdej zapisać ścieżkę w panelu, co warto w niej sprawdzić i wynik próby: działa, nie działa lub do sprawdzenia.</li>
        </ul>
      </section>
      <section>
        <h2>Identyfikacja użytkowników i modelowanie w GA4</h2>
        <ul>
          <li><strong>User ID collection.</strong> Sprawdzić, co zmienia włączenie ustawienia w GA4 i co trzeba skonfigurować w witrynie lub GTM, żeby przesłać własne user_id. Przetestować ruch przed logowaniem, po logowaniu i po wylogowaniu oraz wizytę tego samego konta z drugiego urządzenia.</li>
          <li><strong>User-provided data collection.</strong> Ustalić, co aktywuje przełącznik, jakie dane trzeba osobno przekazać i do czego GA4 oraz połączone Google Ads mogą je wykorzystać. Sprawdzić wymagania dotyczące zgody i haszowania oraz zweryfikować konfigurację na koncie testowym.</li>
          <li><strong>Reporting identity i modelowanie danych.</strong> Porównać tryby Blended, Observed i Device-based na tym samym raporcie. Sprawdzić, jakie sygnały wykorzystują, kiedy pojawia się modelowanie behawioralne, jak Consent Mode i dostępność danych wpływają na modelowanie oraz które metryki mogą się zmienić. Ustalić też, czy zmiana dotyczy sposobu raportowania, zbierania danych czy obu.</li>
        </ul>
      </section>
      <section>
        <h2>Google Ads</h2>
        <ul>
          <li><strong>Insights and reports.</strong> Porównać zestawy raportów w różnych typach kampanii i opisać, jakie pytania rozstrzyga każdy raport i jak czytać jego dane.</li>
          <li><strong>Zautomatyzowane komponenty konta.</strong> Sprawdzić zapamiętaną ścieżkę: Assets kampanii → trzy kropki w prawym górnym rogu → drugi raz trzy kropki w prawym górnym rogu → Account-level automated asset settings. Ustalić, jakie komponenty Google tworzy automatycznie i gdzie widać efekty.</li>
          <li><strong>Konwersje z GA4 i GTM.</strong> Porównać tworzenie konwersji przez import kluczowego zdarzenia z GA4 i przez tag konwersji Google Ads uruchamiany w GTM. Opracować test obu ścieżek i sprawdzanie podwójnego zliczania.</li>
          <li><strong>Konwersje główne i drugoplanowe.</strong> Sprawdzić, które działania są raportowane, które wpływają na stawki i czy dodanie wielu działań drugoplanowych pomaga przy optymalizacji pod jeden cel. Uwzględnić niestandardowe cele kampanii.</li>
          <li><strong>Odbiorcy.</strong> Porównać kierowanie, obserwację i sygnały o odbiorcach w różnych typach kampanii. Sprawdzić, które listy i wskazówki warto dodawać i aktualizować.</li>
          <li><strong>Urządzenia, wiek i klienci.</strong> Znaleźć podział wydatków według urządzeń i wieku. Ustalić, gdzie konfiguruje się rozróżnianie nowych i powracających klientów, jak są rozpoznawani i gdzie widać ten podział.</li>
          <li><strong>Metryki i scoring.</strong> Wybrać metryki raportowe, np. koszt, konwersje, CPA i ROAS, oraz diagnostyczne: siłę reklamy, Wynik Jakości, Wynik optymalizacji i utracony udział w wyświetleniach ze względu na budżet lub ranking reklamy. Ustalić, jaką decyzję wspiera każdy wskaźnik.</li>
          <li><strong>Ściąga ze strategii ustalania stawek.</strong> Rozpisać wybór strategii według rodzaju kampanii, celu, budżetu i danych o konwersjach. Dodać warunki przełączania oraz sposób oceny wyników po zmianie.</li>
        </ul>
      </section>
      <section>
        <h2>Tagowanie, zgody i SEO</h2>
        <ul>
          <li><strong>GTM, Google tag gateway i Google API.</strong> Porównać zwykłe podłączenie GTM z rozwiązaniem zapamiętanym jako „Gateway GTM API”. Potwierdzić nazwę, wymagania domeny, drogę danych oraz korzyści i ograniczenia. Ustalić, czy potrzebne jest także konkretne Google API.</li>
          <li><strong>sGTM i pomiar server-side.</strong> Prześledzić drogę zdarzeń do kontenera serwerowego i platform marketingowych. Sprawdzić hosting, logi testowe i przekazywanie zgód.</li>
          <li><strong>Meta Conversions API.</strong> Porównać Pixel, API oraz konfigurację łączoną. Sprawdzić, co się zyskuje, jakie dane i możliwości się traci oraz jak przetestować deduplikację.</li>
          <li><strong>Consent Mode i własny baner.</strong> Opracować integrację banera z GTM. Przetestować zachowanie tagów przy pierwszym wejściu, akceptacji, odmowie i zmianie decyzji.</li>
          <li><strong>SEO Last Dance.</strong> Sprawdzić indeksowanie, robots.txt, mapę witryny, metadane podstron, linkowanie wewnętrzne i wydajność.</li>
        </ul>
      </section>
    </Notes>
  );
}
