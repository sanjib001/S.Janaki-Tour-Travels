(() => {
  const WHATSAPP = '9779807621383';
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* storage blocked */ } },
  };
  const titles = { ne: document.title, en: 'S. Janaki Tours & Travels | Janakpur' };

  // Opening line for each WhatsApp link, by its data-msg key.
  const messages = {
    hello: ['नमस्ते, मलाई जानकारी चाहियो।', 'Namaste, I would like some information.'],
    work: ['नमस्ते, वैदेशिक रोजगारको कागजातबारे बुझ्नु थियो।', 'Namaste, I have a question about paperwork for working abroad.'],
    visa: ['नमस्ते, भिजिट भिसाबारे बुझ्नु थियो।', 'Namaste, I have a question about a visit visa.'],
    confirm: ['नमस्ते, मेरो टिकट confirm/OK गर्नु छ।', 'Namaste, I need my ticket confirmed / marked OK.'],
    domestic: ['नमस्ते, नेपालभित्रको उडानको टिकट चाहियो।', 'Namaste, I need a flight ticket inside Nepal.'],
    bus: ['नमस्ते, बस वा केबलकारको टिकट चाहियो।', 'Namaste, I need a bus or cable car ticket.'],
  };

  // Chrome has no Nepali month names of its own, so they are listed here.
  const MONTHS = [['जनवरी', 'January'], ['फेब्रुअरी', 'February'], ['मार्च', 'March'], ['अप्रिल', 'April'], ['मे', 'May'], ['जुन', 'June'],
    ['जुलाई', 'July'], ['अगस्ट', 'August'], ['सेप्टेम्बर', 'September'], ['अक्टोबर', 'October'], ['नोभेम्बर', 'November'], ['डिसेम्बर', 'December']];

  // Page text is Nepali in the HTML; English lives in data-en.
  const nodes = $$('[data-en]');
  nodes.forEach((n) => { n.dataset.ne = n.textContent; });

  let lang = 'ne';
  let filter = 'all';
  const t = (pair) => pair[lang === 'ne' ? 0 : 1];
  const rupees = (n) => `${t(['रु.', 'Rs'])} ${n.toLocaleString('en-IN')}`;
  const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
  // A message is a greeting, the details and a closing line, with a blank line between. *Stars* are bold in WhatsApp.
  const compose = (greeting, details, closing) => [greeting, details.filter(Boolean).join('\n'), closing].filter(Boolean).join('\n\n');
  const send = (...parts) => window.open(waLink(compose(...parts)), '_blank', 'noopener');
  const line = (label, value) => (value ? `*${t(label)}:* ${value}` : '');
  const niceDate = (iso) => {
    const [y, m, d] = iso.split('-').map(Number);
    return `${d} ${t(MONTHS[m - 1])} ${y}`;
  };

  /* Flight enquiry */
  const form = $('#enquiry');
  const picked = () => form.querySelector('[name=to]:checked').closest('label').querySelector('.name');
  const city = $('#city');
  const cityName = () => (!city.disabled && city.value ? city.selectedOptions[0].textContent : '');
  // The city list only applies to flights inside Nepal; disabled fields are not required or sent.
  const showDestination = () => {
    const inNepal = form.querySelector('[name=to]:checked').value === 'nepal';
    $('#city-field').hidden = !inNepal;
    city.disabled = !inNepal;
    $('#dest').textContent = (city.value !== 'other' && cityName()) || (lang === 'en' && picked().dataset.routeEn) || picked().textContent;
  };
  form.addEventListener('change', (e) => {
    showDestination();
    if (e.target.name !== 'to') return;
    // On phones the arches are a swipeable row: bring the chosen one to the middle.
    const row = $('.arcade');
    const arch = e.target.closest('label');
    row.scrollTo({ left: arch.offsetLeft - (row.clientWidth - arch.offsetWidth) / 2 });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const to = d.get('city') === 'other' ? t(['नेपालको अर्को सहर', 'another city in Nepal']) : cityName() || picked().textContent;
    send(t(['नमस्ते, हवाई टिकटको भाडा सोध्नु थियो।', 'Namaste, I would like to know the fare for a flight.']), [
      line(['रुट', 'Route'], t([`जनकपुरबाट ${to}`, `Janakpur to ${to}`])),
      line(['मिति', 'Date'], d.get('date') ? niceDate(d.get('date')) : t(['अझै तय छैन', 'Not decided yet'])),
      line(['यात्रा', 'Trip'], d.get('trip') === 'return' ? t(['जाने र फर्कने', 'Return']) : t(['जाने मात्र', 'One way'])),
      line(['यात्रु संख्या', 'Travellers'], d.get('pax')),
    ], t(['कृपया भाडा र उपलब्ध उडानबारे जानकारी दिनुहोस्। धन्यवाद।', 'Please send me the fare and available flights. Thank you.']));
  });

  /* Destinations, packages and their details */
  function renderPlaces() {
    $('#filters').innerHTML = TYPES.map(([id, name]) => `<button type="button" data-type="${id}" aria-pressed="${id === filter}">${t(name)}</button>`).join('');
    const shown = PLACES.filter((p) => filter === 'all' || p.type === filter);
    $('#places').classList.toggle('filtered', filter !== 'all');
    $('#places').innerHTML = shown.map((p) => `<button type="button" class="${p.size || ''}" data-place="${p.id}">
      <img src="images/${p.id}.webp" loading="lazy" alt=""><span><b>${t(p.name)}</b><i>${t(p.line)}</i></span></button>`).join('');
  }

  function renderPackages() {
    $('#package-list').innerHTML = PACKAGES.map((p, i) => `<article>
      <span class="arch"><img src="images/${p.image}.webp" loading="lazy" alt=""></span>
      <div><h3>${t(p.name)}</h3><p>${t(p.days)}</p>
      <p class="price"><strong>${rupees(p.price)}</strong> <small>${t(['प्रति व्यक्ति, नमूना मूल्य', 'per person, sample price'])}</small></p>
      <button type="button" class="link" data-package="${i}" aria-label="${t(['योजना हेर्नुहोस्', 'See the plan'])}: ${t(p.name)}">${t(['योजना हेर्नुहोस्', 'See the plan'])}</button></div></article>`).join('');
  }

  function renderPlanner() {
    const to = $('#plan-to');
    const month = $('#plan-month');
    const keep = [to.value, month.value];
    to.innerHTML = `<option value="">${t(['अझै तय छैन', 'Undecided'])}</option>${PLACES.map((p) => `<option value="${p.id}">${t(p.name)}</option>`).join('')}`;
    const now = new Date();
    month.innerHTML = `<option value="">${t(['जुनसुकै बेला', 'Any time'])}</option>${Array.from({ length: 12 }, (_, i) => {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const name = `${t(MONTHS[d.getMonth()])} ${d.getFullYear()}`;
      return `<option value="${d.getFullYear()}-${d.getMonth() + 1}">${name}</option>`;
    }).join('')}`;
    [to.value, month.value] = keep;
  }

  const dialog = $('#details');
  function openDetails({ image, name, body, text }) {
    $('#details-body').innerHTML = `<img src="images/${image}.webp" alt=""><div class="inside"><h2 id="details-title">${name}</h2>${body}
      <a class="btn wa" target="_blank" rel="noopener" href="${waLink(text)}">${t(['WhatsApp मा सोध्नुहोस्', 'Ask on WhatsApp'])}</a></div>`;
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  function openPlace(p) {
    openDetails({
      image: p.id, name: t(p.name),
      body: `<p>${t(p.line)}</p><dl><div><dt>${t(['उचाइ', 'Altitude'])}</dt><dd>${p.altitude}</dd></div><div><dt>${t(['राम्रो समय', 'Best time'])}</dt><dd>${t(p.season)}</dd></div><div><dt>${t(['चाहिने समय', 'Time needed'])}</dt><dd>${t(p.days)}</dd></div></dl>
        <h3>${t(['हेर्ने ठाउँ', 'Places to see'])}</h3><ul>${p.see.map((s) => `<li>${t(s)}</li>`).join('')}</ul>`,
      text: compose(t(['नमस्ते, यो ठाउँको भ्रमणबारे बुझ्नु थियो।', 'Namaste, I would like to visit this place.']), [
        line(['ठाउँ', 'Place'], t(p.name)),
        line(['चाहिने समय', 'Time needed'], t(p.days)),
      ], t(['कृपया योजना र खर्चबारे जानकारी दिनुहोस्। धन्यवाद।', 'Please send me a plan and the cost. Thank you.'])),
    });
  }
  function openPackage(p) {
    openDetails({
      image: p.image, name: t(p.name),
      body: `<p>${t(p.days)}, <strong>${rupees(p.price)}</strong> ${t(['प्रति व्यक्ति', 'per person'])}</p>
        <p class="sample">${t(['यो डेमोका लागि राखिएको नमूना हो। वास्तविक मूल्य र मिति कार्यालयमा सोध्नुहोस्।', 'This is a sample for the demo. Ask the office for real prices and dates.'])}</p>
        <h3>${t(['दिनअनुसारको योजना', 'Day by day'])}</h3><ol>${p.plan.map((s) => `<li>${t(s)}</li>`).join('')}</ol>`,
      text: compose(t(['नमस्ते, यो प्याकेजबारे बुझ्नु थियो।', 'Namaste, I am interested in this package.']), [
        line(['प्याकेज', 'Package'], t(p.name)),
        line(['अवधि', 'Length'], t(p.days)),
      ], t(['कृपया मूल्य र उपलब्ध मितिबारे जानकारी दिनुहोस्। धन्यवाद।', 'Please send me the price and available dates. Thank you.'])),
    });
  }
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-type]');
    if (!b) return;
    filter = b.dataset.type;
    renderPlaces();
    $(`#filters [data-type=${filter}]`).focus();
  });
  $('#places').addEventListener('click', (e) => {
    const b = e.target.closest('[data-place]');
    if (b) openPlace(PLACES.find((p) => p.id === b.dataset.place));
  });
  $('#package-list').addEventListener('click', (e) => {
    const b = e.target.closest('[data-package]');
    if (b) openPackage(PACKAGES[b.dataset.package]);
  });
  $('#details-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  /* Trip planner and message form */
  const chosen = (select) => (select.value ? select.selectedOptions[0].textContent : '');
  $('#planner').addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    send(t(['नमस्ते, नेपालभित्र भ्रमणको योजना बनाउनु थियो।', 'Namaste, I would like to plan a trip in Nepal.']), [
      line(['ठाउँ', 'Where'], $('#plan-to').selectedOptions[0].textContent),
      line(['महिना', 'When'], $('#plan-month').selectedOptions[0].textContent),
      line(['यात्रु संख्या', 'Travellers'], d.get('pax')),
      line(['फोन', 'Phone'], d.get('phone').trim()),
    ], t(['कृपया योजना र खर्चबारे जानकारी दिनुहोस्। धन्यवाद।', 'Please send me a plan and the cost. Thank you.']));
  });
  $('#message').addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    send(t(['नमस्ते।', 'Namaste.']), [
      line(['नाम', 'Name'], d.get('name').trim()),
      line(['फोन', 'Phone'], d.get('phone').trim()),
      line(['विषय', 'About'], chosen(e.target.elements.topic)),
    ], d.get('text').trim());
  });

  /* Language, theme and menu */
  function showTheme() {
    const dark = document.documentElement.dataset.theme === 'dark';
    $('#theme').setAttribute('aria-label', dark ? t(['उज्यालो मोड', 'Light mode']) : t(['अँध्यारो मोड', 'Dark mode']));
  }
  function setLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.title = titles[lang];
    nodes.forEach((n) => { n.textContent = n.dataset[lang]; });
    $('#lang').textContent = lang === 'ne' ? 'English' : 'नेपाली';
    $('#lang').lang = lang === 'ne' ? 'en' : 'ne';
    $$('[data-msg]').forEach((a) => {
      a.href = waLink(t(messages[a.dataset.msg]));
      a.target = '_blank';
      a.rel = 'noopener';
    });
    showDestination();
    renderPlaces();
    renderPackages();
    renderPlanner();
    showTheme();
    store.set('lang', lang);
  }
  $('#lang').addEventListener('click', () => setLang(lang === 'ne' ? 'en' : 'ne'));
  $('#theme').addEventListener('click', () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    store.set('theme', root.dataset.theme);
    showTheme();
  });
  const menu = $('#menu');
  const setMenu = (open) => {
    menu.setAttribute('aria-expanded', open);
    $('#nav').classList.toggle('open', open);
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  $('#nav').addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
  });

  // Play the arch entrance once, then drop the class so it can never replay.
  const arcade = $('.arcade');
  arcade.classList.add('enter');
  setTimeout(() => arcade.classList.remove('enter'), 1200);

  const now = new Date();
  $('#year').textContent = now.getFullYear();
  $('#date').min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

  const asked = new URLSearchParams(location.search).get('lang') || store.get('lang');
  setLang(asked === 'en' ? 'en' : 'ne');
})();
