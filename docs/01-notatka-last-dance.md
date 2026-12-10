# Last Dance · notatka 01 · 1 grudnia 2026

**Cel czatu:** przejść od folderu na pulpicie do strony aktualizowanej z GitHuba i zrozumieć, jak dołączyć własną domenę.

## Lista postępu

- [x] Odnaleźliśmy folder Last Dance na pulpicie. Zawierał stronę główną, zasoby i lekcję GA4.
- [x] Utworzyliśmy lokalne repozytorium Git na gałęzi main, ustawiliśmy podpis autora i zapisaliśmy pierwszą wersję.
- [x] Wybraliśmy prywatne konto użytkownika AndrzejGrabarz w GitHub CLI i połączyliśmy projekt z repozytorium AndrzejGrabarz/last-dance.
- [x] Przenieśliśmy stronę główną do Next.js i TypeScript, zachowaliśmy adres lekcji GA4 i sprawdziliśmy kompilację. Wersja Next.js trafiła na main.
- [x] Uzyskaliśmy dostęp do konta Cloudflare. W Workers & Pages powstał projekt last-dance połączony z repozytorium GitHuba.
- [x] Pierwsze wdrożenie działa pod adresem workers.dev. Otworzyłeś stronę w przeglądarce.
- [x] Dodaliśmy podstronę /statystyka jako test kolejnej publikacji. Liczy dni aktywności, wpisy, XP i poziom z lokalnego dziennika. Po wysłaniu zmiany zauważyłeś uruchomienie buildu w Cloudflare.
- [ ] Potwierdzić rezultat tego konkretnego wdrożenia. Otwórz dotychczasowy adres, kliknij Statystyka i sprawdź, czy widzisz poziom oraz pasek XP.
- [ ] Wybrać nazwę domeny, sprawdzić dostępność, cenę pierwszego okresu oraz odnowienia. Zarejestrować ją na właściwego abonenta.
- [ ] Uaktywnić domenę na tym samym koncie Cloudflare co Worker. Domena kupiona w Cloudflare korzysta już z jego DNS. Przy zakupie gdzie indziej dodaj domenę w Cloudflare, przepisz przydzielone serwery nazw do ustawień delegacji u rejestratora i poczekaj na status Active. Przy używanej domenie wcześniej sprawdź istniejące rekordy, szczególnie poczty. [Instrukcja DNS](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/)
- [ ] Otworzyć Workers & Pages → last-dance → Settings → Domains & Routes → Add → Custom Domain. Wpisać zarejestrowaną nazwę i zatwierdzić Add Custom Domain. Cloudflare utworzy rekord DNS i wystawi certyfikat. Jeśli ma działać również www, skonfiguruj ten adres osobno. [Instrukcja Cloudflare Workers](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)
- [ ] Otworzyć stronę i /statystyka przez HTTPS pod nową domeną. Dodać wpis testowy do dziennika, odświeżyć stronę i sprawdzić statystyki. Zapisać datę i koszt odnowienia domeny.

## Jak przeszliśmy od folderu do publicznej strony

### Po co mi Git, skoro pliki już leżą na pulpicie?

Zaczęliśmy od folderu Last Dance z plikiem index.html, zdjęciem, stylami i lekcją GA4. Chcieliśmy móc wrócić do tej wersji po przebudowie strony. W PowerShellu otwartym w folderze projektu polecenie `git init -b main` utworzyło lokalną historię o nazwie gałęzi main. Następnie `git add .` wskazało pliki do pierwszego zapisu. Przed zapisem sprawdziliśmy listę przez `git status`. Dopiero `git commit -m "Pierwsza wersja strony"` zapisało wersję z opisem. Rezultatem był lokalny commit d9e6f8c. Nadal potrzebowaliśmy sposobu, żeby Cloudflare mógł pobierać kod, nawet gdy komputer jest wyłączony.

### Dlaczego Git zapytał „Please tell me who you are”?

Komunikat pojawił się przy pierwszym commicie. Git potrzebował danych, które zapisze w historii jako podpis autora. Polecenia `git config user.name "Twój podpis"` i `git config user.email "Twój adres"` wykonane w projekcie ustawiły je dla tego repozytorium. Po ustawieniu danych wystarczyło ponowić commit. Późniejsze logowanie do GitHuba rozwiązywało osobny problem: serwis musiał sprawdzić, kto ma prawo wysyłać zmiany na dane konto.

### Skąd wziął się jednorazowy kod GitHuba i gdzie należało go wpisać?

**Sytuacja.** Pierwsza wersja strony była już zapisana na komputerze. Chcieliśmy przez terminal utworzyć repozytorium na prywatnym koncie AndrzejGrabarz. Program gh pamiętał też konto hanza-group-marketing. Trzeba było zezwolić terminalowi na działanie w imieniu właściwego użytkownika. Samo otwarcie strony GitHuba w zalogowanej przeglądarce nie wskazuje terminalowi, którego konta ma używać.

