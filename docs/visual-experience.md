# Visual experience and easy use (December 2026)

This note explains the visual layer added to the site: what it does, where it lives, what it stores, and how to undo it.

## New pages (Arabic and English)

| Page | Purpose |
| --- | --- |
| `today` | Choose low, medium or good energy and get one, two or three small steps |
| `my-body` | Touch a place on the figure and see what is worth writing down. It names no disease. Joints have their own picture (see "Joint picture") |
| `my-visit` | One card with the main change, medicines and questions, made to be read in about one minute |
| `learn` | Six short lessons: see the picture change, listen, answer one question. No score |
| `uae-life` | Sun, heat and Ramadan questions in the UAE |
| `family` | Ready words to explain lupus to five kinds of people |

The home page has a new design with a search box that understands everyday words. On 23 December 2026 it was made shorter at the owner's request: the list of eight questions, two tool cards, the community box and the patient questions box were removed (all pages stay in the "More" menu). The text "How do I use NA7N between appointments?" is now on the patient tools page, and "NA7N means We" is on the About page. Old links to `#self-management` and `#daily-life` go to the patient tools page; `#needs` and `#safety` still work.

## Shared files

- `na7n-next.css`: all new styles. New class names start with `nx-`.
- `na7n-comfort.js`: text size, night light and the listen button on every public page.
- `na7n-notes.js`: the notes shared by `my-body`, `my-visit` and `uae-life`.
- `na7n-joints.js`: the joints, their three signs, the sentence and the picture for the visit card. Used by `my-body` and `my-visit`.
- `na7n-card-words.js`: the ready sentences, and the fixed English words of the visit card (times, ready questions, places, medicine names). Used by `my-visit` and `my-body`.
- `na7n-today.js`, `na7n-body.js`, `na7n-visit.js`, `na7n-learn.js`, `na7n-life.js`, `na7n-search.js`: one file for each page or function.
- `fonts/`: Readex Pro, served from this site under the SIL Open Font Licence (`fonts/OFL.txt`).

## Ready sentences

- A touch writes the sentence into the field, and a second touch takes it out. The reader's own words are never changed. A text is read sentence by sentence, so a ready sentence the reader has edited counts as their own words.
- They are in four places: the main change, the effect on the day (five names, one open at a time), how a medicine is taken, and six places of `my-body`.
- They say what the reader feels or cannot do. They name no disease, and give no dose, count or score. Chest signs and fever have none on purpose, because they should not wait for a visit.
- Four of them show a line at once: sadness or worry (support line 800 4673 and 999, as on `family`), a medicine that was stopped, a side effect, and kidney signs (as in our treatment, FAQ and kidney guides).
- To add one, write it in both languages in `na7n-card-words.js`, without a full stop inside. When a field can hold more text, raise the limit in `na7n-notes.js` too, and change its version on every page that loads it. If not, another page cuts the text.

## When did it start?

- Each sign has its own time. With one sign there is one row. With more, each sign has a row with its name, and the reader's own words have a row too.
- The time of a ready sentence is kept inside the text ("A new or worse rash, since today."). The time of a joint is the number at the end of its mark (`pw3`: pain and swelling, for months). The time of the reader's own words is kept in `since`.
- When all the joints started together, the time is said once at the end. If not, it is said with each joint. A joint without a time stays without one: nothing is guessed.
- "No important change" has no time. The other sentences (a photo, rest helps, the effect on the day) have none of their own.
- Cards saved before this change keep their one time for every sign.

## Visit card in English

- The Arabic visit card has a second button, "اعرضها بالإنجليزية لطبيبي", and the open card has an Arabic/English switch.
- Nothing is translated by a machine and nothing is sent. English comes only from fixed words: titles, times, ready questions, body places, the joint sentence and picture, and exact medicine names.
- The reader's own words stay in Arabic, inside a frame, and the card says so at the top. A wrong translation could mislead the doctor.
- A medicine gets its English name only when the line is the name alone, or the name with a number and "mg". The Arabic stays beside it. A line such as "I stopped methotrexate" stays in Arabic only.
- When a ready question changes in `my-visit` or `uae-life`, change it in `na7n-card-words.js` too. The medicine names wait for the doctors' review.

## Joint picture

