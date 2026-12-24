// The diagrams describe each deployment separately. Lane numbers index the actors.
const architectureNodes = [
    ['Storefront', 'HTML · CSS · JavaScript', 'Catalog', 'Nuxt serves prebuilt pages from _proto. The browser requests /api/catalog and updates prices and the list of available products. Search and filtering run on the client.'],
    ['User account', 'Orders · Chat · Favorites', 'Session', 'After login, the server sets a cookie. For every protected request, it checks the session and the data owner. The account gives access to orders, balance, conversations and saved products.'],
    ['Operator panel', 'Vue 3 · PrimeVue', 'Roles', 'On the /admin pages, staff work with products, orders and support requests. The panel has its own separate sessions. The /api/admin handlers check access to the relevant section.'],
    ['Nuxt 4 / Nitro', 'TypeScript · HTTP API', '', 'Handlers receive requests, validate fields and permissions, and call server functions. For an order, the buyer\'s data is checked first, then the operation runs in PostgreSQL. The client receives the result or an error indicating the fields.'],
    ['PostgreSQL', 'Transactions and relations', 'SQL', 'The pg driver connects Nitro to the database. A product is linked to plans, and an order to a user and a plan. Balance changes are recorded in ledger_entries. Conversations use chat_threads and chat_messages.'],
    ['Bank of Russia', 'Auto-rate via settings', 'XML', 'With auto-rate enabled, a scheduled handler fetches the USD rate from the Bank of Russia XML feed. The server applies the configured markup and saves the value in settings. If the source fails, the previous rate stays in the database.'],
    ['Email', 'Unisender Go or log', 'Notifications', 'The server generates emails with login codes and notifications. Unisender Go is set up for sending. In development mode, emails are written to the log. This channel is separate from in-account notifications.']
];

const interactions = {
    tugrik: {
        label: 'Purchase from balance',
        actors: ['Storefront', 'Nitro API', 'PostgreSQL', 'Fulfillment'],
        steps: [
            [0,1,'GET /api/catalog/:slug','Open the service\'s plans'],
            [1,2,'Product, plans and rate','Reading current terms'],
            [2,1,'Calculation data','Price, currency and fee'],
            [1,0,'Price in rubles','Show purchase options'],
            [0,1,'POST /api/orders','Plan, fields and request key'],
            [1,2,'place_order','Check the balance and charge it'],
            [2,1,'Paid order','Transaction complete'],
            [1,3,'fulfillOrder','Card, key or manual fulfillment'],
            [1,2,'Re-reading the order','Check the status after processing'],
            [2,1,'Order record','State and fulfillment time'],
            [1,0,'Order state','Return the current status']
        ],
        note: 'If the balance is insufficient, the transaction is aborted before fulfillment. Top-up via the test provider is a separate flow. A payment status alone doesn\'t mean the order has been fulfilled.'
    },
    polka: {
        label: 'Saving to favorites',
        actors: ['Storefront', 'Nitro API', 'PostgreSQL', 'Account'],
        steps: [
            [0,1,'POST /api/auth/login','Login after bookmarking'],
            [1,2,'Account lookup','Check the user\'s state'],
            [1,2,'Session creation','Store the token hash and expiry'],
            [1,0,'Session cookie','Return to the saved choice'],
            [0,1,'POST /api/favorites','Pass the slug identifier'],
            [1,2,'INSERT into favorites','Link user and product'],
            [1,0,'Confirmation','Keep the bookmark active'],
            [3,1,'GET /api/favorites','Load saved items'],
            [1,2,'favorites + products','Get product data'],
            [1,3,'Favorites list','Show items in the user account']
        ],
        note: 'Shown is the first password login. With an active session, the login step is skipped. A repeated save is ignored at the database level, and if the API fails, the interface reverts the bookmark to its previous state.'
    },
    vexel: {
        label: 'Order conversation',
        actors: ['Account', 'Nitro API', 'PostgreSQL', 'Operator'],
        steps: [
            [0,1,'POST /api/chats/send','Text or file and order number'],
            [1,2,'Order check','Match the order to its owner'],
            [1,2,'Message in thread','Save the text and update counters'],
            [1,0,'Confirmation','Return the thread and message'],
            [3,1,'GET /api/admin/chats/:id','Open the conversation in the panel'],
            [1,3,'Conversation history','After checking staff permissions'],
            [3,1,'Operator reply','POST /api/admin/chats/:id/send'],
            [1,2,'Saving the reply','Message and notification'],
            [0,1,'GET /api/chats/thread','Pass order and after'],
            [1,2,'Fetching new entries','Only messages after the given ID'],
            [1,0,'Conversation updates','Show the reply in the user account']
        ],
        note: 'The user account periodically polls for new messages. A separate thread is linked to the order. If the order doesn\'t belong to the user, the server won\'t open the conversation.'
    }
};

