# Dostępność: CivisLex

Cel: WCAG 2.2, poziom AA. Wzorzec: cappy-a11y v1.
Ostatni przegląd: 2026-12-27 (axe-core w Chrome, skrypt przechodzący ekran startowy klawiszem Tab, szerokość 320 px czyli powiększenie 400%).

Czytnik ekranu (NVDA) i test ręczny: jeszcze nie wykonane.

Błędy WCAG w axe przed i po poprawkach: 54 → 0. Liczone łącznie na 16 ekranach, po polsku i angielsku, przy 1280 i 320 px. Test automatyczny wykrywa tylko część problemów.

## Spełnione

- [x] Jest główny obszar strony, nagłówek główny (1.3.1)
- [x] Język strony zmienia się razem z PL/EN (3.1.1)
- [x] Klawisz Tab na ekranie startowym przechodzi przez 22 elementów i wraca na początek. Każdy ma nazwę (2.1.1, 2.1.2, 4.1.2)
- [x] Ikony menu na telefonie mają nazwy, a pola dat i listy podpisy
- [x] Zakładka „Panel nauczyciela” ma czytelny kontrast
- [x] Klawiatura na dalszych ekranach: skrypt przeszedł klawiszem Tab 4 ekrany. Nigdzie się nie zaciął, a każdy element ma nazwę (2.1.1, 2.1.2, 4.1.2)

## Do zrobienia

- [ ] Test z NVDA i ręczny test klawiaturą.
- [ ] Okna: na sprawdzonych ekranach skrypt żadnego nie otworzył, więc zamykania klawiszem Esc nie potwierdził.

## Zgłaszanie problemów

Problemy z dostępnością: zakładka Issues w tym repozytorium albo kontakt przez cappysoft.pl.
