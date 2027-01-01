# krosno-ubezpieczenia

Redesign of the website of an insurance agency in Krosno, Poland. At this stage the repository holds a clickable prototype of the home page in three variants. It is not the official website.

Preview: https://krosno-ubezpieczenia.jyn.com.pl

- Polish and English, light and dark theme
- Variants: `?variant=D`, `?variant=E`, `?variant=A`
- The form sends nothing, and search engines are asked not to index the page

## Running

Requires Node.js. There are no dependencies to install.

```bash
git clone https://github.com/jynq/krosno-ubezpieczenia.git
```

```bash
cd krosno-ubezpieczenia/prototype && npm run prototype
```

This builds `prototype/index.html`, a single self-contained file, and opens it (the `open` command is macOS only).

## Deployment

Every push to `main` publishes the prototype to GitHub Pages.

Polish version: [README.pl.md](README.pl.md)
