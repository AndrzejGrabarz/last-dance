# Słownik projektu Last Dance

Zasada: dopisujemy nowe pojęcia, technologie, polecenia, czynności i zdarzenia wtedy, gdy pojawią się w pracy. Przy każdym haśle zapisujemy, przy jakiej okazji się pojawiło. Później dodajemy wyjaśnienie własnymi słowami.

## Indeks pojęć z pierwszego wdrożenia

- **GitHub Actions** — pojawiło się przy pytaniu, kto ma uruchamiać automatyczne wdrożenie po zmianie kodu.
- **Build** — w logu Cloudflare zobaczyliśmy komunikat „Success! Build completed”.
- **Deployment (wdrożenie)** — otworzyliśmy opublikowaną wersję Last Dance pod adresem workers.dev.
- **Auto-deployment (automatyczne wdrożenie)** — chcemy, żeby wysłanie zmian na GitHuba aktualizowało stronę.
- **Branch (gałąź)** — rozważaliśmy osobną gałąź do przeniesienia strony na Next.js.
- **Default branch (gałąź domyślna)** — w repozytorium Last Dance pracujemy na main.
- **Production branch (gałąź produkcyjna)** — w Cloudflare wybieraliśmy, z której gałęzi publikować stronę dla odwiedzających.
- **Klucz** — przy konfiguracji wdrożeń pojawiło się pytanie, jaki „klucz” trzeba przekazać i komu.
- **API** — skrót pojawił się w nazwie pola „API token”.
- **API token (token API)** — formularz Cloudflare pokazał „Create new token”. Do wyjaśnienia: kto potrzebuje tokenu, do czego, kiedy jest tworzony automatycznie i kiedy trzeba go przekazać samodzielnie.
- **Cloudflare** — w panelu tej usługi podłączyliśmy projekt do hostingu.
- **Cloudflare Workers** — w sekcji Workers & Pages znaleźliśmy aplikację last-dance i jej adres workers.dev.
- **Workers Builds** — nazwa pojawiła się przy sprawdzaniu połączenia repozytorium GitHub z automatycznym wdrożeniem.

## Sytuacje z pracy nad projektem

Gdy podczas pracy nad Last Dance pojawia się pytanie, wątpliwość lub błąd, dopisujemy tu krótki wpis: co chcieliśmy zrobić, co zobaczyliśmy, co to znaczy i jak sprawdzić wynik. Jeśli przyczyna jest tylko przypuszczeniem, zaznaczamy to we wpisie.

### Dlaczego Codex mógł przygotować commit, ale nie mógł go wysłać?

**Sytuacja.** Podstrona Statystyka przeszła kompilację. W kopii roboczej powstał commit `fd00039`. Próba wysłania go na GitHuba zakończyła się błędem `could not read Username`. GitHub nadal pokazywał na `main` wcześniejszy commit `96280af`.

**Wyjaśnienie.** Commit zapisuje wersję na komputerze. Push wysyła ją do zdalnego repozytorium i wymaga uwierzytelnienia na koncie z prawem zapisu. Sesja Codexa mogła odczytać zdalną gałąź, ale Windows odmówił jej dostępu do menedżera poświadczeń, a próba sprawdzenia konta przez GitHub CLI zwróciła HTTP 401. Sam podpis autora commitu ani zalogowanie w innej sesji nie zapewnia dostępu do wysyłania zmian.

**Co zrobić.** W PowerShellu zalogowanego użytkownika uruchom polecenie z folderem zawierającym gotowy commit:

```powershell
git -C "$env:USERPROFILE\Documents\Codex\2026-12-01\new-chat\work\stats-release" push origin main
```

**Jak sprawdzić.** Na GitHubie otwórz gałąź `main` i sprawdź, czy w historii pojawił się `fd00039`. To potwierdza push. Publikację strony przez Cloudflare sprawdza się osobno.

## Adres strony, serwer i domena

Te hasła przydadzą się przy pierwszym zakupie domeny i podłączaniu jej do Last Dance.