1. W PowerShellu uruchomiliśmy `gh auth login --hostname github.com --git-protocol https --web`. To rozpoczyna nowe logowanie programu gh do GitHuba za pomocą przeglądarki.
2. **Kod pojawia się w tym samym oknie PowerShella**, obok tekstu „First copy your one-time code”. GitHub wydaje go dla właśnie rozpoczętej próby logowania. Kod widziany tydzień wcześniej wygasł. Aby dostać nowy, przerywasz starą próbę przez Ctrl+C i ponownie uruchamiasz polecenie.
3. Kopiujesz aktualny kod, naciskasz Enter i otwierasz stronę autoryzacji GitHuba wskazaną przez gh. **Kod z terminala wpisujesz w przeglądarce** w pole „Enter the code displayed in the app or on the device”. Przed zatwierdzeniem sprawdzasz login widoczny na stronie.
4. Zatwierdzenie łączy tę konkretną próbę z kontem wybranym w przeglądarce. Terminal kończy logowanie, a gh może wykonywać dozwolone operacje na GitHubie. Wpisujesz `gh auth status` i sprawdzasz, czy przy AndrzejGrabarz widnieje „Active account: true”. Jeśli oba konta są już zalogowane, `gh auth switch --user AndrzejGrabarz` wybiera aktywne konto bez ponownego używania kodu.

**Co ten krok dał?** Mogliśmy utworzyć repozytorium na właściwym koncie. Sam kod niczego nie publikował. Jego rola skończyła się po zatwierdzeniu logowania. [Instrukcja gh auth login](https://cli.github.com/manual/gh_auth_login)

### Jak pliki trafiły z pulpitu do Cloudflare?

Najpierw utworzyliśmy repozytorium AndrzejGrabarz/last-dance na GitHubie. Lokalny Git zapamiętał je jako origin. Polecenie `git push origin main` oznacza „wyślij zapisane commity z gałęzi main do tego repozytorium”. Kontrola: po otwarciu repozytorium na GitHubie widać pliki i ostatni commit. Później przenieśliśmy stronę główną do Next.js, sprawdziliśmy jej kompilację i ta wersja również trafiła na main.

W panelu Cloudflare pojawiła się opcja klonowania publicznego repo przez URL zakończony .git. Celem było jednak stałe połączenie z istniejącym repozytorium. Właściwą operacją było wybranie konta i repozytorium przez integrację GitHub. Od tej chwili Cloudflare ma skąd pobierać wersję źródłową. Workers Builds przygotowuje aplikację, a Workers obsługuje jej publiczny adres.

### Po czym poznać, że działa automatyczna publikacja?

„Build completed” oznacza, że etap przygotowania aplikacji się udał. Pierwszą publikację potwierdziłeś, otwierając Last Dance pod adresem workers.dev. Potem celowo dodaliśmy łatwo rozpoznawalną zmianę: podstronę Statystyka. Zobaczyłeś w panelu, że Cloudflare buduje wersję zawierającą tę zmianę. Ostatni test polega na otwarciu /statystyka pod publicznym adresem i sprawdzeniu, czy widać poziom i XP. W tym czacie potwierdziliśmy rozpoczęcie tego buildu. Wynik ostatniego testu pozostaje otwarty.

Przy tym teście wystąpił problem z wysłaniem commitu z sesji Codexa. Kod był gotowy, lecz środowisko nie mogło skorzystać z poświadczeń konta. Historię błędu i polecenie pozwalające rozpoznać ten przypadek zapisaliśmy w [słowniku](SLOWNIK.md).

### Co zmieni zakup domeny?

Strona działa już dziś, bo Worker umie odpowiedzieć przeglądarce pod przydzielonym adresem. Rejestrując domenę, uzyskasz prawo posługiwania się wybraną nazwą przez opłacony okres. Rejestrator utrzymuje rejestrację, DNS pomaga przeglądarce odnaleźć usługę, a Worker dostarcza stronę. Po aktywacji domeny w Cloudflare przypiszesz nazwę do tego samego Workera. Pliki dalej będą pobierane z main przy kolejnych wdrożeniach. Dokładna ścieżka w panelu i test HTTPS są w liście postępu powyżej.

Pamiętaj o dzienniku: przeglądarka przechowuje wpisy dla konkretnego adresu. Pierwsze otwarcie nowej domeny może pokazać 0 XP, choć na workers.dev nadal zobaczysz wcześniejszą historię.

## Początek kolejnej sesji

Otwórz działającą stronę, sprawdź /statystyka i zapisz wynik. Potem wybierz nazwę domeny oraz porównaj cenę jej rejestracji i odnowienia. Wybranie nazwy jest pierwszą decyzją potrzebną do zakupu.
