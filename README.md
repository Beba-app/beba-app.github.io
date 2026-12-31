# Beba website

Public website of Beba, an app to keep track of a baby's day: landing page, privacy policy, terms of use and how to delete an account. Published at https://beba-app.github.io with GitHub Pages.

## Build

```bash
python3 build.py                          # writes _site/, no dependencies
python3 -m http.server -d _site 8000      # http://localhost:8000
```

Every push to `main` publishes the site.

## Editing

- `content/index.html`: landing page.
- `content/privacidad.md` and `content/condiciones.md`: the same files as in the app (`app/assets/legal/`). Change both places at once.
- `content/eliminar-cuenta.md`: how to delete an account, linked from the Google Play listing.
- `OWNER` and `EMAIL` in `build.py`: who is responsible for the data, and the contact address.

Screenshots in `assets/` must only show made-up babies. No cookies, analytics or third-party requests: the font (Nunito, [SIL Open Font License](assets/OFL.txt)) is served from here.