- **Hosting** — usługa udostępniania strony odwiedzającym. Hosting Last Dance zapewnia Cloudflare Workers.
- **Serwer** — komputer lub program odpowiadający na żądania. Gdy otwierasz stronę, przeglądarka prosi serwer o jej treść.
- **Klient** — program wysyłający żądanie, np. przeglądarka odwiedzającego.
- **Domena** — nazwa w internecie, np. example.com. Rejestrując domenę, uzyskujesz prawo korzystania z nazwy przez opłacony okres.
- **Abonent domeny** — osoba lub firma, na którą zarejestrowano nazwę. Przy własnym projekcie podajesz swoje dane.
- **Rejestrator** — firma, u której rejestrujesz i odnawiasz domenę. Tu też możesz ustawić serwery nazw.
- **Odnowienie** — przedłużenie rejestracji. Cena kolejnego roku może różnić się od ceny zakupu.
- **TLD** — końcówka domeny, np. .pl albo .com. Wybierasz ją razem z nazwą.
- **Domena główna / apex** — sama zarejestrowana nazwa, np. example.com. W panelach DNS często oznaczona jako @.
- **Subdomena** — nazwa pod istniejącą domeną, np. www.example.com. Obecny adres Last Dance też jest subdomeną, w domenie workers.dev.
- **URL i ścieżka** — w przykładowym URL https://example.com/statystyka część example.com to nazwa hosta, a /statystyka to ścieżka do podstrony.
- **IP, IPv4, IPv6** — adres używany do komunikacji w sieci i jego dwie wersje. Kreator Custom Domain przypisuje nazwę do Workera bez ręcznego wpisywania IP.
- **DNS** — system przechowujący informacje o nazwach domen, m.in. dokąd kierować ruch WWW i pocztę.
- **Strefa DNS** — zestaw ustawień DNS zarządzanych dla domeny. Przed podpięciem Workera sprawdzasz jej status w Cloudflare.
- **Serwer nazw / nameserver (NS)** — serwer odpowiadający za informacje DNS domeny. Przy domenie kupionej gdzie indziej Cloudflare poda konkretne nazwy do wpisania u rejestratora.
- **Delegacja** — wskazanie, które serwery nazw mają odpowiadać za domenę. To łączy panel rejestratora z obsługą DNS w Cloudflare.
- **Resolver DNS** — usługa, która wyszukuje odpowiedź DNS dla urządzenia i może ją tymczasowo zapamiętać.
- **Rekord DNS** — pojedynczy wpis w ustawieniach domeny. A wskazuje IPv4, AAAA wskazuje IPv6, a CNAME kieruje jedną nazwę na drugą.
- **MX i TXT** — rekord MX kieruje pocztę, TXT przechowuje tekst używany m.in. do potwierdzenia kontroli nad domeną. Przy przenoszeniu DNS używanej domeny warto sprawdzić oba.
- **TTL, cache i propagacja DNS** — TTL określa czas przechowywania odpowiedzi w pamięci podręcznej. Dlatego po zmianie DNS różni odwiedzający mogą przez pewien czas widzieć różne wyniki.
- **HTTP, HTTPS, TLS i certyfikat** — HTTP służy do przesyłania treści strony. HTTPS używa TLS do ochrony połączenia, a certyfikat pomaga przeglądarce potwierdzić nazwę serwisu. Przy Custom Domain certyfikat wystawia Cloudflare.
- **Custom Domain** — ustawienie Workera przypisujące mu własną domenę lub subdomenę. Obejmuje również ścieżki takie jak /statystyka.
- **Przekierowanie** — odpowiedź kierująca przeglądarkę pod nowy URL, np. z wersji z www na wybrany adres główny.
- **Local storage** — pamięć przeglądarki przypisana do konkretnego pochodzenia strony. Po przejściu z workers.dev na własną domenę dziennik i XP mogą zacząć się od zera. Dawne wpisy pozostają dostępne pod starym adresem w tej samej przeglądarce.

## Jak te pojęcia działają razem

### Git, GitHub i trzy znaczenia słowa „wersja”

Kiedy edytujesz app/page.tsx na pulpicie, zmieniasz kopię roboczą. Commit to zapis wybranych plików w historii. Branch (gałąź) to nazwa wskazująca ostatni commit danej linii pracy. Utworzenie osobnej gałęzi pozwala rozwijać pomysł i nadal odnaleźć poprzednią wersję. W Last Dance główna linia nazywa się main. Default branch to gałąź domyślnie pokazywana przez GitHuba. Production branch to gałąź wybrana w ustawieniach publikacji. U nas obie role przypadają main. Dlatego wysłanie na nią commitu z nowym linkiem Statystyka mogło uruchomić aktualizację strony.

