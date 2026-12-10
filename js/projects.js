window.PROJECTS = [
  {
    id: 'kallantie',
    category: 'client',
    image: 'images/huolto.png',
    title: { fi: 'Kallantien autohuolto', en: 'Kallantien autohuolto' },
    text: {
      fi: 'Toteutettu oppilastyönä yritykselle. Ensimmäinen asiakastyöni.',
      en: 'Built as a student project for a company. My first client work.'
    },
    link: { type: 'live', url: 'https://kallantienautohuolto.fi/' }
  },
  {
    id: 'kalenteri',
    category: 'client',
    image: 'images/kalenteri.png',
    title: { fi: 'Huoltovarauskalenteri', en: 'Service booking calendar' },
    text: {
      fi: 'Huoltovarauskalenteri, joka on toteutettu oppilastyönä yritykselle.',
      en: 'A service booking calendar built as a student project for a company.'
    },
    link: { type: 'github', url: 'https://github.com/Justus45/kalenteri' }
  },
  {
    id: 'elokuvahaku',
    category: 'school',
    image: 'images/elokuvahaku.png',
    title: { fi: 'CineHaku – elokuva- ja sarjahaku', en: 'CineHaku – movie & series search' },
    text: {
      fi: 'React- ja Tailwind-sovellus elokuvien ja sarjojen hakuun TVMaze-rajapinnasta. Suodata genren ja vuoden mukaan ja tallenna suosikit.',
      en: 'A React and Tailwind app for searching movies and series from the TVMaze API. Filter by genre and year and save your favourites.'
    },
    details: {
      fi: [
        'Toteutus: Sovellus on rakennettu Reactilla (Vite). Tyylit ja responsiivisuus on tehty Tailwind CSS v4:llä grid- ja flexbox-ratkaisuin. Tilanhallinta tehdään Reactin omilla hookeilla (useState, useEffect, useMemo), ja suodatuslogiikka on optimoitu useMemolla. Suosikkilista tallentuu selaimen paikalliseen muistiin, joten valinnat säilyvät sivun päivityksen jälkeen.',
        'Käyttö: Käyttäjä hakee elokuvia ja sarjoja kirjoittamalla nimen hakukenttään tai klikkaamalla pikanappeja. Tuloksia voi suodattaa genren ja julkaisuvuoden mukaan. Kortin sydänpainikkeella tittelin voi lisätä suosikkeihin ja poistaa sieltä, ja kortista avautuu ikkuna, jossa näkyvät kuvaus ja muut tiedot. Latausanimaatiot ja hover-efektit antavat välitöntä palautetta.',
        'Tekniikka: Tiedot haetaan TVMaze-rajapinnasta asynkronisesti (async/await ja fetch). API-kutsut ovat omassa api.js-tiedostossaan, jossa vastaus siivotaan esimerkiksi HTML-tageista ennen näyttämistä.'
      ],
      en: [
        'Implementation: The app is built with React (Vite). Styling and responsiveness use Tailwind CSS v4 with grid and flexbox. State is managed with React’s own hooks (useState, useEffect, useMemo), and the filtering logic is optimised with useMemo. The favourites list is saved in the browser’s local storage, so choices survive a page refresh.',
        'Usage: Users search for movies and series by typing a title or clicking quick-search buttons, and can filter results by genre and release year. The heart button on a card adds or removes a title from favourites, and clicking a card opens a window with its description and other details. Loading animations and hover effects give instant feedback.',
        'Technology: Data is fetched asynchronously from the TVMaze API (async/await and fetch). The API calls live in a separate api.js file, where the response is cleaned of things like HTML tags before it is displayed.'
      ]
    },
    tags: ['React', 'Vite', 'Tailwind CSS', 'TVMaze API'],
    link: { type: 'live', url: 'https://justus45.github.io/elokuvahaku/' }
  },
  {
    id: 'valuuttavahti',
    category: 'school',
    image: 'images/Valuuttavahti.png',
    title: { fi: 'Valuuttamuuntaja', en: 'Currency converter' },
    text: {
      fi: 'React-sovellus valuuttojen muuntamiseen EKP:n kursseilla. Kurssihistoria pylväsdiagrammina ja muunnosten tallennus.',
      en: 'A React app for converting currencies with ECB rates, with rate history as a bar chart and saved conversions.'
    },
    details: {
      fi: [
        'Toteutus: Sovellus on rakennettu Reactilla (Vite) ja tyylitelty Tailwind CSS:llä. Tilanhallinnassa ja laskennan optimoinnissa on käytetty hookeja (useState, useEffect, useMemo). Tallennetut muunnokset säilyvät selaimen paikallisessa muistissa sivun päivityksen jälkeen.',
        'Käyttö: Käyttäjä syöttää summan ja valitsee lähtö- ja kohdevaluutan alasvetovalikoista, jolloin tulos päivittyy reaaliaikaisesti. Valuutat voi vaihtaa päittäin yhdellä painikkeella, ja suosituimmat kurssit voi valita pikavalintakorteista. Viimeisten pankkipäivien kurssikehitys näkyy pylväsdiagrammina, ja muunnoksia voi tallentaa omalle listalle ja poistaa.',
        'Tekniikka: Sovellus toimii selaimessa clientina, joka hakee ajantasaiset ja historialliset kurssit Frankfurter-rajapinnasta (EKP:n data) HTTP GET -pyynnöillä ja käsittelee JSON-vastauksen. Tiedonhaku on eriytetty omaan moduuliinsa (currencyApi.js), vaihtokurssi ja muunnettu summa lasketaan useMemolla, ja lataus- ja virhetilat on käsitelty.'
      ],
      en: [
        'Implementation: The app is built with React (Vite) and styled with Tailwind CSS. State management and calculation optimisation use hooks (useState, useEffect, useMemo). Saved conversions are kept in the browser’s local storage, so they survive a page refresh.',
        'Usage: Users enter an amount and pick the source and target currencies from dropdowns, and the result updates in real time. The currencies can be swapped with one button, and popular rates can be picked from quick-select cards. Rate history for recent banking days is shown as a bar chart, and conversions can be saved to a personal list and removed.',
        'Technology: In the browser the app works as a client that fetches current and historical rates from the Frankfurter API (ECB data) with HTTP GET requests and processes the JSON response. Data fetching is separated into its own module (currencyApi.js), the exchange rate and converted amount are computed with useMemo, and loading and error states are handled.'
      ]
    },
    tags: ['React', 'Vite', 'Tailwind CSS', 'Frankfurter API'],
    link: { type: 'live', url: 'https://justus45.github.io/valuuttavahti/' }
  },
  {
    id: 'saasovellus',
    category: 'school',
    image: 'images/Saasovellus.png',
    title: { fi: 'Sääsovellus', en: 'Weather app' },
    text: {
      fi: 'React-sovellus, joka hakee kaupungin nykyisen sään ja 3 päivän ennusteen Open-Meteo-rajapinnoista.',
      en: 'A React app that fetches a city’s current weather and a 3-day forecast from the Open-Meteo APIs.'
    },
    details: {
      fi: [
        'Toteutus: Sovellus on tehty Reactilla (Vite) ja hookeilla, kuten useState ja useEffect. Ulkoasuun en käyttänyt valmiita CSS-kirjastoja, vaan tyylit on tehty perinteisellä CSS:llä. Värimaailma rakentuu lineaarisen gradientin varaan.',
        'Käyttö: Käyttäjä kirjoittaa kaupungin nimen hakukenttään tai valitsee pikahaun. Haun aikana sovellus kertoo hakevansa tietoja, ja virheistä, esimerkiksi jos kaupunkia ei löydy, ilmoitetaan käyttäjälle. Onnistuneesta haussa näytetään nykyinen lämpötila, tuulen nopeus ja suunta, säätila tekstinä sekä 3 päivän ennuste maksimi- ja minimilämpötiloineen. Käyttöliittymä on responsiivinen.',
        'Tekniikka: Sovellus tekee asynkronisia HTTP-pyyntöjä (async/await ja fetch) kahteen Open-Meteo-rajapintaan: geokoodaus löytää kaupungin koordinaatit ja ennustepalvelu hakee säätiedot. Virheet käsitellään try/catch/finally-rakenteella, ja useEffect hakee oletuskaupungin heti latautuessa, jotta sivu ei ole tyhjä avattaessa.'
      ],
      en: [
        'Implementation: The app is built with React (Vite) and hooks such as useState and useEffect. I didn’t use a ready-made CSS framework for the look; the styles are written in traditional CSS. The colour scheme is built around a linear gradient.',
        'Usage: Users type a city name into the search field or pick a quick search. While searching, the app shows that it is fetching data, and errors, for example when a city isn’t found, are shown to the user. A successful search shows the current temperature, wind speed and direction, the weather as text and a 3-day forecast with maximum and minimum temperatures. The interface is responsive.',
        'Technology: The app makes asynchronous HTTP requests (async/await and fetch) to two Open-Meteo APIs: geocoding finds the city’s coordinates and the forecast service returns the weather data. Errors are handled with try/catch/finally, and useEffect loads a default city on startup so the page isn’t empty when it opens.'
      ]
    },
    tags: ['React', 'Vite', 'CSS', 'Open-Meteo API'],
    link: { type: 'live', url: 'https://justus45.github.io/weather-app/' }
  },
  {
    id: 'ticket',
    category: 'school',
    image: 'images/ticket.png',
    title: { fi: 'Ticket-järjestelmä', en: 'Ticket system' },
    text: {
      fi: 'Henkilö voi luoda uuden ticketin, antaa sille prioriteetin ja kuvata ongelman.',
      en: 'A user can create a new ticket, set its priority and describe the problem.'
    },
    tags: ['PHP'],
    link: { type: 'live', url: 'https://tvt-linux.tvtedu.fi/~213583/Helpdesk/student/my_tickets.php' }
  },
  {
    id: 'talous',
    category: 'school',
    image: 'images/talous.png',
    title: { fi: 'Taloushallinto', en: 'Financial management' },
    text: {
      fi: 'Pienyrityksen taloushallintojärjestelmä, joka sisältää käyttöliittymän ja tietokannan.',
      en: 'A financial management system for a small business, including a user interface and a database.'
    },
    tags: ['PHP', 'SQL'],
    link: { type: 'live', url: 'https://tvt-linux.tvtedu.fi/~213583/pienyrittajan-taloushallinto/src/index.php' }
  },
  {
    id: 'kauppa',
    category: 'school',
    image: 'images/kauppa.png',
    title: { fi: 'Verkkokauppa', en: 'Online store' },
    text: {
      fi: 'Verkkokauppajärjestelmä, joka sisältää käyttöliittymän ja tilausvaihtoehdot.',
      en: 'An online store system with a user interface and ordering options.'
    },
    link: { type: 'live', url: 'https://tvt-linux.tvtedu.fi/~213583/verkkokauppa/' }
  },
  {
    id: 'teo',
    category: 'school',
    image: 'images/teo.png',
    title: { fi: 'TEO-järjestelmä', en: 'TEO system' },
    text: {
      fi: 'Tallentaa opiskelijoiden tiedot, hallitsee työpaikkoja ja työpaikkaohjaajia, luo TEO-jaksoja, suunnittelee näyttöjä, tallentaa arviointeja ja seuraa opiskelijoiden etenemistä.',
      en: 'Stores student information, manages workplaces and workplace instructors, creates on-the-job learning (TEO) periods, plans skills demonstrations, records assessments and tracks student progress.'
    },
    link: { type: 'live', url: 'https://tvt-linux.tvtedu.fi/~213583/TE/' },
    file: 'files/TEO.docx'
  }
];