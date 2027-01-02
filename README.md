# Beba website

Public website of Beba, an app to keep track of a baby's day: landing page, privacy policy, terms of use and how to delete an account. Published at https://beba-app.github.io with GitHub Pages.

## Build

```bash
python3 build.py                          # writes _site/, no dependencies
python3 -m http.server -d _site 8000      # http://localhost:8000
```

Every push to `main` publishes the site.

## Editing

- `content/index.html`, `home.css` and `day.js`: landing page. Scrolling moves a made-up day forward. The phone is drawn in code with the app's colors and measurements, so update `day.js` when the app's home screen changes. `STEPS` has the hour of each text.
- `content/privacidad.md` and `content/condiciones.md`: the same files as in the Google Play version of the app. Change both places at once.
- `content/eliminar-cuenta.md`: how to delete an account, linked from the Google Play listing.
- `google-site-verification` in `build.py`: proves to Google that the site is ours. Keep it, or Google sign-in loses the verified name and logo of Beba.
- `OWNER` and `EMAIL` in `build.py`: who is responsible for the data, and the contact address.

Everything shown must come from made-up babies. No cookies, analytics or third-party requests: the font (Nunito, [SIL Open Font License](assets/OFL.txt)) is served from here.
