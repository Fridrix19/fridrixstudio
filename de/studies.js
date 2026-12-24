// The diagrams describe each deployment separately. Lane numbers index the actors.
const architectureNodes = [
    ['Auslage', 'HTML · CSS · JavaScript', 'Katalog', 'Nuxt liefert fertige Seiten aus _proto aus. Der Browser fragt /api/catalog ab und aktualisiert Preise und die Liste verfügbarer Produkte. Suche und Filterung laufen bereits im Client.'],
    ['Kundenkonto', 'Bestellungen · Chat · Favoriten', 'Session', 'Nach dem Login setzt der Server ein Cookie. Bei jeder geschützten Anfrage prüft er die Session und den Eigentümer der Daten. Im Kundenkonto stehen Bestellungen, Guthaben, Chat und gespeicherte Produkte zur Verfügung.'],
    ['Operator-Panel', 'Vue 3 · PrimeVue', 'Rollen', 'Auf den /admin-Seiten arbeiten Mitarbeitende mit Produkten, Bestellungen und Anfragen. Für das Panel gibt es eigene Sessions. Die /api/admin-Handler prüfen den Zugriff auf den jeweiligen Bereich.'],
    ['Nuxt 4 / Nitro', 'TypeScript · HTTP API', '', 'Die Handler nehmen Anfragen entgegen, prüfen Felder und Rechte und rufen Serverfunktionen auf. Bei einer Bestellung werden zuerst die Käuferdaten geprüft, dann läuft die Operation in PostgreSQL. Der Client erhält das Ergebnis oder einen Fehler mit Angabe der Felder.'],
    ['PostgreSQL', 'Transaktionen und Beziehungen', 'SQL', 'Der Treiber pg verbindet Nitro mit der Datenbank. Ein Produkt ist mit Tarifen verknüpft, eine Bestellung mit Nutzer und Tarif. Guthabenänderungen werden in ledger_entries erfasst. Für den Chat dienen chat_threads und chat_messages.'],
    ['Bank von Russland', 'Autokurs per Einstellung', 'XML', 'Ist der Autokurs aktiviert, holt ein zeitgesteuerter Handler den USD-Kurs aus dem XML der Bank von Russland. Der Server wendet den festgelegten Aufschlag an und speichert den Wert in settings. Fällt die Quelle aus, bleibt der bisherige Kurs in der Datenbank.'],
    ['E-Mail', 'Unisender Go oder Log', 'Benachrichtigungen', 'Der Server erstellt E-Mails mit Login-Codes und Benachrichtigungen. Für den Versand ist Unisender Go vorgesehen. Im Entwicklungsmodus wird die E-Mail ins Log geschrieben. Das ist ein von den Benachrichtigungen im Kundenkonto getrennter Kanal.']
];

