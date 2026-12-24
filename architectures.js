// Architecture diagrams in the Tugrik format, one per case.
// nodes: [name, subtitle, wire label, description]; top / core / bottom are node indexes.
// flow (optional): the second tab, a step-by-step exchange between actors.
const architectures = {
    10: {
        intro: 'A multi-page web app in HTML, CSS and JavaScript. Each section has its own page, and the shared logic and grid are included on all of them.',
        nodes: [
            ['Check', 'index.html', 'mp3 upload', 'Home page: an mp3 upload area, a counter of remaining checks, the current check status, the latest result and a searchable history.'],
            ['Earnings', 'Revenue.html', 'Royalties', 'Earnings calculator: track and author, Master and Publishing Royalty toggles, sliders for your share and a table of plays by platform.'],
            ['Autopilot', 'Autopilot.html', 'Frequency', 'Automatic recheck settings: weekly, every two weeks or monthly, email notifications and choosing which tracks to check.'],
            ['JavaScript', 'Shared page logic', '', 'Shared scripts for all pages: burger menu, file upload, history search, expandable rows, toggles and sliders. Shares and states are recalculated instantly, without reloading the page.'],
            ['HTML and CSS', 'Grid · responsive', 'Front-end build', 'Shared layout: a side menu of sections, a profile panel on the right and cards. On mobile the menu moves into a burger and the cards stack into a single column.'],
            ['Plans', 'Subscription.html', 'Year / month', 'Three plans with check limits. A toggle switches billing between yearly and monthly.'],
            ['Profile', 'Profile.html', 'Limits', 'Login details, personal details, current subscription and remaining checks, e.g. 3 of 10.']
        ],
        flow: {
            label: 'Beat check',
            heading: 'How an mp3 becomes a result',
            actors: ['Producer', 'Page', 'JavaScript', 'History'],
            steps: [
                [0, 1, 'Choose mp3', 'Drag a file or click the area'],
                [1, 2, 'File and title', 'Pass to the handler'],
                [2, 1, 'Check status', 'Circular progress in the card'],
                [2, 3, 'New entry', 'Track, BPM, genre and date'],
                [3, 1, 'Result', 'Match and platforms'],
                [1, 0, 'Result card', 'Latest check and limit counter'],
                [0, 3, 'History search', 'Filter by track title']
            ],
            note: 'Each check reduces the monthly limit. When checks run out, the profile suggests switching to a plan with a higher limit.'
        }
    },
    9: {
        intro: 'A single-page React site. Each section is a separate component, and texts, products and photos are moved into data.',
        nodes: [
            ['Intro', 'Video · logo', 'Start', 'A logo video on first visit. When it ends, the hero opens with the glass tooth and the tagline.'],
            ['Navigation', 'Capsule · burger', 'Anchors', 'A slim capsule at the top links to sections via anchors. On mobile it turns into a full-screen burger menu.'],
            ['Product range', 'Tabs · slider', 'Products', 'Six category tabs. Within a tab, products are browsed with arrows, each with a photo and description.'],
            ['React', 'Section components', '', 'The page is built from components: hero, “About us”, benefits, new arrivals, product range, steps, partnership, photo gallery and footer. The selected tab, slide and open windows are stored in component state.'],
            ['Content', 'Texts · products · photos', 'Data', 'Texts, product cards and photos are kept separate from the markup. They can be updated without touching the components.'],
            ['Order window', 'Wildberries · Instagram', 'Purchase', 'The “Order” button opens a window over the page with links to the platforms where the products are sold.'],
            ['Styles', 'CSS · animations', 'Look', 'Gradient headings, gold accents and blocks that appear on scroll. On mobile the grid reflows into a single column.']
        ],
        flow: {
            label: 'Order',
            heading: 'How a visitor gets to a purchase',
            actors: ['Visitor', 'Product range', 'Order window', 'Platform'],
            steps: [
                [0, 1, 'Category tab', 'For example, “Gels”'],
                [1, 0, 'Product pages', 'Photo, description and slider arrows'],
                [0, 2, '“Order” button', 'Window over the page'],
                [2, 0, 'List of platforms', 'Wildberries and Instagram'],
                [0, 3, 'Redirect', 'Purchase on the chosen platform']
            ],
            note: 'The site has no cart of its own: purchases happen on the platforms where the brand is already sold. For wholesale purchases there\'s a separate B2B block with contacts.'
        }
    },
    36: {
        intro: 'A client-server system: forms and reports in MS Access, data and business logic in MS SQL Server.',
        nodes: [
            ['Reception', 'Access forms', 'ODBC', 'Patient registration, medical records, booking procedures and paperwork.'],
            ['Doctors', 'Access forms', 'Protocols', 'Rehabilitation plan, tracking of completed activities and medical protocols.'],
            ['Management', 'Access reports', 'Analytics', 'Reports on in-demand services and revenue for a selected period.'],
            ['MS SQL Server', 'Data and business logic', '', 'Stores patients, staff, services, activities and documents. Maintains integrity and runs business logic so the client can\'t write invalid data.'],
            ['Procedures', 'Stored procedures', 'EXEC', 'New patient registration with duplicate checking, saving medical protocols and dynamic calculation of service costs.'],
            ['Triggers', 'Checks', 'Integrity', 'Validate dates and relations on write so that invalid values never appear in protocols and activities.'],
            ['Views', 'Views', 'SELECT', 'Ready-made queries for reports: popular services and revenue for a period.']
        ],
        flow: {
            label: 'New patient',
            heading: 'How a patient enters the system',
            actors: ['Reception', 'MS Access', 'SQL Server', 'Doctor'],
            steps: [
                [0, 1, 'Registration form', 'Full name, date of birth, insurance policy'],
                [1, 2, 'Registration EXEC', 'Parameterized procedure'],
                [2, 1, 'Duplicate check', 'New patient or existing record found'],
                [1, 0, 'Medical record', 'Open the patient record'],
                [3, 1, 'Examination protocol', 'Doctor\'s form'],
                [1, 2, 'Saving the protocol', 'Procedure and date trigger'],
                [2, 1, 'Confirmation', 'Protocol in the medical record'],
                [1, 3, 'Rehabilitation plan', 'Available in the record']
            ],
            note: 'If the patient is already registered, the procedure doesn\'t create a duplicate and returns the existing record. Date errors are stopped by a trigger, not the form.'
        }
    },

    // Products without a stated stack: diagrams of how the product works.
    34: {
        label: 'Game logic', title: 'How the game works',
        intro: 'Each turn is a card with a situation. A swipe changes four indicators, and the game goes on until one of them drops to zero.',
        hint: 'Select an element to see its role',
        nodes: [
            ['Menu', 'Start · reset · instructions', 'Start', 'Start the game, reset progress or open the instructions explaining the premise and goal.'],
            ['Card', 'Character and situation', 'Swipe', 'A character brings a situation with two possible answers.'],
            ['Hint', 'Answer option', 'Selection', 'When you swipe, a hint with the chosen option appears on the side you\'re swiping toward.'],
            ['Game flow', 'Decision and consequences', '', 'Applies the chosen option to the indicators and serves the next card.'],
            ['Finances', 'Indicator', '±', 'The company\'s money. Decisions involving costs or profit affect it first.'],
            ['Reputation', 'Indicator', '±', 'How partners and the market view the company.'],
            ['Opinion and staff', 'Indicators', '±', 'Public opinion and employees. If any indicator hits zero, it is marked with a cross and the game ends.']
        ],
        flow: {
            label: 'One turn',
            heading: 'How a decision changes the company',
            actors: ['Player', 'Card', 'Game flow', 'Indicators'],
            steps: [
                [1, 0, 'Situation', 'Character and two options'],
                [0, 1, 'Swipe', 'Left or right'],
                [1, 2, 'Chosen option', 'Consequences of the decision'],
                [2, 3, 'Changes', 'Finances, reputation, public opinion, staff'],
                [3, 2, 'Zero check', 'All indicators above zero?'],
                [2, 1, 'Next card', 'New turn']
            ],
            note: 'If even one indicator drops to zero, the game ends. The goal is to hold out as long as possible.'
        }
    },

    // Design-only cases: structure of the product rather than code.
    20: {
        label: 'Product structure', title: 'Zenitra structure',
        intro: 'The landing page guides visitors from a general overview of the ecosystem to the token and the community.',
        hint: 'Select a block to see its role',
        nodes: [
            ['Hero screen', 'Product · CTA', 'Introduction', 'Names the product and leads further down the page.'],
            ['Key features', 'Features', 'Ecosystem', 'Isometric graphics show the ecosystem, and the block reveals its capabilities.'],
            ['Roadmap', '4 stages', 'Plan', 'Four stages with tasks. On a separate page they form a staircase: from building the team to the MVP.'],
            ['Landing page', 'Responsive layout', '', 'Ties the sections into one story: what it is, where the project is heading and why the token matters.'],
            ['Token', 'Token\'s role', 'Economy', 'Explains the token\'s place in the ecosystem.'],
            ['Token utility', 'User flows', 'Use cases', 'In-game economy, rewards, governance and staking.'],
            ['Community', 'Subscription', 'Contact', 'Community links and a newsletter signup at the end of the page.']
        ]
    },
    22: {
        label: 'Product structure', title: 'Landing page structure',
        intro: 'The blocks are arranged from introduction and trust to choosing a pet and applying.',
        hint: 'Select a block to see its role',
        nodes: [
            ['Hero screen', 'Name · cat', 'Introduction', 'The shelter\'s name behind a photo of a cat and two statements about warmth and safety.'],
            ['Figures', 'Icons', 'Trust', 'The shelter\'s figures, shown with icons, prove that cats are cared for here.'],
            ['Cats', 'Cards', 'Selection', 'Cards with photos and buttons, plus a link to all pets.'],
            ['Landing page', 'Visitor journey', '', 'Leads to one of three goals: adopt a pet, help the shelter or just look at the cats.'],
            ['All pets', 'Catalog', 'Learn more', 'The full list of cats looking for a home.'],
            ['Request', 'Form', 'Contact', 'An application form next to a cat\'s portrait.'],
            ['Presentation', 'PDF', 'Presentation', 'Key screens compiled into a PDF for client presentation.']
        ]
    },
    23: {
        label: 'Product structure', title: 'Landing page structure',
        intro: 'The landing page explains how the museum works and guides the author from idea to expert approval.',
        hint: 'Select a block to see its role',
        nodes: [
            ['Hero screen', 'Mechanics', 'Idea', 'Explains how it all works: create an idea, upload it to the whitelist, attach a portfolio and wait for approval.'],
            ['Facts', 'Figures in blocks', 'Trust', 'The museum\'s key figures, connected by arrows.'],
            ['Projects', 'Museum labels', 'Storefront', 'Number, dates, author, creation software and auction price.'],
            ['Landing page', 'Black-and-white system', '', 'Keeps a bold presentation and a simple path: learn about the museum, browse projects, submit an idea.'],
            ['Whitelist', 'Idea upload', 'Request', 'This is where the author uploads their idea.'],
            ['Portfolio', 'Author\'s works', 'Confirmation', 'Attached works help experts assess the author.'],
            ['Experts', 'Approval', 'Solution', 'Experts review the application and approve the project.']
        ]
    },
    15: {
        label: 'App structure', title: 'OKAK Market structure',
        intro: 'The home screen gathers all entry points to the catalog, and a purchase takes no more than two steps.',
        hint: 'Select a screen to see its role',
        nodes: [
            ['Search', 'Filter chips', 'Query', 'Search and filter chips above the banner for those who came for a specific product.'],
            ['Categories', 'Icons', 'Catalog', 'Icon categories: fruit, herbs, fish, meat, drinks.'],
            ['Recommendations', 'Price · “Buy”', 'Ideas', 'Cards with the price and a “Buy” button right on the home screen.'],
            ['Home', 'Storefront', '', 'Gathers all entry points to the catalog and lets you buy without extra clicks.'],
            ['Product page', 'Size · quantity', 'Selection', 'Photos, size and quantity, a description and “Frequently bought together”.'],
            ['Cart', 'Purchase', 'Payment', 'The “Buy now” button is pinned to the bottom along with the total.'],
            ['Account', 'Profile', 'Orders', 'The shopper\'s personal details and orders.']
        ]
    },
    17: {
        label: 'App structure', title: 'Solo Leveling App structure',
        intro: 'Onboarding introduces the game, the home screen issues the daily quest, and rewards close the loop.',
        hint: 'Select a screen to see its role',
        nodes: [
            ['Splash screen', 'Welcome', 'Challenge', 'Splash screen and the challenge “Are you ready? There\'s no turning back!”'],
            ['Onboarding', 'Rules', 'Start', 'Explains the rules before the first quest.'],
            ['Status', 'Level · stats', 'Progress', 'Character level and stat growth.'],
            ['Home screen', 'Level · daily quest', '', 'Shows the level and the daily quest, the entry point to each day.'],
            ['Daily quest', 'Exercises', 'Accept', 'A list of exercises with progress and “Accept” and “Decline” buttons.'],
            ['Shop', 'Prizes', 'Currency', 'Currency earned from quests is exchanged for prizes.'],
            ['Gates', 'Double XP', 'Bonus', 'Sometimes gates open that double your XP.']
        ]
    },
    27: {
        label: 'App structure', title: 'FirstPower structure',
        intro: 'The home screen brings together activity, sleep and nutrition, and the tab bar leads to the other sections.',
        hint: 'Select a screen to see its role',
        nodes: [
            ['Onboarding', 'Features', 'Introduction', 'Briefly explains what the app can do.'],
            ['Sign-up', 'Sign-in · account', 'Access', 'Log in and account creation across a few screens.'],
            ['Questionnaire', 'Profile', 'Goals', 'A profile questionnaire for matching programs.'],
            ['Home', 'Activity · water · sleep', '', 'Activity, water, calories, weekly progress, sleep and recent workouts.'],
            ['Workouts', 'Video', 'Programs', 'Workouts with videos and explanations; you can mark your favorite equipment.'],
            ['Sleep', 'Alarm', 'Schedule', 'Sleep schedule with an alarm.'],
            ['Nutrition', 'Plan', 'Diet', 'Meal plan.'],
            ['Photo log', 'Comparison', 'Progress', 'Photos to compare progress.']
        ],
        top: [0, 1, 2], core: 3, bottom: [4, 5, 6, 7]
    }
};

for (const id in architectures) if (projects[id]) projects[id].arch = architectures[id];
