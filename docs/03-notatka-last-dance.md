# 03 — Zakładka Las, 11 grudnia 2026

Andrzej wybrał wariant A i poprosił o osobną podstronę przed decyzją o zmianie pierwszego ekranu. Wejdź na stronę główną i kliknij Las. Przewiń w dół, aż drzewa odsłonią pomost i tytuł. Po pełnym odsłonięciu powrót w górę lub odświeżenie w tej karcie pokazuje otwarty kadr. Nową próbę zacznij w świeżej sesji przeglądarki.

## Pliki i uruchomienie

W terminalu w katalogu Last Dance uruchom npm install, następnie npm run dev i otwórz adres wypisany przez Next.js. Zależności animacji instaluje npm install gsap @gsap/react. Strona app/las/page.tsx importuje Scene z ./scene i umieszcza <Scene/> przed kolejną sekcją. Style należą do scene.module.css. Osobny szkic z zastępczymi drzewami SVG działa pod /forest-demo.html i pobiera GSAP z CDN.

## Strojenie i grafiki

W obiekcie config w app/las/scene.tsx desktopDistance i mobileDistance określają dystans jako część wysokości kadru. nearTravel i midTravel określają przesunięcie w procentach szerokości danej warstwy. titleStart określa moment wejścia napisu, scrub czas wygładzenia w sekundach, mobileWidth próg uproszczenia. Po zmianie odległości dopasuj też końcowe przesunięcia w CSS dla wersji statycznej.

Podmień public/assets/forest/lake.webp (szerokie tło około 1672 × 941, cel poniżej 350 KB) i pines.webp (pionowy wycinek 1024 × 1536 z przezroczystością, cel poniżej 750 KB). Możesz wskazać nowe nazwy w config. Zostaw zapas za zewnętrzną krawędzią ekranu. Prawy plan odbija grafikę, środkowy używa mniejszego kadru, a mgłę tworzy gradient CSS.

Prompt tła — autorski drobny pixel art, chłodny świt, srebrzyste jezioro, pomost dokładnie w osi pionowego i poziomego kadru, odbicia w wodzie, pełne tło bez bliskich drzew i napisów.
Prompt drzew — pionowa grupa polskich sosen na przezroczystym tle, gęsta po lewej, postrzępione gałęzie po prawej, ciemny turkus i subtelne światło świtu, pień sięga poza górę kadru. Jeśli generator wypełni tło, wytnij je maską i sprawdź przestrzenie między igłami na jasnym podkładzie przed eksportem z kanałem alfa.

## Weryfikacja

Kompilacja Next.js wraz z kontrolą typów przeszła. Lokalny serwer odpowiedział HTTP 200 na /las. Do sprawdzenia wzrokowego: komputer, szybkie cofanie przed końcem i po otwarciu, zmiana rozmiaru okna, pionowy i poziomy telefon, Safari na iOS, ograniczenie ruchu oraz powrót po nawigacji. Przy skoku przypięcia sprawdź wysokość sceny i transformacje przodków. Przy migotaniu na iOS sprawdź obciążenie przezroczystymi warstwami. Jeśli zmiana grafiki zmienia geometrię sceny, wywołaj ScrollTrigger.refresh() po jej załadowaniu. Obecny kadr ma wysokość niezależną od rozmiaru pliku.

Pierwsza decyzja po obejrzeniu podglądu: czy dobrać tempo, moment odsłonięcia tekstu lub odległość ruchu.
Po obejrzeniu wariantu A Andrzej poprosił o mocniejsze zasłonięcie pomostu. Nowe tło forest-shore.webp pokazuje widok z leśnej ścieżki. Poszerzone, asymetryczne warstwy drzew zachodzą na środek. Nowy klucz sesji pozwala obejrzeć poprawkę w otwartej karcie.
