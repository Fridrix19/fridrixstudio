// Portfolio cases told in the same story format as Tugrik, Polka and Vexel.
// Shots are [image path, button label]; modules are [title, text, shots].
// A part left out here is simply not rendered on the page.
const projects = (() => {
const sql = name => 'img/sql/' + name + '.png';
const fp = name => 'img/app/app_firstpower/preview_on_page_view/' + name + '.png';
const zen = n => 'img/zenitraproject/preview/' + n + '.png';
const event = name => 'img/presentation_project_meripriyatie/preview/' + name + '.png';
const g = hash => 'img/cases/gallery-' + hash + '.webp';

return {
    10: {
        title: 'BEATFOUND',
        file: 'beatfound.app',
        category: 'Music service · Web app',
        year: '2025',
        roleLine: 'Prototypes · UI/UX design · Full-stack',
        stack: ['HTML', 'CSS', 'JavaScript'],
        demo: 'https://fridrix19.github.io/laba3vercc/index.html',
        cover: g('7f3f466435'),
        previews: [['img/cases/beatfound/revenue.webp', 'Earnings'], ['img/cases/beatfound/autopilot.webp', 'Autopilot'], ['img/cases/beatfound/tariffs.webp', 'Plans']],
        description: 'A distributor web app for musicians and producers. It helps promote tracks and find beat matches among tracks on music platforms.',
        concept: 'Is my beat playing in someone else\'s track?',
        audience: 'Producers need to know where their music is being used. BEATFOUND finds similar beats, helps track how tracks are used and promotes releases across platforms.',
        scope: 'The main flow is the check: the user uploads an mp3 and sees the current check status, the latest result and a searchable history of all checks.',
        roles: [
            ['Prototypes', 'Built wireframes and flow prototypes before moving on to visuals.'],
            ['Interface', 'Designed the main workspace: file upload, check status and results history.'],
            ['Development', 'Turned the web app into a working product and adapted it for all devices.']
        ],
        design: 'A producer\'s dark desktop',
        visual: 'The interface is built on a dark base. The mp3 upload takes the main block, with the current check status and the latest result on the right. The check history sits below and comes with search.',
        palette: ['#060606', '#111111', '#7E75E7', '#FFFFFF'],
        mobile: 'On a phone, the side menu collapses into a burger, the upload and status cards stack into a single column, and sliders and toggles stretch to full width.',
        mobileShots: [['img/cases/beatfound/mobile.webp', 'Check'], ['img/cases/beatfound/revenue-m.webp', 'Earnings'], ['img/cases/beatfound/tariffs-m.webp', 'Plans']],
        modules: [
            ['Check a beat', 'The home screen is an mp3 upload. Next to it you can see how many checks are left this month, what\'s being checked now and how the last check ended. Below is a searchable history: a match was found for the track “Rapgod”, along with the platforms where it appears.', [['img/cases/beatfound/checks.webp', 'Check and history']]],
            ['Calculate income', 'The user adds a track and an artist, turns on the relevant royalties and sets their share with sliders. The table shows streams, income and date for each platform.', [['img/cases/beatfound/revenue.webp', 'Income counter']]],
            ['Put on autopilot', 'Autopilot rechecks selected beats on its own: weekly, every two weeks or monthly, and emails the results. Check limits depend on the plan, plans switch between yearly and monthly billing, and the remaining checks are shown in the profile.', [['img/cases/beatfound/autopilot.webp', 'Autopilot'], ['img/cases/beatfound/tariffs.webp', 'Plans: yearly'], ['img/cases/beatfound/tariffs-month.webp', 'Plans: monthly'], ['img/cases/beatfound/profile.webp', 'Profile']]]
        ],
        tech: [
            ['Distribution', 'Distributor features for promoting tracks on music platforms.'],
            ['Match detection', 'A system that detects beat matches among tracks on music platforms.'],
            ['Integrations', 'An API for working with music platforms.'],
            ['Adaptation', 'Cross-platform front-end build for all devices.']
        ],
        result: 'A complete web app from concept to launch: track promotion, beat match detection and full adaptation for all devices.',
        facts: [['Client', 'International client']]
    },
    9: {
        title: 'INNOWHITE',
        file: 'innowhite.html',
        category: 'Cosmetics · Corporate website',
        year: '2025',
        roleLine: 'Prototypes · Design · Full-stack',
        stack: ['React', 'JavaScript', 'HTML', 'CSS'],
        demo: 'https://fridrix19.github.io/innowhite_test/',
        cover: g('44bcecc6d4'),
        previews: [['img/cases/innowhite/hero.webp', 'Hero screen'], ['img/cases/innowhite/range.webp', 'Product range'], ['img/cases/innowhite/gallery.webp', 'Photo gallery']],
        description: 'A website for a maker of whitening oral care cosmetics. Built from scratch, from wireframes to a finished product.',
        concept: 'Why can you trust these cosmetics?',
        audience: 'Innowhite makes safe, science-backed whitening products. Customers need to understand that the product not only whitens but also protects the health of their smile.',
        scope: 'The site tells the story of the company\'s mission, products and quality standards, from idea to finished product. Content can be managed without a developer.',
        roles: [
            ['Prototypes', 'Built page wireframes and prototypes.'],
            ['Design', 'Created a responsive design for all devices.'],
            ['Development', 'Built the website, connected content management and turned the project into a finished product.']
        ],
        design: 'Gloss on black',
        visual: 'The first screen: a black background, a glass tooth in the center and gold crystals around the edges. The INNO WHITE heading runs in a gray-to-white gradient, and the navigation sits in a slim capsule at the top.',
        palette: ['#000000', '#303030', '#6B5729', '#C7C9C3'],
        mobile: 'On a phone, navigation moves into a full-screen burger menu, the range tabs wrap onto two lines, and the step and benefit cards stack into a single column.',
        mobileShots: [['img/cases/innowhite/mobile.webp', 'Hero screen'], ['img/cases/innowhite/range-m.webp', 'Product range'], ['img/cases/innowhite/menu-m.webp', 'Menu']],
        modules: [
            ['Get to know the brand', 'The site opens with a logo intro video, followed by a glass tooth and the tagline. Below are “About us” and the benefits: peroxide-free formulas, EAEU certificates and a science-based approach. The capsule navigation stays at the top all the way down.', [['img/cases/innowhite/hero.webp', 'Hero screen'], ['img/cases/innowhite/about.webp', 'About us'], ['img/cases/innowhite/advantages.webp', 'Benefits']]],
            ['Choose a product', 'The range is split into tabs: mouthwashes, gels, strips, kits, brushes and toothpastes. Within a tab, products are browsed with arrows, each with a photo and description. The “4 steps to the perfect formula” block explains how the product is made.', [['img/cases/innowhite/range.webp', 'Mouthwashes'], ['img/cases/innowhite/range-gels.webp', 'Gels'], ['img/cases/innowhite/steps.webp', '4 steps']]],
            ['Order or get in touch', 'The “Order” button opens a window listing the platforms where the products are sold: Wildberries and Instagram. Businesses get a separate B2B partnership block, and the photo gallery shows the product in real life.', [['img/cases/innowhite/order.webp', 'Order window'], ['img/cases/innowhite/contact.webp', 'Partnership'], ['img/cases/innowhite/gallery.webp', 'Photo gallery']]]
        ],
        result: 'A full-featured website built from scratch that reflects the company\'s mission: safe and effective teeth whitening.',
        facts: [['Client', 'Innowhite, Belarus']]
    },
    20: {
        title: 'Zenitra',
        file: 'zenithra.web',
        category: 'Web3 · Ecosystem landing page',
        year: '2024',
        roleLine: 'Lead designer · Frontend',
        accent: '#A178F6',
        cover: zen(5),
        previews: [[zen(1), 'About the project'], [zen(2), 'Roadmap'], [zen(6), 'Token']],
        description: 'An ecosystem for managing digital assets. The interface explains complex blockchain processes in plain language.',
        concept: 'How do you explain blockchain without jargon?',
        audience: 'Visitors come to understand what Zenitra is, where the project is heading and why the token matters. A complex technical foundation has to read as easily as a regular landing page.',
        scope: 'We developed the visual identity, page architecture, roadmap, tokenomics section and a responsive landing page. A PDF presentation complements the product strategy.',
        roles: [
            ['Brand identity', 'Developed the brand\'s visual identity.'],
            ['UI/UX', 'Designed the platform architecture, roadmap and tokenomics visualization.'],
            ['Frontend', 'Built a fast, responsive landing page.']
        ],
        design: 'Line art on black',
        visual: 'A dark background, outlined headings and isometric illustrations. Purple is reserved for buttons and navigation, while contrast highlights the roadmap stages and token features.',
        palette: ['#0A0A0A', '#141414', '#A178F6', '#58575B'],
        journey: 'Visitor journey',
        modules: [
            ['Understand the project', 'The first screen names the product and leads onward. Isometric graphics show the ecosystem, and the Key features block reveals what it can do.', [[zen(5), 'Home'], [zen(1), 'About']]],
            ['Explore the roadmap', 'The roadmap is split into four stages with tasks. On a separate page, the stages form a staircase: from building the team to completing the MVP.', [[zen(2), 'Four stages'], [zen(7), 'Staircase of stages']]],
            ['Understand the token', 'Token explains the token\'s role in the ecosystem; Token utility covers use cases: in-game economy, rewards, governance and staking. At the bottom are the community and a newsletter signup.', [[zen(3), 'Token'], [zen(6), 'Token utility'], [zen(4), 'Community']]]
        ],
        materials: [
            { title: 'Home page', file: 'img/zenitraproject/mainpage.pdf' },
            { title: 'Presentation', file: 'img/zenitraproject/presentation_project.pdf' },
            { title: 'Roadmap', file: 'img/zenitraproject/ruadmap.pdf' },
            { title: 'Token', file: 'img/zenitraproject/token.pdf' }
        ],
        result: 'A minimalist, typography-driven interface emphasizes Zenitra\'s technological edge. Page mockups and a PDF presentation lay out the product\'s growth strategy and technical foundation.',
        facts: [['Client', 'Zenitra Ecosystem']]
    },
    15: {
        title: 'OKAK Market',
        file: 'okak.app',
        category: 'Marketplace · Mobile app',
        year: '2025',
        roleLine: 'UX/UI design',
        phones: [['img/app/mocup/Okakmarketmain (Bezel).png', 'Home'], ['img/app/mocup/okak-home-short.webp', 'Product page']],
        description: 'A mobile grocery marketplace. The design focuses on fast search, transparent checkout and an appealing storefront.',
        concept: 'How do you find a product in a couple of taps?',
        audience: 'Shoppers come either for a specific product or for inspiration. They need search, clear categories and the price right on the card, without extra clicks.',
        scope: 'We designed user flows, the catalog, product page, search and filters, user account and cart, and then prepared mockups for development.',
        roles: [
            ['User flows', 'Designed the journey from search to purchase.'],
            ['Interface', 'Designed the catalog, product page, filters, user account and cart.'],
            ['Handoff', 'Prepared mockups for development.']
        ],
        design: 'Black accents on light',
        visual: 'A light background with black blocks for what matters most: the banner, the recommendation, the buy button. Products photographed without backgrounds keep the storefront clean.',
        palette: ['#F6F7FC', '#FFFFFF', '#3F3E3D', '#060606'],
        modules: [
            ['Find a product', 'Search and filter chips sit above the banner. Below are icon categories and recommendations with the price and a “Buy” button right on the card.', [['img/app/mocup/Okakmarketmain (Bezel).png', 'Home']], 'phones'],
            ['Check out', 'The product page has photos, size and quantity, a description and a “Frequently bought together” block. The “Buy now” button is pinned to the bottom along with the total.', [['img/app/mocup/okak-home-short.webp', 'Product page']], 'phones']
        ],
        result: 'A clean, functional marketplace interface. Navigation and product presentation help users quickly find and buy what they need.',
        facts: [['Client', 'OKAK']]
    },
    27: {
        title: 'FirstPower',
        file: 'firstpower.app',
        category: 'Fitness · Mobile app',
        year: '2024',
        roleLine: 'Research · UX/UI design · Design system',
        accent: '#8BCAE4',
        stack: ['Figma', 'Photoshop', 'Illustrator', 'InDesign'],
        phones: [['img/app/app_firstpower/mocup/mocup.png', 'Progress']],
        previews: [[fp(2), 'Competitors'], [fp(4), 'Wireframes'], [fp(21), 'Users']],
        description: 'A fitness app that brings workouts, sleep, nutrition and photo logs together in one place.',
        concept: 'What do popular fitness apps lack?',
        audience: 'We analyzed Adidas Running and Nike Training Club. One lacks training programs and sleep tracking; the other has many outdated programs and no feedback. Users range from a 32-year-old office worker to a 51-year-old IT specialist who decided to take up sports.',
        scope: 'FirstPower fills these gaps: workout programs with videos, sleep tracking, a meal plan and a photo log to compare progress.',
        roles: [
            ['Research', 'Compared competitors and described three user personas.'],
            ['Prototypes', 'Built wireframes for every screen before moving on to visuals.'],
            ['Design system', 'Documented the logo, colors, typeface, icons, buttons, input fields and navigation.']
        ],
        design: 'One typeface, soft blue',
        visual: 'The base is a blue palette with a dark accent, complemented by warm sand and coral. The interface relies on a single typeface in three weights.',
        palette: ['#8BCAE4', '#477487', '#E0AC7E', '#E76060'],
        fonts: ['Montserrat', 'Montserrat', 'Montserrat'],
        fontRoles: ['Bold', 'Medium', 'Light'],
        designShot: [fp(5), 'Style guide'],
        modules: [
            ['Start', 'Onboarding briefly explains what the app can do. Sign-up spans a few screens: log in, create an account and fill in a profile questionnaire.', [[fp(10), 'Onboarding'], [fp(11), 'Sign-up'], [fp(7), 'Components']]],
            ['Track progress', 'The home screen shows activity, water, calories, weekly progress, sleep and recent workouts. The tab bar leads to stats, photo log and profile.', [[fp(12), 'Home screen'], [fp(13), 'Tabs'], [fp(16), 'Photo log']]],
            ['Train and rest', 'Workouts come with videos and explanations, and you can mark your favorite equipment. Separately, there\'s a sleep schedule with an alarm and a meal plan.', [[fp(15), 'Workouts'], [fp(14), 'Sleep'], [fp('Frame 21'), 'Nutrition']]]
        ],
        result: 'A set of screens, a design system and a mockup quickly convey the app\'s functionality and visual style.',
        facts: [['Client', 'FirstPower']]
    },
    36: {
        title: 'Rehabilitation center IS',
        file: 'rehab.sql',
        category: 'Information systems · SQL Server',
        year: '2025',
        roleLine: 'Systems analysis · SQL development',
        stack: ['MS SQL Server', 'MS Access', 'IDEF0', 'IDEF3', 'DFD'],
        cover: sql('Физическая реализация концептуальной модели'),
        previews: [[sql('Контекстная диаграмма бизнес-процесса «Оказание услуг реабилитации».'), 'IDEF0'], [sql('Декомпозиция процесса «Выписка пациента» (IDEF3)'), 'IDEF3'], [sql('Результат сохранения мед протокола SQL'), 'SQL']],
        description: 'Information system for the “Reabiliti” rehabilitation center: the patient journey from the first visit to discharge.',
        concept: 'How do you guide a patient through the center without paperwork chaos?',
        audience: 'The front desk, doctors and management need shared data: medical records, rehabilitation plans, procedure tracking, service costs, documents and reports. Manual record-keeping leads to duplicates and errors.',
        scope: 'We analyzed the subject area, built process models in IDEF0, IDEF3 and DFD, designed the database and implemented the server logic in MS SQL Server.',
        roles: [
            ['Analysis', 'Analyzed the center\'s organizational structure and service delivery processes.'],
            ['Modeling', 'Built functional models and designed the database at three levels.'],
            ['Development', 'Implemented a client-server architecture on MS Access and MS SQL Server.']
        ],
        demoSection: 'Design',
        journey: 'From process to database',
        modules: [
            ['Describe the processes', 'The context diagram sets the system boundaries. Then the process is broken down into subprocesses, data flows and the logic of individual steps.', [[sql('Организационная структура центра'), 'Org structure'], [sql('Контекстная диаграмма бизнес-процесса «Оказание услуг реабилитации».'), 'A-0'], [sql('Подпроцессы основного бизнес-процесса «Оказание услуг реабилитации»'), 'A0'], [sql('Диаграмма потоков данных (DFD) «Клинико-экономический анализ»'), 'DFD']]],
            ['Detail the steps', 'IDEF3 shows the sequence of actions and branches: preparing documents, discharge, the rehabilitation plan and conducting activities.', [[sql('Декомпозиция процесса «Оформление медицинских документов» (IDEF3)'), 'Documents'], [sql('Декомпозиция процесса «Выписка пациента» (IDEF3)'), 'Discharge'], [sql('Логический анализ подпроцесса «Составление плана реабилитации»'), 'Plan'], [sql('Логический анализ подпроцесса «Проведение реабилитационных мероприятий»'), 'Activities']]],
            ['Design the database', 'The conceptual model links patients, activities and staff. The logical model details the attributes, the physical one the tables and keys. A stored procedure saves the medical protocol.', [[sql('онцептуальная модель верхнего уровня'), 'Conceptual'], [sql('Полная атрибутивная модель (Логический уровень)'), 'Logical'], [sql('Физическая реализация концептуальной модели'), 'Physical'], [sql('Результат сохранения мед протокола SQL'), 'Protocol']]]
        ],
        tech: [
            ['Server', 'MS SQL Server stores the data, enforces integrity and runs the business logic.'],
            ['Client', 'MS Access: forms for the front desk, doctors, reference data, service records and reporting.'],
            ['Procedures and triggers', 'New patient registration with duplicate checks, saving protocols, dynamic pricing and date validation.'],
            ['Reports', 'Views for analyzing in-demand services and calculating revenue for a period.']
        ],
        techTitle: 'Client-server on MS SQL',
        result: 'The system reduces manual errors, speeds up patient service and gives management reliable analytics for decision-making.',
        facts: null
    },
    22: {
        title: 'Kotopoliten',
        file: 'kotopoliten.html',
        category: 'Cat shelter · Landing page',
        year: '2025',
        roleLine: 'UI/UX design',
        accent: '#FA9D7F',
        cover: g('54e10abc5e'),
        description: 'A landing page concept for a shelter: page structure, visual system and key screens to present the idea.',
        concept: 'How do you help a cat find a home?',
        audience: 'Visitors come to adopt a pet, help the shelter or just look at the cats. They need to feel trust quickly and find where to click.',
        scope: 'We designed the structure and block logic, the visual system and key screens. The concept was packaged as previews and a PDF to present to the client.',
        roles: [
            ['Structure', 'Structured the blocks: introduction, numbers, pets, application.'],
            ['Visual system', 'Chose the typography, grid and accents.'],
            ['Presentation', 'Put together the key screens and a PDF presentation.']
        ],
        design: 'Warm peach and paw prints',
        visual: 'A peach background with wavy edges, dark green headings and buttons, paw prints as decoration. The large shelter name sits behind the cat photo.',
        palette: ['#FFC9B9', '#2C6E49', '#FA9D7F', '#FFFFE3'],
        journey: 'Visitor journey',
        modules: [
            ['Get to know the shelter', 'The hero screen has the name, a cat and two statements: “A shelter where it\'s warm and safe” and “Love on all four paws”. Below are the shelter\'s numbers with icons.', [[g('54e10abc5e'), 'Hero screen'], ['img/kotopolitenproject/preview/2.png', 'Shelter in numbers']]],
            ['Pick a cat and get in touch', 'Cat cards with photos and buttons, plus a link to all the pets. At the end, an application form next to a cat portrait.', [[g('1a0fb8d55e'), 'Cats'], [g('f590517256'), 'Form']]]
        ],
        materials: [{ title: 'Home page', file: 'img/kotopolitenproject/main.pdf' }],
        result: 'A cohesive landing page concept with a clear hierarchy, an emphasis on the shelter\'s values and clear calls to action.',
        facts: [['Client', 'Kotopoliten']]
    },
    23: {
        title: 'Museum of Chaos',
        file: 'chaos.museum',
        category: 'Culture · Landing page',
        year: '2025',
        roleLine: 'UI/UX design',
        cover: g('1ca2d1bacd'),
        description: 'A landing page concept for the “Museum of Chaos”: curated references, expressive presentation and layout variations for key sections.',
        concept: 'How do you show chaos without losing order?',
        audience: 'Visitors come to upload their idea, learn about the museum or browse projects. The atmosphere should be loud, and the path simple.',
        scope: 'We set the visual direction based on a reference, designed the structure and key user flows, created section variations and prepared two PDF versions.',
        roles: [
            ['Direction', 'Gathered references and locked in the visual direction.'],
            ['Structure', 'Designed the landing page and key user flows.'],
            ['Mockups', 'Designed section variations and the final PDFs.']
        ],
        design: 'Swiss grid, loud type',
        visual: 'A black-and-white palette and a large grotesque typeface. Numbers in black labels, high-contrast photos, arrows linking the facts. The direction was set by a Musée Art Graphique Genève poster.',
        palette: ['#FFFFFF', '#000000', '#8A8A8A', '#EAEAEA'],
        designLabel: 'Visual direction',
        designShot: ['img/musemproject/referense/referense.png', 'Reference', 'phones'],
        journey: 'Visitor journey',
        modules: [
            ['Learn about the museum', 'The hero screen explains the mechanics: create an idea, upload it to the whitelist, attach a portfolio and wait for expert approval. Below are the facts in numbers.', [[g('1ca2d1bacd'), 'Hero screen'], [g('8cee308192'), 'Facts']]],
            ['View projects', 'Each project is a card styled like a museum label: number, dates, author, software used and auction price.', [['img/musemproject/preview/3.png', 'Projects']]]
        ],
        materials: [
            { title: 'Home page', file: 'img/musemproject/main.pdf' },
            { title: 'Home page with form', file: 'img/musemproject/main(form).pdf' }
        ],
        result: 'A concept with an expressive atmosphere and a clear structure: key screen previews, a direction reference and two PDF versions for different presentations.',
        facts: [['Client', 'Museum of Chaos']]
    },
    26: {
        title: 'Retro Walna',
        file: 'retro.wave',
        category: 'Graphic design · Exhibition identity',
        year: '2025',
        roleLine: 'Graphic design',
        accent: '#A460E6',
        cover: g('87b1326b02'),
        previews: [[g('a5100682c2'), 'References'], [g('34206f78c5'), 'Postcard'], [g('96ad51fbbd'), 'Ticket']],
        description: 'Brand identity for the “Retro-Futurism ‘Wave’” exhibition: a poster, postcard and ticket in one style.',
        concept: 'What did the future look like from the past?',
        audience: 'The exhibition is dedicated to retro-futurism: art objects, collages and installations inspired by vintage science fiction. The collateral has to convey this mood before visitors even enter the hall.',
        scope: 'We gathered references, developed several visual directions and applied the style to a poster, a postcard and a ticket.',
        roles: [
            ['References', 'Defined the direction: futurism, movie posters, neon accents.'],
            ['Composition', 'Worked with form, grids and contrast.'],
            ['Collateral', 'Adapted the style for a poster, a postcard and a ticket.']
        ],
        design: 'A grid, a globe and a purple wave',
        visual: 'A graphite background, cream graphics and purple labels. Wireframe grids, a globe and a checkerboard pattern nod to last century\'s science fiction, and the chunky sans-serif font to vintage posters.',
        palette: ['#2A2524', '#3D383B', '#A460E6', '#E9E7E7'],
        demoSection: 'Collateral',
        journey: 'From idea to collateral',
        modules: [
            ['Set the direction', 'An exhibition description and five references, from futurist painting to film stills. That\'s where the chrome, neon and wireframe graphics come from.', [['img/retro_walna/1.png', 'Cover'], [g('a5100682c2'), 'References']]],
            ['Assemble the collateral', 'The poster with dates and a QR code, the “I\'m on the wave!” postcard and the ticket with a number and barcode all share one grid and palette.', [[g('87b1326b02'), 'Poster'], [g('34206f78c5'), 'Postcard'], [g('96ad51fbbd'), 'Ticket']]]
        ],
        result: 'A set of variations in one style: the exhibition poster, postcard and ticket, assembled into portfolio previews.',
        facts: [['Client', 'Retro Walna']]
    },
    17: {
        title: 'Solo Leveling App',
        file: 'levelup.app',
        category: 'Gamification · Mobile app',
        year: '2025',
        roleLine: 'UX/UI design',
        accent: '#5886CB',
        phones: [['img/app/mocup/solomain (Bezel).png', 'Welcome'], ['img/app/mocup/solo6 (Bezel).png', 'Home']],
        description: 'The “Solo Leveling Up” app: real-life skills level up like in an RPG, inspired by the Solo Leveling style.',
        concept: 'How do you make yourself work out every day?',
        audience: 'Routine gets boring fast. When tasks look like quests and progress looks like character levels, motivation lasts longer.',
        scope: 'We created an RPG-inspired visual style, a system of statuses and levels, task and achievement screens, and interactive progress elements.',
        roles: [
            ['Style', 'Created a dark RPG style with bright accents.'],
            ['Level system', 'Designed statuses, levels, quests and rewards.'],
            ['Adaptation', 'Adapted the interface to different mobile screens.']
        ],
        design: 'A dark game, bright portals',
        visual: 'A dark blue background, a stylized title and monsters as the heroes of the screens. Red and light blue highlight portals, quests and rewards.',
        palette: ['#18243C', '#000000', '#5886CB', '#783341'],
        mobile: 'The interface is adapted to different mobile screens.',
        mobileShots: [['img/app/solomain.png', 'Welcome'], ['img/app/solo6.png', 'Home'], ['img/app/solo3.png', 'Shop']],
        modules: [
            ['Enter the game', 'A splash screen, a greeting and the challenge “Are you ready? There\'s no turning back!”. Onboarding explains the rules before the first quest.', [['img/app/mocup/Sololevel (Bezel).png', 'Splash screen'], ['img/app/mocup/solomain (Bezel).png', 'Welcome'], ['img/app/mocup/solo5 (Bezel).png', 'Are you ready?']], 'phones'],
            ['Complete the quest', 'The home screen shows your level and the daily quest. The daily quest is a list of exercises with progress and “Accept” and “Decline” buttons.', [['img/app/mocup/solo6 (Bezel).png', 'Home'], ['img/app/mocup/solo7 (Bezel).png', 'Daily quest'], ['img/app/mocup/solo2 (Bezel).png', 'Rules']], 'phones'],
            ['Claim a reward', 'Completing quests earns currency, which can be exchanged for prizes in the shop. Sometimes gates open that double your XP.', [['img/app/mocup/solo3 (Bezel).png', 'Reward shop'], ['img/app/mocup/solo4 (Bezel).png', 'Gates']], 'phones']
        ],
        result: 'A dark, aggressive interface with bright accents creates a gaming atmosphere. Gamification helps stay motivated with routine tasks.',
        facts: null
    },
    12: {
        title: 'LayerZero: interview',
        file: 'interview.mp4',
        category: 'Motion design · Interview show',
        year: '2025',
        roleLine: 'Motion design',
        video: '1151519805',
        description: 'Animated design for the LayerZero interview show: visual style, titles, transitions and interactive elements.',
        concept: 'How do you present a conversation so people watch it to the end?',
        audience: 'An interview is carried by words, so the graphics shouldn\'t steal attention. Their job is to introduce the speakers, flag the topics and tie the scenes together.',
        scope: 'We developed the show\'s visual concept, a system of animated titles and lower thirds, scene transitions and the final edit.',
        roles: [
            ['Concept', 'Developed the show\'s visual style.'],
            ['Titles', 'Built a system of animated titles and lower thirds.'],
            ['Assembly', 'Animated the transitions, rendered and assembled the video.']
        ],
        design: 'LayerZero minimalism',
        designLabel: 'Visual style',
        visual: 'Clean lines and smooth motion in LayerZero\'s brand style.',
        result: 'A minimalist, tech-forward animation style that matches the brand gives the interview show a professional look.',
        facts: [['Client', 'LayerZero']]
    },
    28: {
        title: 'LayerZero V2 — Timeline',
        file: 'timeline.mp4',
        category: 'Motion design · Timeline',
        year: '2025',
        roleLine: 'Motion design · Editing',
        video: '1153267206',
        description: 'A dynamic timeline video: the V2 release, ecosystem updates and community milestones, with a focus on typography, graphics and editing rhythm.',
        concept: 'How do you tell the story of a year in a couple of minutes?',
        audience: 'The community follows the project but doesn\'t remember every date. The video has to quickly recap the key events and leave a sense of momentum.',
        scope: 'We built the storytelling around dates, designed the typography and graphic transitions, edited the video to the rhythm of the music and prepared it for publishing.',
        roles: [
            ['Storytelling', 'Laid out the timeline by dates and events.'],
            ['Typography', 'Designed the titles and graphic transitions.'],
            ['Editing', 'Cut the video to the beat of the music and prepared it for publishing.']
        ],
        design: 'Dates, headlines, inserts',
        designLabel: 'Visual style',
        visual: 'The structure repeats: date, key headline, visual insert. LayerZero\'s black-and-white aesthetic makes the text instantly readable.',
        palette: ['#000000', '#FFFFFF'],
        result: 'A timeline video with a sequential structure: the pacing feels like a single clip, and the text reads at a glance.',
        facts: [['Client', 'LayerZero']]
    },
    29: {
        title: 'lzRead — Intro',
        file: 'lzread.mp4',
        category: 'Motion design · Intro video',
        year: '2025',
        roleLine: 'Motion design',
        video: '1153267214',
        description: 'Intro video for lzRead: the idea of “read data from anywhere” explained through typography, high-contrast graphics and content blocks.',
        concept: 'How do you explain a technology in a minute?',
        audience: 'Viewers need to understand what lzRead does, how to use it and where to apply it. The video moves from the core idea to examples.',
        scope: 'We designed the titles and visual system, animated the Prove, Price, Govern, Sync, How to use and Applications sections, timed the pacing to the music and assembled the final cut.',
        roles: [
            ['Visual system', 'Designed the titles and graphics for the video.'],
            ['Infographics', 'Animated the key sections and infographics.'],
            ['Rhythm', 'Timed the pacing and transitions to the music and exported the video.']
        ],
        design: 'Thesis, explanation, example',
        designLabel: 'Visual style',
        visual: 'Presentation logic: thesis, explanation, use cases and a final tagline. The visual language follows LayerZero\'s brand aesthetic.',
        result: 'A clearly structured intro explains the product concept and ends with a striking outro tagline.',
        facts: [['Client', 'LayerZero']]
    },
    30: {
        title: 'LayerZero — Typography',
        file: 'type.mp4',
        category: 'Motion design · Typography',
        year: '2025',
        roleLine: 'Motion design',
        video: '1153267200',
        description: 'A typographic scene: large headlines, graphic accents and precisely timed text reveals.',
        concept: 'Can text be the lead character?',
        audience: 'A short clip that relies only on type and rhythm. Every word has to appear on time and read effortlessly.',
        scope: 'We built the typography and composition, animated how the text appears and unfolds, and made the final render.',
        roles: [
            ['Composition', 'Set up the typography and frame grid.'],
            ['Animation', 'Animated how the text appears and unfolds.'],
            ['Render', 'Produced the final video.']
        ],
        design: 'Big, bold, on time',
        designLabel: 'Visual style',
        visual: 'A large headline, minimalist graphics and contrast. The dynamics come from timing, not effects.',
        result: 'A concise typographic clip with precise timing and expressive delivery.',
        facts: [['Client', 'LayerZero']]
    },
    34: {
        title: 'Ethical Dilemma',
        file: 'dilemma.game',
        category: 'Hackathon · Strategy game',
        year: '2025',
        roleLine: 'UI/UX design · Frontend',
        accent: '#F4A46C',
        cover: g('b4f0978760'),
        description: 'A game where you are the company director. You need to keep finances, reputation, public opinion and staff in balance.',
        concept: 'How long will your company last?',
        audience: 'Each turn is a situation with two options. The choice affects four indicators, and if even one hits zero, the game is over.',
        scope: 'Decisions are made by swiping a character card left or right. The goal is to last as long as possible.',
        roles: [
            ['Mechanics', 'Designed choices through character cards.'],
            ['Script', 'Put together the questions and answer options.'],
            ['Interface', 'Showed the risks and consequences of each decision.']
        ],
        design: 'Pixel office',
        designLabel: 'Visual style',
        visual: 'Pixel characters in suits, a warm beige background and four indicator icons at the top. A hint with the answer option appears on the side you swipe toward.',
        palette: ['#F1CDAD', '#70482A', '#511A0F', '#4BAF4F'],
        demoSection: 'Gameplay',
        journey: 'Player journey',
        modules: [
            ['Start', 'From the menu you can start the game, reset progress or open the instructions. The instructions explain the idea and the goal.', [[g('b4f0978760'), 'Menu'], [g('523862a333'), 'Instructions']]],
            ['Make a decision', 'A character brings a situation. Swipe left for one answer, right for the other. The indicators at the top change instantly.', [['img/eticdelem/2.png', 'Swipe left'], ['img/eticdelem/3.png', 'Swipe right']]],
            ['Keep indicators above zero', 'If any indicator drops to zero, it is marked with a cross and the game ends.', [['img/eticdelem/4.png', 'Game over']]]
        ],
        result: 'Each question is a game situation, and swiping makes the choice quick and intuitive. Players have to plan their decisions to survive as long as possible.',
        facts: null
    },
};
})();
