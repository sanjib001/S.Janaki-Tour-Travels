# S. Janaki Tours & Travels: demo website

Static site (HTML, CSS, JavaScript) with no build step. Open `index.html`, or upload the folder to any web host.

- Nepali by default, with an English switch. Add `?lang=en` to open it in English.
- Nepali text is in `index.html`; its English version is in each element's `data-en`.
- The WhatsApp number and ready-made messages are at the top of `js/main.js`.
- The cities for flights inside Nepal are the `<option>` lines under `id="city"` in `index.html`. Confirm the list with the office.
- Destinations and packages are in `js/data.js`. **The packages and prices are samples**: replace them with real ones, then remove the sample notes in `index.html` (`class="sample"`) and `js/main.js`.
- The map finds the office by its Google Maps listing name.
- Before going live, remove the `noindex` line in `index.html`.
- Photos are CC0 or public domain, so no credits are needed on the site. `IMAGE-SOURCES.md` records where each came from.
