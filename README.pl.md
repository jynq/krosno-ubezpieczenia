# krosno-ubezpieczenia

Nowa odsłona strony agencji ubezpieczeniowej w Krośnie. Na tym etapie repozytorium zawiera klikalny prototyp strony głównej w trzech wersjach. To nie jest oficjalna strona.

Podgląd: https://krosno-ubezpieczenia.jyn.com.pl

- Język polski i angielski, motyw jasny i ciemny
- Wersje: `?variant=D`, `?variant=E`, `?variant=A`
- Formularz niczego nie wysyła, a wyszukiwarki dostają prośbę o nieindeksowanie strony

## Uruchomienie

Wymaga Node.js. Nie ma zależności do zainstalowania.

```bash
git clone https://github.com/jynq/krosno-ubezpieczenia.git
```

```bash
cd krosno-ubezpieczenia/prototype && npm run prototype
```

Polecenie buduje `prototype/index.html`, jeden samodzielny plik, i otwiera go (polecenie `open` działa tylko na macOS).

## Publikacja

Każdy push do `main` publikuje prototyp na GitHub Pages.

Wersja angielska: [README.md](README.md)