- The reader touches a joint, chooses pain, swelling or stiffness, and the sentence is written from the picture. A second touch removes the joint. Seven joints on each side of the body, and 14 finger joints in a large picture of each hand (`#joints`, `#hand-r`, `#hand-l`).
- The person in the drawing faces the reader, so the reader's right is on the left of the screen. The labels "Your right" and "Patient's right" must stay.
- The signs differ in shape as well as colour (disc, ring, bar), so they can be read in black and white.
- The page repeats only what was chosen. It gives no joint count, score or meaning. Do not add one without the reviewing doctors.
- The reader's own words are never replaced. When they no longer match the picture, a button offers to write the sentence again.
- The note goes to the visit card only when the reader asks. After that, the card follows each change. The card shows a plain body, and each hand that has a sign.
- The line about a sudden, severe, swollen or hot joint follows the NHS page on septic arthritis (reviewed there on 3 September 2026). It waits for clinician review like the rest of the page.

## Morning slider

- It appears only when a joint is marked as stiff. The sun climbs in 11 steps, from "no morning stiffness" to "more than 4 hours". One hour is in the middle.
- The question asks for a usual morning, from waking to the best improvement. In a 1994 study of 49 people with rheumatoid arthritis, this was the best of the ways compared to estimate the average length. The length changed a lot from day to day. (Hazes and others, https://doi.org/10.1093/rheumatology/33.6.562, abstract read on PubMed.) This was not a lupus study.
- It starts empty, so no answer is suggested. It gives no colour, score or meaning to the length. Do not add one without the reviewing doctors.
- The reader can drag the sun, touch the sky, use the two buttons, or use the keyboard. The buttons matter because stiff fingers find dragging hard.
- The step number is kept in the joint note as `morning` (0 to 10), and the sentence is part of the joint sentence.

## Privacy

- Nothing written on `my-body`, `my-visit`, `today`, or in the home search is sent to a server.
- `today`, `my-body` and `my-visit` carry a Content Security Policy that blocks sending (`connect-src 'none'; form-action 'none'`).
- Visit notes, and the joints chosen on the picture, disappear when the tab closes. The reader can choose to keep them on the device, and can delete everything with one button.
- The only other stored value is the display choice (text size and night light), under `na7n-comfort`.
- The listen button uses the voice of the device or browser. Some browsers create the voice on their own servers, so personal pages have no automatic page reading.

## Medical content

- All new pages show their sources and the line "Internal medical review: pending documented clinician review". They must not be called medically reviewed before that is done.
- The search gives an emergency message for a short list of urgent words (998 for an ambulance in the UAE, 999 for police). It is a safety prompt and not triage. A clinician should review the list in `na7n-search.js`.
- The urgent list has two parts: `danger` (single words) and `signs` (words that must appear together, such as "weak" and "one side"). A sign is added only when a guide on this site or an NHS emergency list already calls it urgent. High fever, a severe headache alone, severe belly pain alone, blood in the urine and a stiff neck alone open a guide and are open questions for the reviewing doctors.
- After a change to the list, test real sentences in both languages, and also ordinary ones ("numb fingers in the cold", "too many medicines") so that they do not cause a false alarm.
- Source links were checked in December 2026. The old NIAMS lupus pages closed, so the links go to MedlinePlus (US National Institutes of Health) and the US Office on Women's Health. The introduction text of four Arabic guides still names NIAMS because the text was first written from it.
- The pages give no doses and no diagnosis.

## Adding a page

Put these two lines before `</head>`:

```html
<link rel="stylesheet" href="na7n-next.css?v=20261223-1">
<script src="na7n-comfort.js?v=20261223-1"></script>
```

When a shared file changes, the version number after `?v=` does not have to change (see the approval rule below).

## Picture block in the older guides

Ten guides have a picture block near the top (`nx-peek`, script `na7n-peek.js`), and the visit and pregnancy guides have a link card to the visit card. The words are the same as in the picture lessons in `na7n-learn.js`. When a doctor changes a lesson sentence, change it in the lesson and in the guide, in both languages. Where a page has a "Safety first" note near the top, the picture stays below it.

## Design changes and the doctor's approval

A doctor's approval belongs to the exact page file (SHA-256). Any change to a guide's HTML, even a new version number after `?v=`, ends the approval and the page must be reviewed again.

- Finish changes to the guide pages before doctors start to review.
- After approval, make design changes only in the shared CSS and JS files, and do not change the number after `?v=` on approved pages. The site tells browsers to keep files for 10 minutes only, so readers get the new file soon after.
- Do not add medical words through a script. Words added by a script are not part of the approved file.

## Undo

The layer was added in separate commits: first the new pages and tools, then the picture block in the guides. `git revert <commit>`, newest first, brings the earlier design back. No page was deleted.
