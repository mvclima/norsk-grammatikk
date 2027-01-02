# Norsk Grammatikk

[![Norsk Grammatikk: Norwegian grammar from A1 to B1, 100+ topics, one page per topic](assets/thumbnail.png)](https://mvclima.github.io/norsk-grammatikk/)

A free web app with Norwegian (Bokmål) grammar from A1 to B1, one page per topic, by **Marcus Lima** ([LinkedIn](https://www.linkedin.com/in/mvcarvalholima/)). It is the companion of [Norsk Flashcards](https://mvclima.github.io/norsk-flashcards/), which has exercises for the same grammar topics.

**Live app:** https://mvclima.github.io/norsk-grammatikk/

- **100+ topics:** A1, A2, B1 and Pronunciation, each with rules, tables, examples and common mistakes. The explanations are in English.
- **Side menu** by level, group and topic; related topics and previous / next on every page.
- **Search** in every rule, table and example, also without special letters (*vaere* finds *være*), or for an exact expression in quotation marks (*"til og med"*).
- **Saved** topics, and a shortcut to where you left off.
- **NO / EN** switch for the titles, light and dark mode.
- Works on phone and computer, can be installed as an app (**Install app** in the menu) and works offline. No account.

## Files

| File | Purpose |
|---|---|
| `index.html`, `sw.js` | The app and its offline support. **Generated**: don't edit them by hand |
| `src/data.json` | The content: every topic, and the revision of the grammar summary it comes from (`rev`) |
| `src/template.html` | Layout, styles and logic |
| `src/sw.js` | Source of the service worker |
| `src/build.py` | Puts it all together: `python3 src/build.py` |
| `manifest.webmanifest`, `icons/` | Name, colours and icons for installation |
| `assets/` | Icon source and the preview image for shared links |

Visits are counted with [GoatCounter](https://www.goatcounter.com/), without cookies or personal data, in the same account as Norsk Flashcards.

Topic ids (`a2-endre-bytte`) are the same as in Norsk Flashcards, and the two apps link to each other by them (`#a2-endre-bytte` here, `#grammar/a2-endre-bytte` there). If an id changes here, those links must change too. Saved topics and settings stay in the browser (`localStorage`, keys `ng-…`).

## How it was made

The code was written by **Claude** (Anthropic's AI assistant), and the grammar summary behind it was written together with Claude. The questions, choice of topics, organisation and product decisions are mine.

## License

[MIT](LICENSE) © 2026 Marcus Lima
