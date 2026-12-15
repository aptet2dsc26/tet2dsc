# APTET2DSC

A free, static study website for AP TET and DSC aspirants. It is plain HTML, CSS and JavaScript with no build step, so it runs on GitHub Pages as it is.

Menus: Home, Textbooks, Mock tests (with PYPs), Dashboard, Syllabus, Resources.

## Files (all in one folder, no sub-folders)

| File | What it is |
|---|---|
| `index.html` | The page: menus and static content. GitHub Pages opens this first. |
| `style.css` | All styles: themes, exam screen, cards. |
| `app.js` | Navigation, textbooks, mock-test engine, analysis and dashboard. |
| `data-paper-2025-06-13-s2.js` | AP DSC SGT 13 June 2025 Shift 2: the question images (embedded) and the official answer key. |
| `data-explanations-te.js` | Telugu explanations, keyed by question number. |
| `AP_DSC_2026_REVISED_SYLLABUS.pdf` | The syllabus PDF (about 14 MB) behind the download button. |
| `README.md` | This guide. |

## Publish on GitHub Pages (no command line needed)

1. Sign in to GitHub and click **New repository**. Name it, for example, `aptet2dsc`, keep it **Public**, and create it.
2. On the new repository page, click **uploading an existing file**.
3. Drag all 7 files into the page (or choose them). Wait until every file, including the PDF, shows as uploaded, then click **Commit changes**.
4. Open **Settings > Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select branch `main` and folder `/ (root)`, and save.
5. After about a minute the site is live at `https://<your-user>.github.io/aptet2dsc/`. Refresh the Pages settings screen to see the link.

If you use git on the command line instead: put the files in a folder, run `git init`, `git add .`, `git commit -m "APTET2DSC"`, add your remote and push to `main`, then do step 4.

## Common edits

- **Telugu explanation for a question:** edit `data-explanations-te.js` and add or change a line such as `18:"..."`. The number is the question number (1 to 160).
- **Links and text:** edit `index.html`. The textbook links are in `app.js` (search for `cse.ap.gov.in`).
- **Colours and themes:** edit the variables at the top of `style.css`.
- **Replace the syllabus PDF:** upload the new file and change the file name in the download link in `index.html`.

## Good to know

- Test attempts and the Dashboard are saved in each person's own browser. They are not shared between devices or users, and there is no rank or percentile.
- GitHub's web upload accepts files up to 25 MB, and the whole upload must be under 100 files. Both limits are fine here.
- This is an independent practice site and is not run by the Government of Andhra Pradesh. Check https://tet2dsc.apcfss.in/ for current rules and dates.
