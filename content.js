/* ============================================================================
   CHANGE YOUR WEBSITE HERE

   All the words, posters, pictures, films and links on the homepage are in
   this one file, in the same order as the page, from top to bottom.

      1  YOUR DETAILS        email, WhatsApp, Instagram, Behance
      2  MENU                the links at the top
      3  OPENING             "Meet your designer", and the pictures behind it
      4  WEBSITES            the projects that run inside the frame
      5  BRANDS              the seven brands people can play with
      6  REAL LIFE PHOTOS    sign, cups, packs, bags
      7  GRAPHICS            logos and packaging
      8  POSTERS
      9  POSTER MAKER
     10  ILLUSTRATIONS
     11  FILMS               your animation videos
     12  QUOTE               the big list people choose from
     13  STEPS               how a project runs
     14  REVIEWS
     15  ABOUT
     16  CONTACT
     17  FOOTER

   HOW TO CHANGE THINGS
     Words     Change only the text between the quotes '...'
     Picture   Put the file in the img folder, then write its path in src
     Add       Copy a whole { ... }, line, paste it below, and change it
     Remove    Delete the whole { ... }, line
     Reorder   Move the line up or down

   THREE RULES
     Keep the comma at the end of every line.
     Write an apostrophe like this: ’   (a plain ' ends the text too early)
     Put *stars* around words in a heading to give them the accent colour.

   If a list is empty, its section disappears from the page by itself.
   Colours and fonts are at the top of css/site.css.
   README.md explains everything step by step.
   ============================================================================ */

