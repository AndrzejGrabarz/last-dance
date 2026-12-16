# Last Dance — gdzie zacząć

Otwórz repozytorium jako folder projektu w Codexie. W nowej rozmowie sprawdź dostępność $ld-temat, $ld-research, $ld-design i $ld-sesja. W czacie uruchomionym poza repozytorium samo przejście do katalogu może nie odświeżyć listy narzędzi. Po przywołaniu projektu przeczytaj AGENTS.md i potrzebny plik SKILL.md, a dla brakujących ról użyj opisanej tam procedury zastępczej. Nie zmieniaj globalnych uprawnień.

## Minimalny kontekst

| Pytanie | Punkt wejścia | Następny krok |
|---|---|---|
| Jaki jest cel? | [Misja](../MISSION.md) | [Zasady współpracy](WSPOLPRACA.md) |
| Jak kontynuować? | Najnowsza numerowana notatka w docs | Stan Git, zatwierdzone decyzje, pierwszy otwarty krok |
| Co opracować? | [Indeks](tematy/INDEKS.md) | [Tematy](../app/tematy/page.tsx), [źródła GA4](../RESOURCES.md) |
| Jak przygotować polecenie? | [Zadanie](szablony/ZADANIE.md) | Dobierz jedną procedurę startową |
| Skąd pochodzi wniosek? | [Rejestr dowodów](szablony/DOWODY.md) | Lokalny raport dla tematu, później [hasło](szablony/HASLO.md) |
| Jak działa witryna? | [Układ](../app/layout.tsx) i [strona główna](../app/page.tsx) | app/home.module.css i importy danej trasy |
| Gdzie są pojęcia? | [Słownik roboczy pojęć technicznych](SLOWNIK.md) | [Dane strony /slownik](../app/slownik/entries.json) są osobne |
| Jak działają zadania? | [Lista](../app/wdrozenia/tasks.json) | app/wdrozenia/checklist.tsx i app/wdrozenia/page.tsx |
| Gdzie są notatki w aplikacji? | [Komponent](../app/notes.tsx) | app/notes.css i app/statystyka/page.tsx |
| Jak działa Las? | [Scena](../app/las/scene.tsx) | app/las/page.tsx, scene.module.css i public/assets/forest |
| Co jest odłożone? | [Backlog](BACKLOG.md) | Sprawdź warunek powrotu przed proponowaniem prac |

## Co pozostaje na komputerze

Wybierz krótki identyfikator tematu bez danych osobowych. Użyj docs/tematy/<id>/DOWODY.md i HASLO.md, a dla prywatnego indeksu statusów docs/prywatne/INDEKS.md. Sprawdź ścieżkę w terminalu z katalogu projektu np. `git check-ignore -v docs/tematy/przyklad/HASLO.md`. Wynik powinien zawierać regułę ignorowania. Brak wyniku wymaga wyjaśnienia przed zapisem. Nie dodawaj tych plików siłą. Ignorowanie nie chroni zawartości przed odczytem i nie zastępuje kopii zapasowej.

Nowe notatki sesji w docs są lokalne. Historyczne pliki już śledzone przez Git nadal podlegają wersjonowaniu. Do publicznego indeksu wpisuj tylko zatwierdzone materiały bez odnośników do prywatnych plików. Zmiana Markdown nie uaktualnia automatycznie aplikacji.