// arch: { nodes: [[name, subtitle, wire, description]], top, core, bottom (node indexes),
//         intro, flow: { label, heading, actors, steps: [[from, to, label, detail]], note } }
function mountArchitecture(host, title, arch) {
    const nodes = arch.nodes, route = arch.flow;
    const top = arch.top || [0,1,2], core = arch.core ?? 3, bottom = arch.bottom || [4,5,6];
    const node = i => {
        const [name, subtitle, link] = nodes[i];
        return `<div class="arch-unit">
            <button type="button" class="arch-node" aria-controls="node-info" aria-pressed="${i===core}" data-node="${i}">
                <b>${name}</b><span>${subtitle}</span>
            </button>
            ${link ? `<span class="arch-wire">${link}</span>` : ''}
        </div>`;
    };
    const sequence = !route ? '' : route.steps.map(([a,b,label,detail],i) => {
        const start = Math.min(a,b), distance = Math.abs(a-b);
        return `<li class="arch-message ${a>b?'reverse':''}" style="--start:${start};--distance:${distance}">
            <span class="arch-number">${String(i+1).padStart(2,'0')}</span>
            <div class="arch-path">
                <span class="arch-direction">${route.actors[a]} → ${route.actors[b]}</span>
                <b>${label}</b><span class="arch-line" aria-hidden="true"></span>
                <span>${detail}</span>
            </div>
        </li>`;
    }).join('');
    host.innerHTML = `
        <h2 class="h2">${arch.title || 'Architecture ' + title}</h2>
        ${arch.intro ? `<p>${arch.intro}</p>` : ''}
        ${route ? `<div class="shot-controls" role="group" aria-label="Diagram view">
            <button type="button" class="filter-btn" aria-pressed="true" aria-controls="components">Components</button>
            <button type="button" class="filter-btn" aria-pressed="false" aria-controls="sequence">${route.label}</button>
        </div>` : ''}
        <div class="arch-panel" id="components">
            <p class="arch-hint">${arch.hint || 'Select a component to see its role'}</p>
            ${top.length ? `<div class="arch-row" style="--cols:${top.length}">${top.map(node).join('')}</div>` : ''}
            <div class="arch-core">${node(core)}</div>
            ${bottom.length ? `<div class="arch-row arch-bottom" style="--cols:${bottom.length}">${bottom.map(node).join('')}</div>` : ''}
            <div id="node-info" aria-live="polite" aria-atomic="true"></div>
        </div>
        ${route ? `<div class="arch-panel" id="sequence" hidden>
            <h3>${route.heading}</h3>
            <div class="arch-actors" aria-hidden="true" style="--cols:${route.actors.length}">${route.actors.map(name=>`<b>${name}</b>`).join('')}</div>
            <ol class="arch-steps" style="--cols:${route.actors.length}">${sequence}</ol>
            <p class="arch-note">${route.note}</p>
        </div>` : ''}`;
    const info = host.querySelector('#node-info');
    const compact = matchMedia('(max-width: 680px)');
    function placeInfo() {
        if (compact.matches) host.querySelector('.arch-node[aria-pressed=true]').after(info);
        else host.querySelector('#components').append(info);
    }
    compact.addEventListener('change', placeInfo);
    function selectNode(index) {
        const [name,,, description] = nodes[index];
        info.innerHTML = `<h3>${name}</h3><p>${description}</p>`;
        host.querySelectorAll('[data-node]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===index)));
        placeInfo();
    }
    selectNode(core);
    host.querySelectorAll('[data-node]').forEach((btn,i)=>btn.addEventListener('click',()=>{
        selectNode(i);
        if (compact.matches) btn.scrollIntoView({block:'nearest'});
    }));
    const modes = route ? host.querySelector('.shot-controls').querySelectorAll('button') : [];
    modes.forEach(button=>button.addEventListener('click',()=>{
        modes.forEach(btn=>{
            btn.setAttribute('aria-pressed',String(btn===button));
            document.getElementById(btn.getAttribute('aria-controls')).hidden = btn!==button;
        });
    }));
    function openDiagram() {
        if (!['#architecture', '#requests'].includes(location.hash)) return;
        if (modes.length) modes[location.hash === '#requests' ? 1 : 0].click();
        host.scrollIntoView({behavior: 'instant'});
    }
    window.addEventListener('hashchange', openDiagram);
    document.fonts.ready.then(openDiagram);
}

// Each module pairs a user action with real captured UI states.
const caseStudies = {
    tugrik: {
        title: 'Tugrik',
        previews: [['catalog','Catalog'],['first','Plans'],['card','Card']],
        roles: [
            ['Design', 'Separated buying a ready-made plan from issuing a card for a set amount.'],
            ['UI/UX and Frontend', 'Built plan cards and linked them to the calculation without page reloads.'],
            ['Backend and integrations', 'Implemented exchange rate and fee calculation, balance checks and purchase recording.']
        ],
        category: 'Fintech · Subscriptions',
        description: 'A service for paying for foreign subscriptions in rubles. From catalog search to plan selection and fee calculation.',
        concept: 'How much will I pay for the subscription?',
        audience: 'For a designer renewing Figma, a price in dollars answers only part of the question. They need to see the fee and the total in rubles, and understand where the card details will be sent.',
        scope: 'We designed two paths. If the service is known, search leads to its plans. If it isn\'t in the catalog, you can choose a virtual card with the denomination you need.',
        design: 'One accent per step',
        visual: 'On the home page, a lime stripe highlights service names. In the catalog, the same color marks the active filter, and in the calculation it draws the eye to the total. Graphite panels separate selection from confirmation.',
        fonts: ['Unbounded', 'Manrope', 'IBM Plex Mono'],
        palette: ['#0C1611', '#12B76A', '#C8F542', '#F3F5EE'],
        mobile: 'On narrow screens, we moved categories into a horizontal strip. Plan features are stacked in a single column, with the option to choose placed right below the price.',
        modules: [
            ['Find Figma', 'We combined search, filters and tiles in one section. The first few letters of a name are enough to narrow the full list down to matching items.', [['tiles','All services'],['results','Search “fig”'],['catalog','Sections']]],
            ['Compare plans', 'We linked plan selection to the feature description and the calculation. Switching from Professional to Enterprise changes the plan contents, the fee and the amount on the button.', [['first','Professional'],['last','Enterprise'],['plan','Figma card']]],
            ['Choose a card', 'For one-off purchases, we provided a path through a dollar card. The page brings together the issuing terms, denomination choice and recipient address. Signing in gives access to the wallet and orders.', [['card','Card'],['login','Login'],['help','Help']]]
        ],
        client: 'We connected the catalog to the API via the mc:catalog event. When active products and prices arrive, the storefront updates its counters and list without reloading. Search debounces input by 120 ms, and tiles are rendered in batches.',
        service: 'On the server we accounted for the plan\'s currency and the product fee. Dollar prices use the exchange rate from the settings. Updates from the Bank of Russia XML feed are supported. The order keeps the exchange rate at the time of purchase.',
        database: 'In PostgreSQL we linked products to plans and orders. The place_order function locks the user\'s row during the calculation and checks the balance. If there isn\'t enough money, nothing is charged. A repeated request with the same key returns the original order.',
        testing: 'API tests cover purchases and resubmission. On the client, we limited the size of the catalog\'s initial render.',
        result: 'Users can find a subscription, compare plans and see the full amount. Staff manage products and plans in the admin panel, and the server records the order and the movement of funds.',
        diagram: 'How a price becomes an order'
    },
    polka: {
        title: 'Polka',
        previews: [['tiles','Index'],['last','Subscription'],['card','Card']],
        wideModule: 0,
        roles: [
            ['Catalog structure', 'Designed the path from a curated selection or section to a subscription page.'],
            ['Design and front-end coding', 'Brought the newspaper grid to mobile screens and built templates for different services.'],
            ['API and database', 'Connected the storefront to plans and added saving favorites to the account.']
        ],
        category: 'Subscription catalog · Web service',
        demo: 'https://polka-web.vercel.app/',
        description: 'A magazine-style catalog of foreign subscriptions. Sections and editorial collections help users choose a service, compare plans and proceed to checkout.',
        concept: 'What to choose without a specific query?',
        audience: 'A reader may only know the task — say, finding a movie for the evening. On the front page we showed a curated selection with prices, and in the catalog we put together a section index for those who want to see every option.',
        scope: 'Each service has its own page with subscription options. A choice can be saved to favorites, and after logging in you can return to saved items and orders.',
        design: 'Navigation by newspaper rules',
        visual: 'We built the front page from the publication\'s masthead, a section index and an “In this issue” column. A serif typeface separates headlines from body text. Thin rules connect names to prices, and vermilion marks the active section.',
        fonts: ['Playfair Display', 'Golos Text', 'JetBrains Mono'],
        palette: ['#1A1712', '#D8431C', '#F2EDE3', '#FBF8F1'],
        mobile: 'On a phone, the columns turn into a sequence of blocks. Sections scroll separately, and each service name keeps its price, terms and select button.',
        modules: [
            ['Open a section', 'Instead of a long menu, we made a table of contents with item counts. You can browse the catalog by section or find a specific subscription by its first few letters.', [['catalog','Table of contents'],['tiles','Index'],['results','Search “net”']]],
            ['Find a subscription', 'Netflix has two options. We kept the price and fee rows in the same position so that switching between Standard and Premium lets you quickly compare the total.', [['plan','Netflix'],['first','Standard'],['last','Premium']]],
            ['Back to your selection', 'For visitors without an account, we combined sign-in and sign-up on a single spread. If you add a service to favorites before signing in, the site remembers your choice and completes the action after you log in.', [['login','Login'],['card','Card terms'],['help','Help']]]
        ],
        client: 'We built a shared masthead, a section index and page templates for services. A query from the contents is passed to the catalog via the page URL. The client stores the selected category, the search string and the number of entries shown.',
        service: 'For the index, the API selects active products and finds the lowest available price across plans. Staff manage the catalog through a Vue admin panel. The public storefront updates prices and hides unavailable items.',
        database: 'Favorites are stored as a link between a user and a product. Adding again doesn\'t create a second entry. On removal, the server verifies the owner, and on the next visit the list requests up-to-date product data.',
        testing: 'For a fast response, we toggle the bookmark immediately. If the request fails, we restore the previous state. Tests check duplicate additions and the list contents.',
        result: 'Polka has two entry points to the catalog: collections and search. Both lead to a product page with plans. A shared platform handles saved items, order history and catalog management.',
        diagram: 'What happens to a bookmark'
    },
    vexel: {
        title: 'Vexel',
        previews: [['catalog','Catalog'],['first','Denominations'],['help','Help']],
        wideModule: 1,
        roles: [
            ['User flows', 'Mapped the path from search to top-up and to a request about a specific order.'],
            ['Interface', 'Built terminal panels with regular fields, buttons and toggles.'],
            ['Server-side logic', 'Separated buyer and operator access to conversations and linked messages to orders.']
        ],
        category: 'Digital services · Web service',
        description: 'A terminal-style storefront for subscriptions and game top-ups. The user picks a service and an amount, tracks the order and reaches out for help.',
        concept: 'How do you use a terminal without commands?',
        audience: 'A gamer topping up Steam needs clear denominations and a final total. This audience knows the visual language of the console, but typing commands just to make a purchase would be inconvenient.',
        scope: 'We turned the terminal prompt into a regular search, directories into links and commands into buttons. The support team sees order-related requests in a separate panel.',
        design: 'Windows, tables and a command line',
        visual: 'We divided the workspace into windows with address bars. Amber highlights commands and the selected denomination. Monospaced digits keep the price columns aligned, and pink marks important actions and messages.',
        fonts: ['Press Start 2P', 'Fira Code'],
        palette: ['#0E0D0A', '#FFB000', '#5CE1E6', '#FF5E7E'],
        mobile: 'On a phone, the panels stack vertically. The search bar remains an input field, and the denomination toggles and calculation take up the full available width.',
        modules: [
            ['Go to the catalog', 'We placed the list of sections on the left and the search bar on the right. For the query “ste”, the Steam card remains. Clearing the filter brings back the full list.', [['catalog','Sections'],['results','Search: “ste”'],['tiles','All services']]],
            ['Choose a denomination', 'We gave each denomination its own key with the price in rubles. Selecting one changes the highlight, the explanatory text and the calculation in the adjacent window.', [['first','20 USD'],['last','100 USD'],['plan','Steam page']]],
            ['Get help', 'On the help screen, we put common situations front and center. For purchase questions there\'s a dedicated conversation in the user account. The operator can see the context of the specific order.', [['help','Help'],['login','Login'],['card','Card']]]
        ],
        client: 'We built reusable selection and calculation panels. The selected option is kept in the page state, so switching only changes the dependent fields. IntersectionObserver tracks whether the calculation is visible and controls the compact payment bar.',
        service: 'We separated general support from order-specific conversations. The server verifies that the order belongs to the user before opening a thread. After the first message, a conversation is created that the operator sees in the admin panel.',
        database: 'In PostgreSQL, messages are linked to a thread, and the thread to a user and, where needed, an order. To get updates, the client sends the ID of the last message. The API returns only newer records and marks the thread as read.',
        testing: 'Automated tests cover chat and access-rights checks. On the client, we throttled message list updates and turned off the panel entrance animation for users who prefer reduced motion.',
        result: 'The catalog, denomination selection, price calculation and account login all run in a single terminal-style interface. The server tracks order statuses, and an operator can reply in a conversation linked to the purchase.',
        diagram: 'How a support message travels'
    }
};

// Only local editorial content goes into these templates.
// Every case follows one story: hero, cover, context, solution, process, visual concept,
// interface demo, technical implementation, materials, result. A part is shown only
// when the case has data for it, and the parts are numbered in the order they appear.
function renderCaseStudy(id, data, nextTitle, zoom) {
    const platform = Object.hasOwn(interactions, id);
    const main = document.querySelector('main');
    const back = main.querySelector('.back-link');
    const cta = main.querySelector('.product-cta');
    const next = main.querySelector('.next-project');
    const box = document.getElementById('lightbox');
    const story = document.createElement('article');
    story.className = 'story story-' + id;
    main.replaceChildren(story, cta, next, box);
    next.querySelector('.next-title').textContent = nextTitle;
    document.querySelector('meta[property="og:image:alt"]').setAttribute('content', data.title + (platform ? ' — service home page' : ' — project cover'));

    const custom = key => key.includes('/');
    const imagePath = key => custom(key) ? encodeURI(key) : 'img/cases/' + (['desktop','mobile'].includes(key) ? '' : 'screens/') + id + '-' + key + '.webp';
    const thumbPath = key => custom(key) ? imagePath(key) : imagePath(key + '-thumb');
    const coverKey = data.phones ? data.phones[0][0] : data.cover || 'desktop';
    const zoomImage = (key, label) => {
        const hero = key === coverKey;
        const mobile = key === 'mobile' || key.endsWith('-m');
        const size = custom(key) ? '' : mobile ? 'width="585" height="1266"' : hero ? 'width="1440" height="960"' : 'width="1485" height="1013"';
        return `<button type="button" class="case-screen" data-shot="${key}" aria-label="Zoom in — ${label}">
            <img src="${imagePath(key)}" alt="${label}" ${size} ${hero ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
        </button>`;
    };
    const group = (shots, name) => shots.length < 2 ? '' : `<div class="shot-controls" role="group" aria-label="${name}">
        ${shots.map(([,label],i)=>`<button type="button" class="filter-btn" aria-pressed="${!i}">${label}</button>`).join('')}
    </div>`;
    const modules = data.modules || [];
    const count = String(modules.length).padStart(2, '0');
    // Phone screens stand side by side on the page, never inside a window frame.
    const phones = (shots, name) => `<div class="study-phones" data-count="${shots.length}">${shots.map(([key,label])=>`<figure class="study-phone">
        ${zoomImage(key, name + ' — ' + label)}
        <figcaption>${label}</figcaption>
    </figure>`).join('')}</div>`;
    function moduleBlock([title, text, shots, kind], i) {
        return `<section class="study-module${data.wideModule === i ? ' wide-module' : ''}${kind === 'phones' ? ' phone-module' : ''}" data-sequence="${i}" data-reveal>
            <div class="module-copy">
                <span class="module-count">${String(i+1).padStart(2,'0')} / ${count}</span>
                <h3>${title}</h3>
                <p>${text}</p>
                ${kind === 'phones' ? '' : group(shots, title)}
            </div>
            ${kind === 'phones' ? phones(shots, title) : `<div class="study-stage">${zoomImage(shots[0][0], title + ' — ' + shots[0][1])}</div>`}
        </section>`;
    }
    const mobileShots = platform ? [['mobile','Home'],['catalog-m','Catalog'],['plan-m','Plan selection']] : (data.mobileShots || []);
    const designShot = !mobileShots.length && data.designShot;
    const technical = platform ? [
        ['Frontend', data.client],
        ['Backend and API', data.service],
        ['Data model', data.database],
        ['Testing and optimization', data.testing]
    ] : (data.tech || []);
    const stack = platform ? ['JavaScript', 'TypeScript', 'Nuxt 4', 'Vue 3', 'PrimeVue', 'PostgreSQL'] : (data.stack || []);
    const chips = list => list.length ? `<ul class="chips">${list.map(s=>`<li class="chip">${s}</li>`).join('')}</ul>` : '';
    const status = platform ? 'Orders are paid from the internal balance. In this version, a test provider is connected for top-ups.' : data.status;
    const cover = data.video
        ? `<div class="study-video"><iframe src="https://player.vimeo.com/video/${data.video}?dnt=1&title=0&byline=0&portrait=0" title="${data.title} — video" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>`
        : zoomImage(coverKey, data.title + (platform ? ' — home page' : ' — cover'));
    const fontRoles = data.fontRoles || ['Headings','Text','Captions'];
    const materials = data.materials || [];
    const material = ({title, file}) => {
        const pdf = /\.pdf$/i.test(file);
        return `<div class="pdf-item${pdf ? '' : ' image-document-item'}">
            <div class="pdf-item-header">
                <h3 class="pdf-item-title">${title}</h3>
                <a href="${encodeURI(file)}" target="_blank" rel="noopener noreferrer" class="link">${pdf ? 'Open PDF' : 'Open image'} ↗</a>
            </div>
            ${pdf
                ? `<div class="pdf-viewer-wrapper"><iframe src="${encodeURI(file)}#toolbar=0&navpanes=0&scrollbar=1" title="${title}" loading="lazy"></iframe></div>`
                : `<div class="image-document-viewer"><img src="${encodeURI(file)}" alt="${title}" loading="lazy" decoding="async"></div>`}
        </div>`;
    };

    // Numbered section labels follow the parts actually present on the page.
    let part = 0;
    const label = name => `<span class="case-label"><i>${String(++part).padStart(2,'0')}</i>${name}</span>`;
    const roleLine = data.roleLine || 'UI/UX design · Frontend · Backend';
    const meta = [
        data.year ? ['Year', data.year] : null,
        ['Work', roleLine],
        stack.length ? ['Stack', stack.join(', ')] : null
    ].filter(Boolean);
    const sections = [];
    sections.push(`<section class="case-section wrap case-split">
            <div>${label('Context and challenge')}<h2 class="h2">${data.concept}</h2></div>
            <div class="case-text"><p>${data.audience}</p></div>
        </section>`);
    sections.push(`<section class="case-section wrap case-split">
            <div>${label('Solution')}</div>
            <div class="case-text"><p class="case-solution">${data.scope}</p></div>
        </section>`);
    if (data.roles) sections.push(`<section class="case-section wrap">
            ${label('Process and roles')}
            <ol class="case-roles">${data.roles.map(([name, text],i)=>`<li data-reveal style="--delay:${(i*0.08).toFixed(2)}s"><span class="index-num">${String(i+1).padStart(2,'0')}</span><h3>${name}</h3><p>${text}</p></li>`).join('')}</ol>
        </section>`);
    if (data.design) sections.push(`<section class="case-section case-visual">
            <div class="wrap study-design${mobileShots.length || designShot ? '' : ' text-only'}">
                <div class="design-text">
                    ${label(data.designLabel || 'Visual concept')}
                    <h2 class="h2">${data.design}</h2>
                    <p>${data.visual}</p>
                    ${data.palette ? `<ul class="swatches" aria-label="Interface palette">${data.palette.map(c=>`<li><span style="background:${c}"></span>${c}</li>`).join('')}</ul>` : ''}
                    ${data.fonts ? `<ul class="type-spec">${data.fonts.map((font,i)=>`<li><span>${fontRoles[i]}</span><b>${font}</b></li>`).join('')}</ul>` : ''}
                    ${data.mobile ? `<p>${data.mobile}</p>` : ''}
                </div>
                ${mobileShots.length ? `<div class="mobile-pair">
                    ${mobileShots.map(([key,lbl])=>zoomImage(key,data.title + ' on mobile — ' + lbl)).join('')}
                </div>` : designShot ? (designShot[2] === 'phones' ? phones([designShot], data.title) : `<div class="study-stage">${zoomImage(designShot[0], data.title + ' — ' + designShot[1])}</div>`) : ''}
            </div>
        </section>`);
    // On-site footage: real recordings that confirm the project was delivered.
    if (data.footage) sections.push(`<section class="case-section wrap study-footage">
            ${label('On-site footage')}
            <h2 class="h2">Projection on the building</h2>
            <div class="footage">${data.footage.map(([src, poster, caption, shape]) => `<figure class="footage-item footage-item--${shape}">
                <video src="${encodeURI(src)}" poster="${encodeURI(poster)}" playsinline muted preload="none" ${shape === 'tall' ? 'autoplay loop' : 'controls'} aria-label="${caption}"></video>
                <figcaption>${caption}</figcaption>
            </figure>`).join('')}</div>
        </section>`);
    if (modules.length) sections.push(`<section id="screens" class="case-section study-demo">
            <div class="wrap">
                <div class="case-split case-split--head">
                    <div>${label(data.demoSection || 'Interface in action')}<h2 class="h2">${data.journey || 'User journey'}</h2></div>
                    <p class="study-hint">${modules.some(m=>m[2].length > 1 && m[3] !== 'phones') ? 'Switch states with the buttons. ' : ''}Click a screen to see the details.</p>
                </div>
                ${modules.map(moduleBlock).join('')}
            </div>
        </section>`);
    if (platform || data.arch || technical.length) {
        const engineering = technical.length ? `<div class="engineering">${technical.map(([heading,text])=>`<div data-reveal><h3>${heading}</h3><p>${text}</p></div>`).join('')}</div>` : '';
        sections.push(`<section class="case-section wrap study-tech">
            ${label(platform ? 'Architecture and development' : data.arch ? (data.arch.label || 'Architecture and development') : (data.techLabel || 'Technical implementation'))}
            ${platform || data.arch ? '<div class="architecture" id="architecture"></div>' : `<h2 class="h2 study-tech-title">${data.techTitle || 'How it works'}</h2>`}
            ${engineering}
            ${platform ? `<details class="study-base">
                <summary>Shared architecture of Tugrik, Polka and Vexel</summary>
                <div>
                    <p>Public pages are built from HTML templates, CSS and shared JavaScript modules. Nuxt serves the prebuilt storefront files. Products have URLs like <code>/service/…</code>, while the admin panel has separate Vue pages with PrimeVue components.</p>
                    <p>Nitro handlers receive API requests. Users can sign in with a password or a code. The server stores a hash of the session token, checks access rights and returns form errors field by field.</p>
                    <p>PostgreSQL links users, plans, orders and balance transactions. Purchases go through the place_order function. An exchange rate and a fee are provided for calculating prices in rubles. In the admin panel, staff update the catalog and process orders.</p>
                </div>
            </details>` : ''}
        </section>`);
    }
    if (materials.length) sections.push(`<section class="case-section wrap study-materials">
            ${label('Materials')}
            <h2 class="h2">Project materials</h2>
            <div class="pdf-list">${materials.map(material).join('')}</div>
        </section>`);
    sections.push(`<section class="case-section wrap study-end">
            <div>${label('Result')}<h2 class="h2">${data.title}</h2>
                ${data.facts ? `<dl class="case-facts">${data.facts.map(([lbl,value])=>`<div><dt>${lbl}</dt><dd>${value}</dd></div>`).join('')}</dl>` : ''}
            </div>
            <div class="case-text"><p>${data.result}</p>${status ? `<p class="study-status">${status}</p>` : ''}${chips(stack)}</div>
        </section>`);

    story.innerHTML = `
        <header class="case-hero wrap">
            <div class="case-hero-grid">
                <div class="case-heading">
                    <span class="case-rail">${data.category}${data.year ? ' · ' + data.year : ''}</span>
                    <h1 class="h1 case-title">${data.title}</h1>
                </div>
                <div>
                    <p class="lead">${data.description}</p>
                    <div class="btn-row">
                        ${modules.length ? `<a class="btn" href="#screens">Interface ↓</a>` : ''}
                        ${data.demo ? `<a class="btn ${modules.length ? 'btn--outline' : ''}" href="${data.demo}" target="_blank" rel="noopener noreferrer">${data.demoLabel || 'Open website'} ↗</a>` : ''}
                        ${data.video ? `<a class="btn btn--outline" href="https://vimeo.com/${data.video}" target="_blank" rel="noopener noreferrer">Watch on Vimeo ↗</a>` : ''}
                    </div>
                </div>
            </div>
            <dl class="case-meta">${meta.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        </header>
        <section class="case-cover wrap">
            ${data.phones ? `<div class="cover-phones">${phones(data.phones, data.title)}</div>` : `<div class="cover-frame${data.video ? ' is-video' : ''}">${cover}</div>`}
            ${!data.phones && data.previews && data.previews.length ? `<div class="study-previews">
                ${data.previews.map(([key,lbl])=>`<button type="button" data-shot="${key}" aria-label="Open screen — ${lbl}">
                    <img src="${thumbPath(key)}" ${custom(key) ? '' : 'width="340" height="180"'} loading="lazy" decoding="async" alt="">
                    <span>${lbl}</span>
                </button>`).join('')}
            </div>` : ''}
        </section>
        ${sections.join('\n')}`;
    story.querySelector('.case-hero').prepend(back);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) story.querySelectorAll('.footage video[autoplay]').forEach(v => { v.removeAttribute('autoplay'); v.controls = true; });
    if (platform) mountArchitecture(story.querySelector('.architecture'), data.title, {
        nodes: architectureNodes,
        intro: 'Tugrik, Polka and Vexel share a common architecture. The diagram shows the connections within a single service.',
        flow: { ...interactions[id], heading: data.diagram }
    });
    else if (data.arch) mountArchitecture(story.querySelector('.architecture'), data.title, data.arch);

    const viewport = document.getElementById('lightboxContent');
    const scale = document.createElement('button');
    scale.type = 'button';
    scale.id = 'studyScale';
    scale.textContent = 'Enlarge +';
    scale.className = 'btn btn--light btn--sm';
    scale.addEventListener('click', () => {
        const expanded = viewport.classList.toggle('magnified');
        scale.setAttribute('aria-pressed', String(expanded));
        scale.textContent = expanded ? 'Fit −' : 'Enlarge +';
        viewport.scrollTo(0,0);
    });
    box.prepend(scale);

    const keys = [...new Set([
        ...(data.video ? [] : data.phones ? data.phones.map(([key])=>key) : [coverKey]),
        ...mobileShots.map(([key])=>key),
        ...(designShot ? [designShot[0]] : []),
        ...modules.flatMap(m=>m[2].map(([key])=>key)),
        ...(data.previews || []).map(([key])=>key)
    ])];
    story.querySelectorAll('[data-shot]').forEach(button => {
        button.addEventListener('click', () => zoom(keys.map(imagePath), keys.indexOf(button.getAttribute('data-shot'))));
    });
    story.querySelectorAll('[data-sequence]').forEach((section, i) => {
        const [title, , shots] = modules[i];
        const controls = section.querySelector('.shot-controls');
        if (!controls) return;
        const buttons = controls.querySelectorAll('button');
        const screen = section.querySelector('[data-shot]');
        const image = screen.querySelector('img');
        function change(index) {
            const [key, lbl] = shots[index];
            buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===index)));
            screen.setAttribute('data-shot',key);
            image.src = imagePath(key);
            if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
                image.animate([{opacity: .4, transform: 'scale(.99)'}, {opacity: 1, transform: 'none'}], {duration: 320, easing: 'cubic-bezier(.2,.7,.2,1)'});
            }
            image.alt = title + ' — ' + lbl;
            screen.setAttribute('aria-label','Enlarge — ' + image.alt);
        }
        buttons.forEach((button,j)=>{
            button.addEventListener('click',()=>change(j));
            button.addEventListener('keydown',e=>{
                if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
                e.preventDefault();
                const target = (j + (e.key==='ArrowLeft' ? -1 : 1) + shots.length) % shots.length;
                buttons[target].focus();
                change(target);
            });
        });
    });

    // Reveal the parts that were added after the page scripts ran.
    const reveal = story.querySelectorAll('[data-reveal], .case-section');
    if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const io = new IntersectionObserver(entries => entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
        }), { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
        reveal.forEach(el => { el.setAttribute('data-reveal', ''); io.observe(el); });
    }
}
