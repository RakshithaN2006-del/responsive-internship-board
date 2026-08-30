# Responsive Internship Board

A beginner-friendly responsive internship listing interface built with semantic HTML, responsive CSS, and vanilla JavaScript.

## Features

- Responsive mobile, tablet, and desktop layouts
- Reusable internship cards rendered from JSON data
- Keyword search
- Domain filtering
- Empty/no-results state
- Data loading error state with retry
- Keyboard-accessible form controls and links
- Semantic HTML and accessible labels
- No frontend framework

## Project files

- `index.html` — page structure
- `style.css` — responsive styling
- `script.js` — rendering, search, filtering, and states
- `data.json` — internship records

## Run locally

Because the project loads `data.json` with `fetch()`, use a local server instead of opening `index.html` directly.

For example, with VS Code Live Server, open `index.html` and choose **Open with Live Server**.

Or with Python:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy with GitHub Pages

1. Create a public GitHub repository.
2. Upload all four project files and this README.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch and `/root`.
6. Save and wait for GitHub Pages to publish the site.
7. Copy the published URL and submit that URL in the internship platform.

## Screenshots for README

After deployment, take screenshots of:
- Desktop view
- Mobile view
- Search/filter result
- No-results state

Add them to this README if required by the task.

## Note

The included internship records are fictional demo data. Replace them with the supplied seed records if the internship platform's product brief requires the exact provided dataset.