### Build, deployment i automatyzacja

Przeglądarka potrzebuje treści, stylów i skryptów, które potrafi odczytać. W repozytorium Last Dance zapisujemy też komponenty Next.js i kod TypeScript przeznaczony dla autora aplikacji. Build przetwarza kod źródłowy w postać gotową do uruchomienia. Deployment udostępnia konkretną wersję w środowisku obsługującym użytkowników. Dlatego dwa różne pytania mają dwa testy: sukces kompilacji odczytasz z logu, a wynik publikacji zobaczysz, wchodząc na zmienioną stronę.

Auto-deployment oznacza, że zdarzenie, np. nowy commit na main, samo rozpoczyna ten proces. GitHub Actions to usługa uruchamiająca zadania opisane w repozytorium. Workers Builds wykonuje zadania publikacji po stronie Cloudflare. W Last Dance powiązaliśmy GitHuba z Workers Builds. To wyjaśnia, dlaczego w instrukcji z internetu mogło być polecenie dodania sekretu do GitHub Actions, a w naszym panelu pojawił się kreator tokenu Cloudflare.

### API, token i kod do logowania

Gdy klikasz przycisk publikacji, korzystasz z panelu. Program wykonujący publikację może zamiast tego wysłać do usługi uzgodnione żądanie. Zbiór takich operacji i reguł ich wywoływania to API. Token API jest poświadczeniem, które program przedstawia przy żądaniu. Usługa sprawdza jego ważność i zakres uprawnień, zanim pozwoli np. zaktualizować Workera. „Klucz” to potoczne określenie użyte w naszej rozmowie. Przed konfiguracją warto ustalić, jaka usługa wydaje dane poświadczenie i jaki program ma go użyć.

Przy ustawianiu Workers Builds formularz oferował utworzenie tokenu przez Cloudflare. Inny moment to logowanie gh do GitHuba: tam krótkotrwały kod z terminala pozwalał zatwierdzić sesję w przeglądarce. Jeśli po tygodniu widzisz pole na kod, wróć do procedury „Skąd wziął się jednorazowy kod” w [notatce](01-notatka-last-dance.md). Kodów i wartości tokenów nie zapisujemy w dokumentacji.

### Hosting i serwer — co dzieje się po wyłączeniu laptopa?

Pytanie pojawiło się przy zakupie domeny: skoro kod leży na pulpicie, to kto pokaże stronę odwiedzającemu wieczorem? Hosting oznacza zapewnienie infrastruktury, na której opublikowana aplikacja jest osiągalna przez sieć. W Last Dance zapewnia ją Cloudflare. GitHub przechowuje historię i pliki źródłowe. Podczas wdrożenia Cloudflare pobiera ustaloną wersję i przygotowuje ją do obsługi ruchu. Laptop był potrzebny do stworzenia i wysłania zmian. Po wdrożeniu możesz go wyłączyć, a inny użytkownik nadal otworzy stronę.

Serwer ma dwa powiązane znaczenia. Może oznaczać maszynę zapewniającą pamięć, procesor i sieć albo program, który czeka na żądania i odpowiada klientom. Kiedy przeglądarka prosi o /statystyka, jest klientem. Po stronie Cloudflare infrastruktura przyjmuje żądanie i dostarcza odpowiedź aplikacji. W modelu Workers dostawca zarządza maszynami, a Ty publikujesz kod i przypisujesz mu adres. Praktyczny test hostingu to otwarcie publicznego adresu z telefonu. Same wpisy dziennika mogą być tam inne, bo są przechowywane w pamięci konkretnej przeglądarki.

### IP i DNS — jak przeglądarka trafia do Last Dance?

Wyobraź sobie adres https://example.com/statystyka. To przykład przyszłego adresu, a nie nazwa kupiona dla projektu. Człowiek zapamiętuje example.com. Sieć przesyła dane do adresów IP, takich jak przykładowy IPv4 192.0.2.1. IPv6 ma dłuższy zapis, np. 2001:db8::1. Jeden adres IP może obsługiwać wiele nazw, a ta sama nazwa może prowadzić do różnych adresów infrastruktury. Dlatego samo IP zwykle nie wskazuje konkretnej strony ani pliku.

