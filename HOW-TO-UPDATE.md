# FBL Conference website: how to work on it

## Run the site on your computer
```
npm run dev
```
Open http://localhost:4321. Every change you save appears instantly.
Stop it with `Ctrl + C`.

## Where things are

| I want to change…                          | Edit this file                         |
|--------------------------------------------|----------------------------------------|
| Title, date, venue, welcome text, deadline | `src/data/conference.json`             |
| Important dates timeline                   | `src/data/conference.json` → `importantDates` |
| Tracks and their topics                    | `src/data/conference.json` → `tracks`  |
| Past editions on the homepage              | `src/data/conference.json` → `pastEditions` |
| Partner logos                              | `src/data/conference.json` → `partners` |
| Contact email, phone, social links         | `src/data/conference.json` → `contact` |
| Menu items                                 | `src/components/Header.astro` (the `menu` list at the top) |
| Footer                                     | `src/components/Footer.astro`          |
| Colors and fonts (whole site)              | `src/styles/global.css` (top of file)  |
| Order of homepage sections                 | `src/pages/index.astro`                |

## Images and PDFs
Put them in the `public` folder, e.g.:
- `public/images/partners/cit.png`  → use as `"/images/partners/cit.png"`
- `public/pdf/agenda-2027.pdf`      → use as `"/pdf/agenda-2027.pdf"`

To show the agenda button on the homepage, set `"agendaPdf": "/pdf/agenda-2027.pdf"` in `conference.json`.

## Save your work to GitHub
```
git add .
git commit -m "Describe what you changed"
git push
```
