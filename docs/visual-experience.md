# Visual experience and easy use (December 2026)

This note explains the visual layer added to the site: what it does, where it lives, what it stores, and how to undo it.

## New pages (Arabic and English)

| Page | Purpose |
| --- | --- |
| `today` | Choose low, medium or good energy and get one, two or three small steps |
| `my-body` | Touch a place on the figure and see what is worth writing down. It names no disease |
| `my-visit` | One card with the main change, medicines and questions, made to be read in about one minute |
| `learn` | Six short lessons: see the picture change, listen, answer one question. No score |
| `uae-life` | Sun, heat and Ramadan questions in the UAE |
| `family` | Ready words to explain lupus to five kinds of people |

The home page has a new design with a search box that understands everyday words. All its older links (`#needs`, `#topics`, `#safety`, `#self-management` and others) still work.

## Shared files

- `na7n-next.css`: all new styles. New class names start with `nx-`.
- `na7n-comfort.js`: text size, night light and the listen button on every public page.
- `na7n-notes.js`: the notes shared by `my-body`, `my-visit` and `uae-life`.
- `na7n-today.js`, `na7n-body.js`, `na7n-visit.js`, `na7n-learn.js`, `na7n-life.js`, `na7n-search.js`: one file for each page or function.
- `fonts/`: Readex Pro, served from this site under the SIL Open Font Licence (`fonts/OFL.txt`).

## Privacy

- Nothing written on `my-body`, `my-visit`, `today`, or in the home search is sent to a server.
- `today`, `my-body` and `my-visit` carry a Content Security Policy that blocks sending (`connect-src 'none'; form-action 'none'`).
- Visit notes disappear when the tab closes. The reader can choose to keep them on the device, and can delete everything with one button.
- The only other stored value is the display choice (text size and night light), under `na7n-comfort`.
- The listen button uses the voice of the device or browser. Some browsers create the voice on their own servers, so personal pages have no automatic page reading.

## Medical content

- All new pages show their sources and the line "Internal medical review: pending documented clinician review". They must not be called medically reviewed before that is done.
- The search gives an emergency message for a short list of urgent words (998 for an ambulance in the UAE, 999 for police). It is a safety prompt and not triage. A clinician should review the list in `na7n-search.js`.
- The pages give no doses and no diagnosis.

## Adding a page

Put these two lines before `</head>`:

```html
<link rel="stylesheet" href="na7n-next.css?v=20261223-1">
<script src="na7n-comfort.js?v=20261223-1"></script>
```

When one of the shared files changes, change the version number after `?v=` on all pages, so readers do not keep the old file.

## Undo

The whole layer was added in one commit. `git revert <commit>` brings the earlier design back. No page was deleted.