1. Przeglądarka potrzebuje adresu dla nazwy example.com. Korzysta z odpowiedzi zapisanej wcześniej albo z resolvera DNS, który potrafi odpytać właściwe serwery nazw.
2. Delegacja domeny wskazuje, które serwery nazw są źródłem jej ustawień. W naszej konfiguracji te ustawienia ma obsługiwać Cloudflare. Typy wpisów znajdziesz wyżej pod „Rekord DNS”.
3. Po otrzymaniu adresu przeglądarka nawiązuje połączenie. HTTPS pozwala jej sprawdzić certyfikat dla danej nazwy i szyfruje komunikację.
4. Przeglądarka żąda ścieżki /statystyka. Cloudflare na podstawie przypisania Custom Domain kieruje ruch do Last Dance. Dopiero aplikacja odpowiada za treść podstrony. DNS nie odczytuje tej ścieżki.

**Co z tego wynika przy konfiguracji?** U rejestratora podajesz przydzielone nazwy serwerów, jeśli tam zmieniasz delegację. W ustawieniach Workera podajesz nazwę domeny. Konkretny adres IP odwiedzający uzyskuje za pośrednictwem DNS. Podpięcie domeny przez kreator zwalnia Cię z szukania IP oraz przepisywania go z poradnika. [Domeny dla Cloudflare Workers](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/)

## Pomiar i kampanie reklamowe

Hasła pojawiły się podczas układania [planu nauki i wdrożeń](02-notatka-last-dance.md).

- **GA4** — Google Analytics 4 zbiera zdarzenia z witryny, np. zakup zapisany jako purchase.
- **transaction_id** — identyfikator zamówienia przesyłany w zdarzeniu purchase. Przykładowe ID TEST-123 można porównać w zamówieniu, tagu i zdarzeniu GA4.
- **dataLayer** — miejsce, w którym witryna udostępnia tagom dane, np. ID potwierdzonego zamówienia.
- **GTM** — Google Tag Manager uruchamia tagi według reguł. Przykładowa reguła uruchamia tag zakupu po otrzymaniu zdarzenia z koszyka.
- **sGTM** — kontener GTM działający po stronie serwera. Może odebrać zdarzenie, przetworzyć je i przekazać do wybranej usługi.
- **Google tag gateway** — rozwiązanie pozwalające obsługiwać ruch związany z tagiem Google przez własną domenę. W Last Dance trzeba sprawdzić wariant oraz ustalić, czy potrzebne jest także Google API.
- **Meta Conversions API** — interfejs do przekazywania zdarzeń do Meta z serwera lub integracji. Gdy ten sam zakup raportuje Pixel, sprawdza się deduplikację.
- **Consent Mode** — mechanizm pozwalający tagom Google reagować na stan zgody przekazany przez baner. W Last Dance test powinien objąć m.in. odmowę i późniejszą zmianę decyzji.
- **Konwersje główne i drugoplanowe** — role działań powodujących konwersję w Google Ads. Warto sprawdzić, które działania widać w raportach i które są używane do ustalania stawek w danej kampanii.
- **Sygnały o odbiorcach** — dane o grupach użytkowników, które pomagają kampanii znaleźć odbiorców. Przykładem jest lista wcześniejszych klientów.
- **Strategia ustalania stawek** — sposób dobierania stawek w aukcjach. Przykładowe porównanie to kampania nastawiona na liczbę zakupów i kampania nastawiona na ich łączną wartość.
- **Utracony udział w wyświetleniach** — wskaźnik pomagający ustalić, czy reklama traciła potencjalne wyświetlenia z powodu budżetu lub rankingu.
- **SEO** — prace ułatwiające wyszukiwarce odnajdywanie i rozumienie stron. Dla Last Dance przykładem jest sprawdzenie, czy nowe podstrony mają własne tytuły i prowadzą do nich linki.
- **User-ID** — Identyfikator konta nadawany przez witrynę. Przykład do sprawdzenia w Last Dance to konto testowe użyte na dwóch urządzeniach.
- **User-provided data collection** — Ustawienie dotyczące zbierania danych przekazanych przez użytkownika. Do opracowania pozostaje działanie przełącznika i konfiguracja przesyłania tych danych.
- **Reporting identity** — Ustawienie sposobu identyfikowania użytkowników w raportach GA4. Test polega na porównaniu tego samego raportu po zmianie trybu i sprawdzeniu roli danych modelowanych.
