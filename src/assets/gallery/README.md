# Conference photos

One folder per edition, named exactly like its file in `src/content/editions/`
(`13th.json` → `src/assets/gallery/13th/`).

- Drop JPG, PNG, WebP or AVIF files in. No resizing needed: the build makes small WebP thumbnails and a 1920px WebP for the full-screen viewer.
- Photos are shown sorted by file name (`01.jpg`, `02.jpg`, … gives you control over the order).
- Cover photo: set `"cover": "file-name.jpg"` in the edition's JSON, otherwise the first photo is used.
- Captions (optional): `"captions": { "file-name.jpg": "Opening ceremony" }` in the edition's JSON.

Small documents (agenda, call for papers, paper template) go in `public/documents/<edition>/` and are
listed in the edition's JSON under `"documents"`, e.g. `{ "label": "Conference agenda", "file": "agenda.pdf" }`.

The book of proceedings goes in `public/documents/<edition>/` as well (e.g. `proceedings-13th-2026.pdf`),
and its path goes in `"proceedingsUrl"` in the edition's JSON, e.g. `"/documents/13th/proceedings-13th-2026.pdf"`
(a full link to an outside host such as Zenodo also works). The "Download proceedings" button appears only
once that field is filled in. Keep each PDF under 100 MB: GitHub refuses larger files.

Homepage photos (hero and "Moments from previous editions") are picked in `src/data/conference.json`
by their path in this folder, e.g. `"image": "13th/photo14.jpg"`.