const interactions = {
    tugrik: {
        label: 'Kauf vom Guthaben',
        actors: ['Auslage', 'Nitro API', 'PostgreSQL', 'Auslieferung'],
        steps: [
            [0,1,'GET /api/catalog/:slug','Tarife des Service öffnen'],
            [1,2,'Produkt, Pläne und Kurs','Aktuelle Konditionen lesen'],
            [2,1,'Berechnungsdaten','Preis, Währung und Provision'],
            [1,0,'Preis in Rubel','Kaufoptionen anzeigen'],
            [0,1,'POST /api/orders','Tarif, Felder und Anfrageschlüssel'],
            [1,2,'place_order','Guthaben prüfen und abbuchen'],
            [2,1,'Bezahlte Bestellung','Transaktion abgeschlossen'],
            [1,3,'fulfillOrder','Karte, Schlüssel oder manuelle Auslieferung'],
            [1,2,'Bestellung erneut lesen','Status nach Verarbeitung prüfen'],
            [2,1,'Bestellung speichern','Status und Zeitpunkt der Auslieferung'],
            [1,0,'Bestellstatus','Aktuellen Status zurückgeben']
        ],
        note: 'Reicht das Guthaben nicht, bricht die Transaktion vor der Auslieferung ab. Aufladen über den Test-Provider ist ein eigenes Szenario. Ein Zahlungsstatus allein bedeutet noch nicht, dass die Bestellung ausgeführt ist.'
    },
    polka: {
        label: 'In Favoriten speichern',
        actors: ['Auslage', 'Nitro API', 'PostgreSQL', 'Kundenkonto'],
        steps: [
            [0,1,'POST /api/auth/login','Login nach Wahl des Lesezeichens'],
            [1,2,'Kontosuche','Nutzerstatus prüfen'],
            [1,2,'Session anlegen','Token-Hash und Gültigkeitsdauer speichern'],
            [1,0,'Session-Cookie','Zur zurückgestellten Auswahl zurückkehren'],
            [0,1,'POST /api/favorites','Kennung slug übergeben'],
            [1,2,'INSERT in favorites','Nutzer und Produkt verknüpfen'],
            [1,0,'Bestätigung','Lesezeichen aktiv lassen'],
            [3,1,'GET /api/favorites','Gespeicherte Positionen laden'],
            [1,2,'favorites + products','Produktdaten abrufen'],
            [1,3,'Favoritenliste','Positionen im Kundenkonto anzeigen']
        ],
        note: 'Gezeigt ist der erste Login per Passwort. Bei gültiger Session entfällt der Login-Schritt. Doppeltes Speichern wird auf Datenbankebene ignoriert, und bei einem API-Fehler setzt das Interface das Lesezeichen auf den vorherigen Zustand zurück.'
    },
    vexel: {
        label: 'Chat zur Bestellung',
        actors: ['Kundenkonto', 'Nitro API', 'PostgreSQL', 'Operator'],
        steps: [
            [0,1,'POST /api/chats/send','Text oder Datei und Bestellnummer'],
            [1,2,'Bestellprüfung','Bestellung und Eigentümer abgleichen'],
            [1,2,'Nachricht im Thread','Text speichern und Zähler aktualisieren'],
            [1,0,'Bestätigung','Thread und Nachricht zurückgeben'],
            [3,1,'GET /api/admin/chats/:id','Dialog im Panel öffnen'],
            [1,3,'Gesprächsverlauf','Nach Prüfung der Mitarbeiterrechte'],
            [3,1,'Antwort des Operators','POST /api/admin/chats/:id/send'],
            [1,2,'Antwort speichern','Nachricht und Benachrichtigung'],
            [0,1,'GET /api/chats/thread','order und after übergeben'],
            [1,2,'Neue Einträge abrufen','Nur Nachrichten nach der angegebenen ID'],
            [1,0,'Chat-Aktualisierung','Antwort im Kundenkonto anzeigen']
        ],
        note: 'Das Kundenkonto fragt regelmäßig neue Nachrichten ab. Ein eigener Thread ist mit der Bestellung verknüpft. Gehört die Bestellung nicht dem Nutzer, öffnet der Server den Chat nicht.'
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
        <h2 class="h2">${arch.title || 'Architektur ' + title}</h2>
        ${arch.intro ? `<p>${arch.intro}</p>` : ''}
        ${route ? `<div class="shot-controls" role="group" aria-label="Diagrammansicht">
            <button type="button" class="filter-btn" aria-pressed="true" aria-controls="components">Komponenten</button>
            <button type="button" class="filter-btn" aria-pressed="false" aria-controls="sequence">${route.label}</button>
        </div>` : ''}
        <div class="arch-panel" id="components">
            <p class="arch-hint">${arch.hint || 'Wählen Sie eine Komponente, um ihre Rolle zu sehen'}</p>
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
        previews: [['catalog','Katalog'],['first','Tarife'],['card','Karte']],
        roles: [
            ['Konzeption', 'Den Kauf eines fertigen Plans und die Ausgabe einer Karte über einen festgelegten Betrag getrennt.'],
            ['UI/UX und Frontend', 'Tarifkarten gebaut und ohne Neuladen der Seite mit der Berechnung verknüpft.'],
            ['Backend und Integrationen', 'Die Berechnung von Kurs und Gebühr, die Guthabenprüfung und die Erfassung des Kaufs umgesetzt.']
        ],
        category: 'Fintech · Abos',
        description: 'Ein Service, um ausländische Abos in Rubel zu bezahlen. Von der Katalogsuche bis zur Tarifwahl und Provisionsberechnung.',
        concept: 'Wie viel zahle ich für das Abo?',
        audience: 'Für eine Designerin, die Figma verlängert, beantwortet der Dollarpreis nur einen Teil der Frage. Wichtig sind die Provision, der Endbetrag in Rubel und wohin die Kartendaten geschickt werden.',
        scope: 'Wir haben zwei Wege konzipiert. Ist der Service bekannt, führt die Suche zu seinen Tarifen. Fehlt er im Katalog, kann man eine virtuelle Karte mit dem gewünschten Nennwert wählen.',
        design: 'Ein Akzent pro Schritt',
        visual: 'Auf der Startseite hebt ein limettengrüner Streifen die Servicenamen hervor. Im Katalog markiert dieselbe Farbe den aktiven Filter, in der Berechnung lenkt sie den Blick auf den Endbetrag. Graphitfarbene Panels trennen Auswahl und Bestätigung.',
        fonts: ['Unbounded', 'Manrope', 'IBM Plex Mono'],
        palette: ['#0C1611', '#12B76A', '#C8F542', '#F3F5EE'],
        mobile: 'Auf schmalen Bildschirmen haben wir die Kategorien in eine horizontale Leiste verlegt. Die Merkmale des Plans stehen in einer Spalte, der Weg zur Auswahl bleibt direkt unter dem Preis.',
        modules: [
            ['Figma finden', 'Wir haben Suche, Filter und Kacheln in einem Bereich zusammengeführt. Schon die ersten Buchstaben eines Namens genügen, damit in der Gesamtliste nur passende Positionen übrig bleiben.', [['tiles','Alle Services'],['results','Suche „fig“'],['catalog','Abschnitte']]],
            ['Pläne vergleichen', 'Wir haben die Tarifwahl mit der Beschreibung der Funktionen und der Berechnung verknüpft. Beim Wechsel von Professional zu Enterprise ändern sich Planumfang, Gebühr und der Betrag auf dem Button.', [['first','Professional'],['last','Enterprise'],['plan','Figma-Karte']]],
            ['Karte wählen', 'Für einen einmaligen Kauf haben wir den Weg über eine Dollarkarte vorgesehen. Auf der Seite finden sich die Ausgabebedingungen, die Wahl des Nennwerts und die Empfängeradresse. Die Anmeldung öffnet den Zugang zu Wallet und Bestellungen.', [['card','Karte'],['login','Login'],['help','Hilfe']]]
        ],
        client: 'Wir haben den Katalog über das Event mc:catalog mit der API verbunden. Sobald aktive Produkte und Preise eintreffen, aktualisiert die Produktseite Zähler und Liste ohne Neuladen. Die Suche verarbeitet Eingaben mit 120 ms Verzögerung, die Kacheln werden schrittweise geladen.',
        service: 'Auf dem Server haben wir die Tarifwährung und die Produktgebühr berücksichtigt. Für Dollarpreise wird der Kurs aus den Einstellungen verwendet. Eine Aktualisierung über das XML der Bank von Russland ist vorgesehen. In der Bestellung bleibt der Kurs zum Kaufzeitpunkt gespeichert.',
        database: 'In PostgreSQL haben wir Produkte mit Tarifen und Bestellungen verknüpft. Die Funktion place_order sperrt die Zeile des Nutzers für die Dauer der Berechnung und prüft das Guthaben. Reicht das Geld nicht, wird nichts abgebucht. Eine wiederholte Anfrage mit demselben Schlüssel gibt die ursprüngliche Bestellung zurück.',
        testing: 'Die API-Tests enthalten Prüfungen von Kauf und erneutem Senden. Auf dem Client haben wir den Umfang des ersten Renderings des Katalogs begrenzt.',
        result: 'Nutzer können ein Abo finden, Pläne vergleichen und den vollen Betrag sehen. Mitarbeitende verwalten Produkte und Tarife im Panel, der Server erfasst die Bestellung und die Geldbewegungen.',
        diagram: 'Wie aus einem Preis eine Bestellung wird'
    },
    polka: {
        title: 'Polka',
        previews: [['tiles','Verzeichnis'],['last','Abonnement'],['card','Karte']],
        wideModule: 0,
        roles: [
            ['Katalogstruktur', 'Den Weg von einer Auswahl oder Rubrik zur Abo-Seite konzipiert.'],
            ['Design und Umsetzung', 'Das Zeitungsraster auf den mobilen Bildschirm übertragen und Vorlagen für verschiedene Services erstellt.'],
            ['API und Datenbank', 'Die Produktseite mit den Tarifen verknüpft und das Speichern von Favoriten im Konto ergänzt.']
        ],
        category: 'Abo-Katalog · Webservice',
        demo: 'https://polka-web.vercel.app/',
        description: 'Ein Katalog ausländischer Abos im Magazinformat. Rubriken und redaktionelle Kollektionen helfen, einen Service zu wählen, Pläne zu vergleichen und zur Bestellung zu gelangen.',
        concept: 'Was wählen, wenn man nicht genau weiß, was man sucht?',
        audience: 'Ein Leser kennt vielleicht nur seine Aufgabe – etwa einen Film für den Abend zu finden. Auf der Titelseite haben wir eine Auswahl mit Preisen gezeigt, und im Katalog gibt es ein Rubrikenverzeichnis für alle, die sämtliche Optionen sehen möchten.',
        scope: 'Jeder Service hat eine eigene Seite mit Abo-Optionen. Die Auswahl lässt sich in den Favoriten merken, und nach dem Login kehrt man zu gespeicherten Positionen und Bestellungen zurück.',
        design: 'Navigation nach Zeitungsregeln',
        visual: 'Die Titelseite haben wir aus dem Zeitungskopf, der Rubrikenleiste und der Spalte „In dieser Ausgabe“ aufgebaut. Eine Antiqua trennt Überschriften und Fließtext. Feine Linien verbinden Namen mit Preisen, Zinnoberrot markiert die aktive Rubrik.',
        fonts: ['Playfair Display', 'Golos Text', 'JetBrains Mono'],
        palette: ['#1A1712', '#D8431C', '#F2EDE3', '#FBF8F1'],
        mobile: 'Auf dem Smartphone werden die Spalten zu einer Abfolge von Blöcken. Die Rubriken scrollen separat, und beim Servicenamen bleiben Preis, Konditionen und Auswahl-Button.',
        modules: [
            ['Rubrik öffnen', 'Statt eines langen Menüs haben wir ein Inhaltsverzeichnis mit der Anzahl der Positionen gestaltet. Den Katalog kann man nach Rubriken lesen oder ein bestimmtes Abo anhand der Anfangsbuchstaben suchen.', [['catalog','Inhaltsverzeichnis'],['tiles','Verzeichnis'],['results','Suche „net“']]],
            ['Abo auswählen', 'Netflix hat zwei Optionen. Wir haben die Anordnung der Zeilen mit Preis und Gebühr beibehalten, damit sich beim Wechsel zwischen Standard und Premium die Endsumme schnell vergleichen lässt.', [['plan','Netflix'],['first','Standard'],['last','Premium']]],
            ['Zurück zur Auswahl', 'Für Besucher ohne Konto haben wir Anmeldung und Registrierung auf einer Doppelseite zusammengefasst. Wer einen Service vor dem Login zu den Favoriten hinzufügt, dessen Auswahl merkt sich die Website und schließt die Aktion nach der Anmeldung ab.', [['login','Login'],['card','Kartenbedingungen'],['help','Hilfe']]]
        ],
        client: 'Wir haben einen gemeinsamen Header, eine Rubrikenleiste und Seitenvorlagen für die Services gebaut. Eine Anfrage aus dem Inhaltsverzeichnis wird über die Seitenadresse an den Katalog übergeben. Auf dem Client werden die gewählte Kategorie, die Suchanfrage und die Anzahl der angezeigten Einträge gespeichert.',
        service: 'Für das Verzeichnis wählt die API aktive Produkte aus und ermittelt den niedrigsten verfügbaren Preis über alle Pläne. Mitarbeitende ändern das Sortiment über ein Panel auf Vue. Die öffentliche Storefront aktualisiert die Preise und blendet nicht verfügbare Positionen aus.',
        database: 'Favoriten werden als Verknüpfung zwischen Nutzer und Produkt gespeichert. Doppeltes Hinzufügen erzeugt keinen zweiten Eintrag. Beim Löschen prüft der Server den Eigentümer, und die Liste lädt beim nächsten Besuch die aktuellen Produktdaten.',
        testing: 'Für eine schnelle Reaktion schalten wir das Lesezeichen sofort um. Schlägt die Anfrage fehl, stellen wir den vorherigen Zustand wieder her. Die Tests prüfen doppeltes Hinzufügen und den Inhalt der Liste.',
        result: 'Polka hat zwei Einstiege in den Katalog: Kollektionen und Suche. Beide führen zur Produktkarte mit den Tarifen. Für gespeicherte Positionen, Bestellhistorie und Sortimentsverwaltung ist die gemeinsame Plattform zuständig.',
        diagram: 'Was mit dem Lesezeichen passiert'
    },
    vexel: {
        title: 'Vexel',
        previews: [['catalog','Katalog'],['first','Nennwerte'],['help','Hilfe']],
        wideModule: 1,
        roles: [
            ['Szenarien', 'Den Übergang von der Suche zur Aufladung und zur Anfrage zu einer konkreten Bestellung durchdacht.'],
            ['Interface', 'Terminal-Panels mit gewöhnlichen Feldern, Buttons und Schaltern gebaut.'],
            ['Serverlogik', 'Den Zugriff von Käufer und Operator auf den Chat getrennt und Nachrichten mit Bestellungen verknüpft.']
        ],
        category: 'Digitale Services · Webservice',
        description: 'Ein Shop für Abos und Gaming-Guthaben im Terminal-Stil. Der Nutzer wählt Service und Betrag, verfolgt seine Bestellung und wendet sich bei Bedarf an den Support.',
        concept: 'Wie nutzt man ein Terminal ohne Befehle?',
        audience: 'Wer sein Steam-Konto aufladen will, braucht klare Nennwerte und den Endbetrag. Die visuelle Sprache der Konsole ist dieser Zielgruppe vertraut, aber Befehle eintippen zu müssen, nur um etwas zu kaufen, wäre umständlich.',
        scope: 'Wir haben die Terminalzeile in eine gewöhnliche Suche verwandelt, Verzeichnisse in Links und Befehle in Buttons. Das Support-Team sieht Anfragen zu Bestellungen in einem eigenen Panel.',
        design: 'Fenster, Tabellen und Eingabezeile',
        visual: 'Wir haben den Arbeitsbereich in Fenster mit Adresszeilen aufgeteilt. Bernstein hebt Befehle und den gewählten Nennwert hervor. Monospace-Ziffern halten die Preisspalten gerade, Pink markiert wichtige Aktionen und Meldungen.',
        fonts: ['Press Start 2P', 'Fira Code'],
        palette: ['#0E0D0A', '#FFB000', '#5CE1E6', '#FF5E7E'],
        mobile: 'Auf dem Smartphone stehen die Panels untereinander. Die Suchzeile bleibt ein Eingabefeld, Nennwertschalter und Berechnung nehmen die volle verfügbare Breite ein.',
        modules: [
            ['Zum Katalog', 'Links haben wir die Liste der Kategorien platziert, rechts die Suchleiste. Bei der Eingabe „ste“ bleibt die Steam-Karte übrig. Das Zurücksetzen des Filters stellt die Gesamtliste wieder her.', [['catalog','Abschnitte'],['results','Suche „ste“'],['tiles','Alle Services']]],
            ['Nennwert angeben', 'Wir haben jedem Nennwert eine eigene Taste mit dem Preis in Rubel gegeben. Die Auswahl ändert die Hervorhebung, den Erklärungstext und die Berechnung im benachbarten Fenster.', [['first','20 USD'],['last','100 USD'],['plan','Steam-Seite']]],
            ['Hilfe erhalten', 'Auf dem Hilfe-Screen haben wir typische Situationen in den Vordergrund gestellt. Für Fragen zu einem Kauf gibt es einen eigenen Chat im Kundenkonto. Der Operator sieht den Kontext der jeweiligen Bestellung.', [['help','Hilfe'],['login','Login'],['card','Karte']]]
        ],
        client: 'Wir haben wiederverwendbare Panels für Auswahl und Berechnung gebaut. Die gewählte Option wird im Seitenzustand gespeichert, sodass ein Wechsel nur die abhängigen Felder ändert. IntersectionObserver verfolgt die Sichtbarkeit der Berechnung und steuert ein kompaktes Zahlungspanel.',
        service: 'Wir haben den allgemeinen Support und den Chat zu einer Bestellung getrennt. Der Server prüft vor dem Öffnen eines Threads, ob die Bestellung dem Nutzer gehört. Nach der ersten Nachricht entsteht ein Dialog, den der Operator im Admin-Panel sieht.',
        database: 'In PostgreSQL sind Nachrichten einem Thread zugeordnet, der Thread einem Nutzer und bei Bedarf einer Bestellung. Für Updates übergibt der Client die ID der letzten Nachricht. Die API liefert nur neuere Einträge und markiert den Thread als gelesen.',
        testing: 'Die automatisierten Szenarien enthalten Prüfungen des Chats und der Zugriffsrechte. Auf dem Client haben wir die Aktualisierungen der Nachrichtenliste begrenzt und für Nutzer mit reduzierter Bewegung die Einblendanimation der Panels deaktiviert.',
        result: 'In einem einheitlichen Terminal-Interface laufen Katalog, Nennwertauswahl, Berechnung und Login ins Kundenkonto. Der Server führt die Bestellstatus, und der Operator kann im zum Kauf gehörenden Chat antworten.',
        diagram: 'Weg einer Support-Nachricht'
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
    document.querySelector('meta[property="og:image:alt"]').setAttribute('content', data.title + (platform ? ' — Startseite des Service' : ' — Projektcover'));

    const custom = key => key.includes('/');
    const imagePath = key => custom(key) ? encodeURI(key) : '../img/cases/' + (['desktop','mobile'].includes(key) ? '' : 'screens/') + id + '-' + key + '.webp';
    const thumbPath = key => custom(key) ? imagePath(key) : imagePath(key + '-thumb');
    const coverKey = data.phones ? data.phones[0][0] : data.cover || 'desktop';
    const zoomImage = (key, label) => {
        const hero = key === coverKey;
        const mobile = key === 'mobile' || key.endsWith('-m');
        const size = custom(key) ? '' : mobile ? 'width="585" height="1266"' : hero ? 'width="1440" height="960"' : 'width="1485" height="1013"';
        return `<button type="button" class="case-screen" data-shot="${key}" aria-label="Vergrößern — ${label}">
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
    const mobileShots = platform ? [['mobile','Startseite'],['catalog-m','Katalog'],['plan-m','Tarifauswahl']] : (data.mobileShots || []);
    const designShot = !mobileShots.length && data.designShot;
    const technical = platform ? [
        ['Frontend', data.client],
        ['Backend und API', data.service],
        ['Datenmodell', data.database],
        ['Tests und Optimierung', data.testing]
    ] : (data.tech || []);
    const stack = platform ? ['JavaScript', 'TypeScript', 'Nuxt 4', 'Vue 3', 'PrimeVue', 'PostgreSQL'] : (data.stack || []);
    const chips = list => list.length ? `<ul class="chips">${list.map(s=>`<li class="chip">${s}</li>`).join('')}</ul>` : '';
    const status = platform ? 'Die Bestellung wird mit dem internen Guthaben bezahlt. Zum Aufladen ist in dieser Version ein Test-Provider angebunden.' : data.status;
    const cover = data.video
        ? `<div class="study-video"><iframe src="https://player.vimeo.com/video/${data.video}?dnt=1&title=0&byline=0&portrait=0" title="${data.title} — Video" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>`
        : zoomImage(coverKey, data.title + (platform ? ' — Startseite' : ' — Cover'));
    const fontRoles = data.fontRoles || ['Überschriften','Text','Beschriftungen'];
    const materials = data.materials || [];
    const material = ({title, file}) => {
        const pdf = /\.pdf$/i.test(file);
        return `<div class="pdf-item${pdf ? '' : ' image-document-item'}">
            <div class="pdf-item-header">
                <h3 class="pdf-item-title">${title}</h3>
                <a href="${encodeURI(file)}" target="_blank" rel="noopener noreferrer" class="link">${pdf ? 'PDF öffnen' : 'Bild öffnen'} ↗</a>
            </div>
            ${pdf
                ? `<div class="pdf-viewer-wrapper"><iframe src="${encodeURI(file)}#toolbar=0&navpanes=0&scrollbar=1" title="${title}" loading="lazy"></iframe></div>`
                : `<div class="image-document-viewer"><img src="${encodeURI(file)}" alt="${title}" loading="lazy" decoding="async"></div>`}
        </div>`;
    };

    // Numbered section labels follow the parts actually present on the page.
    let part = 0;
    const label = name => `<span class="case-label"><i>${String(++part).padStart(2,'0')}</i>${name}</span>`;
    const roleLine = data.roleLine || 'UI/UX-Design · Frontend · Backend';
    const meta = [
        data.year ? ['Jahr', data.year] : null,
        ['Projekte', roleLine],
        stack.length ? ['Stack', stack.join(', ')] : null
    ].filter(Boolean);
    const sections = [];
    sections.push(`<section class="case-section wrap case-split">
            <div>${label('Kontext und Aufgabe')}<h2 class="h2">${data.concept}</h2></div>
            <div class="case-text"><p>${data.audience}</p></div>
        </section>`);
    sections.push(`<section class="case-section wrap case-split">
            <div>${label('Lösung')}</div>
            <div class="case-text"><p class="case-solution">${data.scope}</p></div>
        </section>`);
    if (data.roles) sections.push(`<section class="case-section wrap">
            ${label('Prozess und Rollen')}
            <ol class="case-roles">${data.roles.map(([name, text],i)=>`<li data-reveal style="--delay:${(i*0.08).toFixed(2)}s"><span class="index-num">${String(i+1).padStart(2,'0')}</span><h3>${name}</h3><p>${text}</p></li>`).join('')}</ol>
        </section>`);
    if (data.design) sections.push(`<section class="case-section case-visual">
            <div class="wrap study-design${mobileShots.length || designShot ? '' : ' text-only'}">
                <div class="design-text">
                    ${label(data.designLabel || 'Visuelles Konzept')}
                    <h2 class="h2">${data.design}</h2>
                    <p>${data.visual}</p>
                    ${data.palette ? `<ul class="swatches" aria-label="Farbpalette des Interface">${data.palette.map(c=>`<li><span style="background:${c}"></span>${c}</li>`).join('')}</ul>` : ''}
                    ${data.fonts ? `<ul class="type-spec">${data.fonts.map((font,i)=>`<li><span>${fontRoles[i]}</span><b>${font}</b></li>`).join('')}</ul>` : ''}
                    ${data.mobile ? `<p>${data.mobile}</p>` : ''}
                </div>
                ${mobileShots.length ? `<div class="mobile-pair">
                    ${mobileShots.map(([key,lbl])=>zoomImage(key,data.title + ' auf dem Smartphone — ' + lbl)).join('')}
                </div>` : designShot ? (designShot[2] === 'phones' ? phones([designShot], data.title) : `<div class="study-stage">${zoomImage(designShot[0], data.title + ' — ' + designShot[1])}</div>`) : ''}
            </div>
        </section>`);
    // On-site footage: real recordings that confirm the project was delivered.
    if (data.footage) sections.push(`<section class="case-section wrap study-footage">
            ${label('Aufnahmen vor Ort')}
            <h2 class="h2">Projektion am Gebäude</h2>
            <div class="footage">${data.footage.map(([src, poster, caption, shape]) => `<figure class="footage-item footage-item--${shape}">
                <video src="${encodeURI(src)}" poster="${encodeURI(poster)}" playsinline muted preload="none" ${shape === 'tall' ? 'autoplay loop' : 'controls'} aria-label="${caption}"></video>
                <figcaption>${caption}</figcaption>
            </figure>`).join('')}</div>
        </section>`);
    if (modules.length) sections.push(`<section id="screens" class="case-section study-demo">
            <div class="wrap">
                <div class="case-split case-split--head">
                    <div>${label(data.demoSection || 'Das Interface in Aktion')}<h2 class="h2">${data.journey || 'User Journey'}</h2></div>
                    <p class="study-hint">${modules.some(m=>m[2].length > 1 && m[3] !== 'phones') ? 'Schalten Sie die Zustände mit den Buttons um. ' : ''}Tippen Sie auf einen Screen, um Details zu sehen.</p>
                </div>
                ${modules.map(moduleBlock).join('')}
            </div>
        </section>`);
    if (platform || data.arch || technical.length) {
        const engineering = technical.length ? `<div class="engineering">${technical.map(([heading,text])=>`<div data-reveal><h3>${heading}</h3><p>${text}</p></div>`).join('')}</div>` : '';
        sections.push(`<section class="case-section wrap study-tech">
            ${label(platform ? 'Architektur und Entwicklung' : data.arch ? (data.arch.label || 'Architektur und Entwicklung') : (data.techLabel || 'Technische Umsetzung'))}
            ${platform || data.arch ? '<div class="architecture" id="architecture"></div>' : `<h2 class="h2 study-tech-title">${data.techTitle || 'So ist es aufgebaut'}</h2>`}
            ${engineering}
            ${platform ? `<details class="study-base">
                <summary>Gemeinsame Architektur von Tugrik, Polka und Vexel</summary>
                <div>
                    <p>Die öffentlichen Seiten bestehen aus HTML-Vorlagen, CSS und gemeinsamen JavaScript-Modulen. Nuxt liefert die fertigen Dateien der Produktseiten aus. Produkte haben Adressen der Form <code>/service/…</code>, das Admin-Panel besteht aus eigenen Vue-Seiten mit PrimeVue-Komponenten.</p>
                    <p>Nitro-Handler nehmen die API-Anfragen entgegen. Die Anmeldung erfolgt per Passwort oder Code. Der Server speichert einen Hash des Sitzungstokens, prüft die Zugriffsrechte und gibt Formularfehler feldweise zurück.</p>
                    <p>In PostgreSQL sind Nutzer, Tarife, Bestellungen und Guthabenbuchungen miteinander verknüpft. Ein Kauf läuft über die Funktion place_order. Für die Berechnung in Rubel sind Wechselkurs und Gebühr vorgesehen. Im Admin-Panel aktualisieren Mitarbeitende den Katalog und bearbeiten Bestellungen.</p>
                </div>
            </details>` : ''}
        </section>`);
    }
    if (materials.length) sections.push(`<section class="case-section wrap study-materials">
            ${label('Materialien')}
            <h2 class="h2">Projektmaterialien</h2>
            <div class="pdf-list">${materials.map(material).join('')}</div>
        </section>`);
    sections.push(`<section class="case-section wrap study-end">
            <div>${label('Ergebnis')}<h2 class="h2">${data.title}</h2>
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
                        ${data.demo ? `<a class="btn ${modules.length ? 'btn--outline' : ''}" href="${data.demo}" target="_blank" rel="noopener noreferrer">${data.demoLabel || 'Website öffnen'} ↗</a>` : ''}
                        ${data.video ? `<a class="btn btn--outline" href="https://vimeo.com/${data.video}" target="_blank" rel="noopener noreferrer">Auf Vimeo öffnen ↗</a>` : ''}
                    </div>
                </div>
            </div>
            <dl class="case-meta">${meta.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
        </header>
        <section class="case-cover wrap">
            ${data.phones ? `<div class="cover-phones">${phones(data.phones, data.title)}</div>` : `<div class="cover-frame${data.video ? ' is-video' : ''}">${cover}</div>`}
            ${!data.phones && data.previews && data.previews.length ? `<div class="study-previews">
                ${data.previews.map(([key,lbl])=>`<button type="button" data-shot="${key}" aria-label="Screen öffnen — ${lbl}">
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
        intro: 'Tugrik, Polka und Vexel nutzen eine gemeinsame Architektur. Das Diagramm zeigt die Zusammenhänge innerhalb eines Service.',
        flow: { ...interactions[id], heading: data.diagram }
    });
    else if (data.arch) mountArchitecture(story.querySelector('.architecture'), data.title, data.arch);

    const viewport = document.getElementById('lightboxContent');
    const scale = document.createElement('button');
    scale.type = 'button';
    scale.id = 'studyScale';
    scale.textContent = 'Vergrößern +';
    scale.className = 'btn btn--light btn--sm';
    scale.addEventListener('click', () => {
        const expanded = viewport.classList.toggle('magnified');
        scale.setAttribute('aria-pressed', String(expanded));
        scale.textContent = expanded ? 'Einpassen −' : 'Vergrößern +';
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
            screen.setAttribute('aria-label','Vergrößern — ' + image.alt);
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
