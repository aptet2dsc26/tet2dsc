# APTET2DSC

A free, static study website for AP TET and DSC aspirants. No build step and no backend: it is plain HTML, CSS and JavaScript, so it runs on GitHub Pages as it is.

**Pages (menu):** Home, Textbooks, Mock tests (with PYPs), Dashboard, Syllabus, Resources.

## Publish on GitHub Pages

1. Create a new repository on GitHub, for example `aptet2dsc`.
2. Put the contents of this folder in the repository root (`index.html` must be at the top level) and push:
   ```bash
   git init
   git add .
   git commit -m "APTET2DSC website"
   git branch -M main
   git remote add origin https://github.com/<your-user>/aptet2dsc.git
   git push -u origin main
   ```
3. In the repository, open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select branch `main` and folder `/ (root)`, then save.
4. After a minute the site is live at `https://<your-user>.github.io/aptet2dsc/`.

All links inside the site are relative, so it works under that sub-path and on a custom domain.

## Preview on your computer

Open `index.html` directly, or run a small web server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Folder layout

```
index.html                         page shell, menus and static content
css/style.css                      all styles (themes, exam screen, cards)
js/app.js                          navigation, textbooks, mock-test engine, analysis, dashboard
js/data-paper-2025-06-13-s2.js     image paths and official answer key for SGT 13 June 2025 Shift 2
js/data-explanations-te.js         Telugu explanations, keyed by question number
assets/questions/<paper>/qNNN.jpg  question images
downloads/AP_DSC_2026_REVISED_SYLLABUS.pdf   syllabus PDF (about 14 MB)
.nojekyll                          tells GitHub Pages to serve the files as they are
```

## Common edits

- **Telugu explanation for a question:** add or change a line in `js/data-explanations-te.js`, for example `18:"..."`. The number is the question number (1 to 160). It shows under the English explanation in the solution view.
- **Change a link or text:** edit `index.html`. The Textbooks page links come from `js/app.js` (search for `cse.ap.gov.in`).
- **Colours and themes:** edit the variables at the top of `css/style.css`.
- **Another previous paper:** add its images under `assets/questions/<paper-name>/`, create a data file like `js/data-paper-2025-06-13-s2.js`, and add a paper definition like `PREV13` in `js/app.js`. Papers without images can use text questions, as the practice set does.
- **Replace the syllabus PDF:** put the new file in `downloads/` and update the link in `index.html`.

## Good to know

- Test attempts and the Dashboard are saved in each user's own browser (`localStorage`). They are not shared between devices or users, and there is no rank or percentile.
- GitHub rejects single files over 100 MB and warns above 50 MB. The PDF here is about 14 MB.
- This is an independent practice site and is not run by the Government of Andhra Pradesh. Check the official notification at https://tet2dsc.apcfss.in/ for current rules and dates.
