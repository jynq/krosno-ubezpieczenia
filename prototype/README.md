# UI prototype

Throwaway code, not part of the app. Question: what should the new krosno-ubezpieczenia.pl home page look like?

Six variants on one page, switchable with `?variant=A` to `F`, the floating bar, or the arrow keys:

- **A, Szyld**: the real office photo leads, then an expandable list of insurance types
- **B, Okolica**: an illustrated neighbourhood, every object in it is an insurance type
- **C, Wycena**: fixed contact panel and a quote form as the first thing on the page

Second round, after the feedback "B first, then A, then C":

- **D, Co jeśli**: pick a mishap, the scene acts it out and names the policy that may help
- **E, Trasa**: a road runs down the page and a car drives it as you scroll, past every insurance type
- **F, Pocztówka**: the office photo as a postcard, insurance types as stamps

```bash
npm run prototype
```

The form sends nothing.