const SITE = {

  /* ------------------------------------------------------------------ 1 ---
     YOUR DETAILS
     Leave '' empty for anything you don't want to show. */
  details: {
    name: 'Prabhas Maringanti',
    firstName: 'Prabhas',
    email: 'prabhasinspire@gmail.com',
    whatsapp: '',       // country code and number, digits only: '919876543210'
    instagram: '',      // full link: 'https://instagram.com/yourname'
    behance: '',        // full link: 'https://behance.net/yourname'
  },

  /* ------------------------------------------------------------------ 2 ---
     MENU */
  menu: {
    websites: 'Websites',
    brands: 'Brands',
    posters: 'Posters',
    illustrations: 'Illustration',
    films: 'Films',
    button: 'Start a project',
  },

  /* ------------------------------------------------------------------ 3 ---
     OPENING */
  opening: {
    firstLine: 'Meet your',

    // The word that keeps changing.
    //   word    what people read
    //   play    how the word moves: 'design' 'code' 'draw' 'print' 'animate'
    //   lights  which pictures behind it light up:
    //           'app' 'brand' 'poster' 'illustration' 'film'
    roles: [
      { word: 'designer',     play: 'design',  lights: 'brand' },
      { word: 'developer',    play: 'code',    lights: 'app' },
      { word: 'illustrator',  play: 'draw',    lights: 'illustration' },
      { word: 'poster maker', play: 'print',   lights: 'poster' },
      { word: 'animator',     play: 'animate', lights: 'film' },
    ],
    secondsPerWord: 5.6,

    intro: 'For founders and small businesses who refuse to look ordinary.',
    mainButton: 'Start a project',
    secondButton: 'See the work',

    // The wall of pictures behind the words: 5 rows of 5.
    // Keep 25 lines. The 13th is the one in the middle.
    //   one wide picture    { kind: 'app', src: 'wide.webp', phone: 'tall.webp' },
    //   two tall pictures   { kind: 'poster', src: ['one.webp', 'two.webp'] },
    wall: [
      // row 1
      { kind: 'app', src: 'img/wall/web/21-you.webp', phone: 'img/wall/tel/22-you.webp' },
      { kind: 'poster', src: ['img/wall/event-code-for-humanity.webp', 'img/wall/event-pm-kickoff.webp'] },
      { kind: 'app', src: 'img/wall/web/15-map-city.webp', phone: 'img/wall/tel/14-map-city.webp' },
      { kind: 'photo', src: 'img/wall/pic/sunset.webp' },
      { kind: 'app', src: 'img/site/bi1.webp' },
      // row 2
      { kind: 'photo', src: 'img/wall/pic/hall.webp' },
      { kind: 'illustration', src: ['img/illustrations/charminar-last-light.svg', 'img/illustrations/cutting-chai.svg'] },
      { kind: 'brand', src: ['img/graphics/dabba-logo.webp', 'img/graphics/metre-cups.webp'] },
      { kind: 'app', src: 'img/wall/web/18-plan.webp', phone: 'img/wall/tel/15-plan-my-day.webp' },
      { kind: 'film', src: ['video/film1.mp4', 'video/film3.mp4'] },
      // row 3
      { kind: 'app', src: 'img/wall/v1/13-hackathons.webp', phone: 'img/wall/ward/mirror-ethnic.webp' },
      { kind: 'poster', src: ['img/wall/event-ai-safety.webp', 'img/wall/event-reality-check.webp'] },
      { kind: 'app', src: 'img/web/01-home.webp', phone: 'img/tel/02-discover.webp' },
      { kind: 'illustration', src: ['img/illustrations/auto-at-midnight.svg', 'img/illustrations/mango-season.svg'] },
      { kind: 'brand', src: ['img/graphics/last-note-box.webp', 'img/graphics/patang-paper.webp'] },
      // row 4
      { kind: 'poster', src: ['img/posters/lamp-lights-off.webp', 'img/posters/kites-look-up.webp'] },
      { kind: 'app', src: 'img/site/hd1.webp' },
      { kind: 'film', src: ['video/film2.mp4', 'video/film1.mp4'] },
      { kind: 'poster', src: ['img/posters/monsoon-umbrella.webp', 'img/posters/pickle-hot-takes.webp'] },
      { kind: 'app', src: 'img/wall/web/11-event.webp', phone: 'img/wall/tel/07-event.webp' },
      // row 5
      { kind: 'app', src: 'img/wall/web/14-map-india.webp', phone: 'img/wall/tel/13-map-india.webp' },
      { kind: 'photo', src: 'img/wall/pic/stairs.webp' },
      { kind: 'brand', src: ['img/graphics/monsoon-sleeve.webp', 'img/graphics/namoona-post.webp'] },
      { kind: 'app', src: 'img/wall/web/08-browse.webp', phone: 'img/wall/tel/10-list.webp' },
      { kind: 'illustration', src: ['img/illustrations/sunday-radio.svg', 'img/illustrations/namoona-shop.webp'] },
    ],
  },

  /* ------------------------------------------------------------------ 4 ---
     WEBSITES
       name      project name
       logo      picture for the button. Leave '' to show the first letter
       line      one sentence about it
       live      the website that runs inside the frame
       picture   use this instead of live if there is no website
       buttons   links under the frame. sameTab: true keeps people on your site

     Some websites block being shown inside another page. If the frame stays
     empty, delete live and use picture. */
  websites: {
    heading: 'Don’t just look. Take them for a spin.',
    list: [
      {
        name: 'EventRadar',
        logo: 'img/logos/eventradar.svg',
        line: 'Finds events in Indian cities and plans your day around them.',
        live: 'demo/app.html',
        buttons: [
          { label: 'Open website', link: 'demo/app.html' },
          { label: 'Case study', link: 'eventradar.html', sameTab: true },
        ],
      },
      {
        name: 'Wardrobe Mirror',
        logo: 'img/logos/wardrobe-mirror.svg',
        line: 'Android app. Try outfits on a mannequin before you get dressed.',
        live: 'sites/screens.html?p=wardrobe',
        buttons: [
          { label: 'Case study', link: 'wardrobe-mirror.html', sameTab: true },
        ],
      },
      {
        name: 'VET-AI',
        logo: 'img/logos/vet-ai.svg',
        line: 'Checks a business idea against companies already doing it.',
        live: 'https://vet-ai-frontend-two.vercel.app',
        buttons: [
          { label: 'Open website', link: 'https://vet-ai-frontend-two.vercel.app' },
        ],
      },
      {
        name: 'AI Helpdesk',
        logo: 'img/logos/ai-helpdesk.svg',
        line: 'Answers IT questions and passes the hard ones to a person. Screens from the app; the website asks you to sign in.',
        live: 'sites/screens.html?p=helpdesk',
        buttons: [
          { label: 'Open website', link: 'https://multi-agent-helpdesk.vercel.app' },
        ],
      },
      {
        name: 'NorthStar',
        logo: 'img/logos/northstar.svg',
        line: 'Shows where orders get stuck between sale and payment. Made-up data.',
        live: 'sites/northstar.html',
        buttons: [
          { label: 'Open website', link: 'sites/northstar.html' },
        ],
      },
      {
        name: 'Retail dashboard',
        logo: 'img/logos/retail-dashboard.svg',
        line: 'Five dashboard pages for a fictional UK shop.',
        live: 'sites/screens.html?p=retail',
        buttons: [
          { label: 'See the project', link: 'https://github.com/PrabhasMaringanti-20/uk-retail-sales-bi-dashboard' },
        ],
      },
      {
        name: 'AI Mentor Hub',
        logo: 'img/logos/ai-mentor-hub.svg',
        line: 'An early learning website, with lessons and quizzes.',
        live: 'sites/mentor/index.html',
        buttons: [
          { label: 'Open website', link: 'sites/mentor/index.html' },
        ],
      },
      {
        name: 'Developer site',
        logo: 'img/logos/developer-site.svg',
        line: 'My site for software work.',
        live: 'https://maringantiprabhas.vercel.app',
        buttons: [
          { label: 'Open website', link: 'https://maringantiprabhas.vercel.app' },
        ],
      },
    ],
  },

  /* ------------------------------------------------------------------ 5 ---
     BRANDS
     You can change the words and the order, or delete a brand.
     Don't change scene: it picks the moving drawing. Those drawings are code,
     in js/brand-scenes.js. Your own brand work goes in 6 and 7. */
  brands: {
    heading: 'Be the one they remember',
    intro: 'Seven brands I invented, each built on one idea. Pick one and play with it.',
    list: [
      { scene: 'metre', name: 'Metre Coffee', kind: 'A filter coffee bar. Concept.',
        line: 'Good filter coffee is poured from a height. So the height became the brand.' },
      { scene: 'forty', name: 'Forty Days', kind: 'A mango pickle maker. Concept.',
        line: 'Good pickle needs forty days of sun. So the jar counts them for you.' },
      { scene: 'dabba', name: 'Dabba Club', kind: 'A lunch subscription app. Concept.',
        line: 'Home-style lunch, delivered in the box everyone already knows. The app works like the box: open it, swap a layer, close it.' },
      { scene: 'deepa', name: 'Deepa', kind: 'A brass lamp maker. Concept.',
        line: 'One lamp with five wicks, one for each person at home. The room gets brighter as they arrive.' },
      { scene: 'monsoon', name: 'Monsoon Sessions', kind: 'A rooftop gig series. Concept.',
        line: 'Live music in the wettest month of the year. The umbrella is a record, and it keeps the crowd dry.' },
      { scene: 'attar', name: 'Last Note', kind: 'An attar perfume house. Concept.',
        line: 'Attar changes on your skin all day. So the flower opens with the hours, from rose to jasmine to oud.' },
      { scene: 'patang', name: 'Patang', kind: 'A kite festival. Concept.',
        line: 'Every ticket is a real paper kite. Four patterns and five colours cover the signs, the posts and the sky.' },
    ],
  },

  /* ------------------------------------------------------------------ 6 ---
     REAL LIFE PHOTOS
     These five are SAMPLES, not your work. Replace each one with a photo of
     your own, for example:
       { src: 'img/mine/cafe-sign.jpg', title: 'Sign for a cafe', note: 'Client work, 2026' }, */
  realLife: {
    heading: 'Out in the real world',
    list: [
      { src: 'img/sample/sign.webp', title: 'A shop sign', note: 'Sample photo, not my work' },
      { src: 'img/sample/cup.webp', title: 'Cups people post', note: 'Sample photo, not my work' },
      { src: 'img/sample/pack.webp', title: 'A box worth keeping', note: 'Sample photo, not my work' },
      { src: 'img/sample/menu.webp', title: 'A menu with a mood', note: 'Sample photo, not my work' },
      { src: 'img/sample/bag.webp', title: 'A bag that gets carried', note: 'Sample photo, not my work' },
    ],
  },

  /* ------------------------------------------------------------------ 7 ---
     GRAPHICS: logos, packaging, social posts
     Best picture size: 1200 wide x 1500 tall. */
  graphics: {
    heading: 'Small marks, long memories',
    list: [
      { src: 'img/graphics/dabba-logo.webp', title: 'Dabba Club, logo', note: 'Concept' },
      { src: 'img/graphics/metre-cups.webp', title: 'Metre Coffee, cups', note: 'Concept' },
      { src: 'img/graphics/monsoon-sleeve.webp', title: 'Monsoon Sessions, sleeve', note: 'Concept' },
      { src: 'img/graphics/patang-paper.webp', title: 'Patang, wrapping paper', note: 'Concept' },
      { src: 'img/graphics/last-note-box.webp', title: 'Last Note, perfume box', note: 'Concept' },
      { src: 'img/graphics/namoona-post.webp', title: 'Namoona Masala, post', note: 'Fictional brand' },
    ],
  },

  /* ------------------------------------------------------------------ 8 ---
     POSTERS
     Best picture size: 1200 wide x 1500 tall.
     More finished posters are waiting in img/posters. */
  posters: {
    heading: 'Posters that stop people mid-step',
    intro: 'One idea. One glance. Done.',
    list: [
      { src: 'img/posters/monsoon-bring-a-towel.webp', title: 'Bring a towel', note: 'Monsoon Sessions, concept' },
      { src: 'img/posters/coffee-open-early.webp', title: 'Open before your alarm', note: 'Metre Coffee, concept' },
      { src: 'img/posters/kites-14-january.webp', title: '14 January', note: 'Patang, concept' },
      { src: 'img/posters/pickle-forty-days.webp', title: 'Almost', note: 'Forty Days, concept' },
      { src: 'img/posters/lunch-home-food.webp', title: 'Home food, not at home', note: 'Dabba Club, concept' },
      { src: 'img/posters/perfume-one-drop.webp', title: 'No spray', note: 'Last Note, concept' },
      { src: 'img/posters/lamp-five-wicks.webp', title: 'Five wicks', note: 'Deepa, concept' },
      { src: 'img/posters/monsoon-rain-or-rain.webp', title: 'Rain or rain', note: 'Monsoon Sessions, concept' },
      { src: 'img/posters/coffee-three-cups.webp', title: 'Ask my grandmother', note: 'Metre Coffee, concept' },
      { src: 'img/posters/kites-kai-po-che.webp', title: 'Kai po che!', note: 'Patang, concept' },
    ],
  },

  /* ------------------------------------------------------------------ 9 ---
     POSTER MAKER: people type a name and get a poster */
  posterMaker: {
    heading: 'Type your name. Watch it turn into a poster.',
    intro: 'I drew ten patterns and eight colour pairs for EventRadar, so an event without artwork still gets a poster. It’s how I’d keep your posts looking like one brand.',
    label: 'Event or business name',
    example: 'Your Big Launch',
    newButton: 'New drawing',
    saveButton: 'Save as picture',
  },

  /* ----------------------------------------------------------------- 10 ---
     ILLUSTRATIONS
     Best picture size: 1200 wide x 1500 tall. SVG files work too. */
  illustrations: {
    heading: 'If you can imagine it, I can draw it',
    intro: 'For menus, packaging, apps and posts.',
    list: [
      { src: 'img/illustrations/auto-at-midnight.svg', title: 'Auto at midnight', note: 'Personal drawing' },
      { src: 'img/illustrations/charminar-last-light.svg', title: 'Charminar, last light', note: 'Personal drawing' },
      { src: 'img/illustrations/cutting-chai.svg', title: 'Cutting chai', note: 'Personal drawing' },
      { src: 'img/illustrations/sunday-radio.svg', title: 'Sunday radio', note: 'Personal drawing' },
      { src: 'img/illustrations/mango-season.svg', title: 'Mango season', note: 'Personal drawing' },
      { src: 'img/illustrations/namoona-shop.webp', title: 'Namoona Masala, the shop', note: 'Fictional brand' },
    ],
  },

  /* ----------------------------------------------------------------- 11 ---
     FILMS: your animation videos
     Put the video in the video folder. MP4, tall like a phone (1080 x 1920),
     and under 10 MB so it starts quickly.
       src     the video
       cover   a picture shown until the video plays. You can leave it ''
     To swap a film and keep everything else, give your new file the same name
     as the old one and replace it: video/film1.mp4 */
  films: {
    heading: 'And then it started moving',
    intro: 'Short films, animated in code. Turn the sound on.',
    list: [
      { src: 'video/film1.mp4', cover: 'video/film1.webp', title: 'Paper Street', note: 'Fictional brand' },
      { src: 'video/film2.mp4', cover: 'video/film2.webp', title: 'Spice Jars', note: 'Fictional brand' },
      { src: 'video/film3.mp4', cover: 'video/film3.webp', title: 'One Shape', note: 'Fictional brand' },
    ],
  },

  /* ----------------------------------------------------------------- 12 ---
     QUOTE: the big list people choose from
       name      the button in the contact form, and the name in your email
       big       the large words
       line      what they get
       sentence  how it reads in "Prabhas, I want..."
       play      how the word moves: 'design' 'code' 'draw' 'print' 'animate'
       colour    the colour that fills the row. Keep it light: the text is dark */
  quote: {
    heading: 'What shall we make unforgettable?',
    intro: 'Choose as many as you like. Your quote starts here.',
    list: [
      { name: 'App or website', big: 'Apps & websites', play: 'code', colour: '#8fd3ea',
        line: 'Screens, a prototype you can click, and the finished build too.', sentence: 'an app or website' },
      { name: 'Branding', big: 'Logos & branding', play: 'design', colour: '#ffc73a',
        line: 'Logo, colours, packaging and social posts that all belong together.', sentence: 'branding' },
      { name: 'Posters', big: 'Posters', play: 'print', colour: '#ff8a6b',
        line: 'Events, launches and offers, sized for print or any platform.', sentence: 'posters' },
      { name: 'Illustration', big: 'Illustrations', play: 'draw', colour: '#f6a9bd',
        line: 'One style made for you, across menus, packs and apps.', sentence: 'illustrations' },
      { name: 'Film', big: 'Short films', play: 'animate', colour: '#b9b4ff',
        line: 'Animated ads and reels, drawn to fit your brand.', sentence: 'a short film' },
    ],
    add: 'Add',
    added: 'Added',
    button: 'Get my quote',
  },

  /* ----------------------------------------------------------------- 13 ---
     STEPS: how a project runs */
  steps: {
    heading: 'From “what if” to “wow”',
    list: [
      { title: 'Spill the idea', text: 'A voice note, a napkin sketch, half a sentence. Messy is welcome.' },
      { title: 'Shake on it', text: 'What you get, what it costs and when it lands, all in writing before I start.' },
      { title: 'See the first spark', text: 'One screen or one poster, early. Love it, or turn it around while turning is easy.' },
      { title: 'Play with it, then own it', text: 'Hold it on your own phone, push every button, ask for changes. When you’re happy, the files are yours.' },
    ],
  },

  /* ----------------------------------------------------------------- 14 ---
     REVIEWS
     Hidden until you add one. Use real words from real clients only:
       { text: 'What they said', name: 'Their name', role: 'Owner, Their Company' }, */
  reviews: {
    list: [
    ],
  },

  /* ----------------------------------------------------------------- 15 ---
     ABOUT */
  about: {
    heading: 'A designer who can also *build it*',
    intro: 'I’m Prabhas. The map says Hyderabad. My head lives somewhere in the sphere of creativity.',
    text: 'I draw the idea, then write the code that brings it to life. Nothing gets lost on the way, because it never leaves my hands.',
  },

  /* ----------------------------------------------------------------- 16 ---
     CONTACT: the form. The choices come from 12 QUOTE. */
  contact: {
    heading: 'Your idea has waited long enough',
    intro: 'Three quick answers and your message is written for you. Nothing is stored on this site.',
    question1: 'What do you need?',
    question2: 'What is it, and who is it for?',
    example2: 'A booking site for my salon. Customers mostly use phones.',
    question3: 'When do you need it?',
    example3: 'By mid March, or no rush',
    sendButton: 'Get my quote',
    whatsappButton: 'Open in WhatsApp',
    copyButton: 'Copy the message',
  },

  /* ----------------------------------------------------------------- 17 ---
     FOOTER
     Keep the map and event credits while EventRadar is on the site. */
  footer: {
    left: 'Prabhas Maringanti, Hyderabad',
    credits: 'Maps in EventRadar © OpenStreetMap contributors. Event listings by Techsnap, CC BY 4.0. Stage pictures were made with AI tools. Namoona Masala is a fictional brand.',
  },
};
