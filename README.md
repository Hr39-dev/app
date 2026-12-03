# CodeQuest — C Programming Quiz Website

A responsive, browser-based version of the C Programming Quiz mini-project.

## Features
- 30-question bank; 10 random questions per round
- Mixed, Beginner, Intermediate and Advanced difficulty filters
- Optional 15- or 20-second timer per question
- Four-option multiple choice and keyboard shortcuts A–D
- Immediate answer feedback and explanations
- 10 points per correct answer; maximum 100
- Progress bar, final percentage, answer review and local top-five leaderboard
- Responsive layout for mobile and desktop
- No build step, framework, backend or database required

## Run on your computer
1. Extract the ZIP.
2. Open `index.html` in a modern browser.

For a local web server (optional), open a terminal in this folder and run:
- Python: `python -m http.server 8000`
- Then visit `http://localhost:8000`

## Host it online (static hosting)
Upload the three files `index.html`, `style.css`, and `script.js` to a static host:
- GitHub Pages: create a repository, upload the files to its root, then enable Pages in repository Settings.
- Netlify: use the manual deploy / drag-and-drop option and upload this folder.
- Vercel: import the repository and use the default static deployment.

No environment variables or server configuration are needed. The published entry file is `index.html`.

## Important notes
- The leaderboard uses browser `localStorage`. Scores are saved only in the same browser and device; they are not a shared online leaderboard.
- Google Fonts is used for typography when internet access is available. The page still works if the font service is unavailable.
- This is the web front end implemented in HTML/CSS/JavaScript. The original `quiz_game.c` remains a separate console implementation; browsers do not execute that C file directly.
- To add questions, edit the `QUESTION_BANK` array in `script.js`. Each entry has `q` (question), `o` (four options), `a` (zero-based correct option index), `topic`, `level`, and `why` (explanation).


## Install as an app (PWA)
This version is an installable Progressive Web App:
- Deploy the folder to an HTTPS static host (GitHub Pages, Netlify, or Vercel).
- Open the deployed site in a supported browser.
- Use the **Install app** prompt/button when it appears, or use the browser menu and choose **Install app** / **Add to Home Screen**.
- After the first successful load, the core quiz works offline because the app shell is cached.

For local testing, serve the folder over localhost (for example, `python -m http.server 8000`). Service workers do not run from a `file://` URL.
This is a PWA source package, not a signed Android APK or an iOS App Store package.
