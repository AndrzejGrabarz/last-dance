# 02 — Słownik, tematy i wdrożenia w Last Dance

9 grudnia 2026

Projekt na Pulpicie miał stronę główną, Statystykę i słownik w dokumentacji. Dodaliśmy trzy podstrony w menu. Słownik pokazuje hasła z [dokumentacji projektu](SLOWNIK.md). Tematy służą do opracowania zagadnień, a Wdrożenia zawierają listę prac w Last Dance.

Użytkownik zgłosił problem z przekazywaniem ID zamówienia do GA4 u klienta i zapamiętał ścieżkę do zautomatyzowanych komponentów Google Ads przez dwa menu z trzema kropkami. Obie rzeczy czekają na sprawdzenie. Nazwy integracji Google oraz funkcji rozpoznawania nowych klientów również wymagają potwierdzenia.

Pierwszy krok w pomiarze to prześledzenie jednego testowego ID zamówienia od sklepu przez tag do zdarzenia purchase w GA4.

## Kolejne zadania zapisane w planie wdrożeń

### Praca z agentami i domena

- **Szablon promptu i zasady repozytorium.** Wypracować szablon obejmujący cel, kontekst, zakres, ograniczenia i kryteria odbioru. Ustalić, jak agent przed zmianą sprawdza zasady repozytorium, a po zmianie weryfikuje wynik i opisuje otwarte kwestie. Określić zakres samodzielnych zmian i czynności wymagające decyzji właściciela.
- **Domena i panel Copter.** Kupić domenę dla Last Dance i podłączyć ją do witryny. Po podpięciu potwierdzić nazwę panelu zapamiętanego jako „Copter”, przejrzeć jego możliwości i spisać dostępne ustawienia.

### Debugowanie pomiaru na żywo

- **Narzędzia do porównania.** Przećwiczyć DevTools → Network, GA4 DebugView, podgląd GTM (Tag Assistant) oraz Test Events w Meta. Spisać, na którym etapie każde narzędzie pokazuje zdarzenie i co potwierdza.
- **Panele walidacji.** Zaprojektować osobny widok na żywo dla każdej integracji. Dla zdarzenia testowego zestawić to, co Last Dance widzi u siebie, z żądaniem w Network i wynikiem po stronie platformy. Pokazać czas, identyfikator, adres docelowy, status i kod odpowiedzi oraz brakujące pola. Rozróżnić wysyłkę żądania, odpowiedź HTTP i przyjęcie zdarzenia przez platformę.
- **Identyfikatory i zgody.** Spisać parametry do sprawdzenia, w tym GCLID (identyfikator kliknięcia reklamy Google), gcd (sygnał Consent Mode) oraz identyfikatory zdarzenia i zamówienia, gdy występują. Zweryfikować interpretację gcd, w tym zapamiętany zapis z trzema jedynkami. Dla każdej integracji opisać oczekiwane wartości, statusy i typowe błędy.

### Treści, interakcje i wydajność

- **Technologie i szybkość.** Porównać opcje dla animacji, interaktywnych wykresów i ćwiczeń na stronie. Na przykładowej lekcji porównać czas ładowania i responsywność, zwłaszcza na telefonie.
- **Audio i materiały.** Sprawdzić czytanie tekstu na głos oraz własne nagrania z poradnikami i objaśnieniami. Zaplanować strukturę dużej liczby artykułów, zdjęć i multimediów oraz sposób ich ładowania, m.in. kompresję i ładowanie poza pierwszym ekranem na żądanie.

### Rozwój platformy

- **XP i postępy.** Rozwinąć licznik XP i zaplanować śledzenie ukończonych tematów, ćwiczeń i wdrożeń.
- **Ścieżki nauki w stylu RPG.** Po przygotowaniu pierwszych materiałów opracować ścieżki dla osób, które dopiero wybierają kierunek. Przy każdej technologii pokazać, czego pozwala się nauczyć i jakie zadania lub projekty można potem wykonać.
- **Konta i baza danych.** W dalszym etapie zaplanować logowanie, bazę danych i zapis indywidualnych postępów, tak aby użytkownik mógł wracać do nich na różnych urządzeniach.

## Czytelność i lista zadań

Dodaliśmy wspólne style dla trzech podstron. We Wdrożeniach każde zadanie ma pole ukończenia, trzy stany postępu i wybór priorytetu. Stan zapisuje się w localStorage przeglądarki pod kluczem last-dance.implementation-tasks.v1. Sprawdzenie w przeglądarce polega na zmianie stanu i priorytetu, odświeżeniu podstrony i porównaniu wartości.

## Tematy o tożsamości w GA4

10 grudnia 2026 dopisaliśmy do podstrony Tematy do opracowania pytania o działanie przełączników User ID collection i User-provided data collection oraz o związek Reporting identity z modelowaniem behawioralnym. Pierwszy krok to rozpisanie, co włącza każdy przełącznik w panelu i co trzeba osobno skonfigurować w tagowaniu.
