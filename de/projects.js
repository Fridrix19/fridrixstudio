// Portfolio cases told in the same story format as Tugrik, Polka and Vexel.
// Shots are [image path, button label]; modules are [title, text, shots].
// A part left out here is simply not rendered on the page.
const projects = (() => {
const sql = name => '../img/sql/' + name + '.png';
const fp = name => '../img/app/app_firstpower/preview_on_page_view/' + name + '.png';
const zen = n => '../img/zenitraproject/preview/' + n + '.png';
const event = name => '../img/presentation_project_meripriyatie/preview/' + name + '.png';
const g = hash => '../img/cases/gallery-' + hash + '.webp';

return {
    10: {
        title: 'BEATFOUND',
        file: 'beatfound.app',
        category: 'Musikservice · Web-App',
        year: '2025',
        roleLine: 'Prototypen · UI/UX-Design · Full-Stack',
        stack: ['HTML', 'CSS', 'JavaScript'],
        demo: 'https://fridrix19.github.io/laba3vercc/index.html',
        cover: g('7f3f466435'),
        previews: [['../img/cases/beatfound/revenue.webp', 'Einnahmen'], ['../img/cases/beatfound/autopilot.webp', 'Autopilot'], ['../img/cases/beatfound/tariffs.webp', 'Tarife']],
        description: 'Eine Distributor-Web-App für Musiker und Producer. Sie hilft, Tracks zu promoten und Beat-Übereinstimmungen in Tracks auf den Plattformen zu finden.',
        concept: 'Läuft mein Beat in einem fremden Track?',
        audience: 'Producer wollen wissen, wo ihre Musik verwendet wird. BEATFOUND findet ähnliche Beats, hilft, die Nutzung von Tracks zu verfolgen, und promotet Releases auf verschiedenen Plattformen.',
        scope: 'Das Hauptszenario ist die Prüfung: Der Nutzer lädt eine MP3 hoch und sieht den Status der laufenden Prüfung, das letzte Ergebnis und den Verlauf aller Prüfungen mit Suche.',
        roles: [
            ['Prototypen', 'Wireframes und Szenario-Prototypen erstellt, bevor es an die Gestaltung ging.'],
            ['Interface', 'Den Arbeitsbildschirm konzipiert: Datei-Upload, Prüfstatus und Ergebnishistorie.'],
            ['Entwicklung', 'Die Web-App zu einem funktionierenden Produkt ausgebaut und für alle Geräte angepasst.']
        ],
        design: 'Der dunkle Arbeitsplatz des Producers',
        visual: 'Das Interface basiert auf einem dunklen Grundton. Der MP3-Upload nimmt den Hauptblock ein, rechts stehen der Status der laufenden Prüfung und das letzte Ergebnis. Der Prüfverlauf liegt darunter und hat eine Suche.',
        palette: ['#060606', '#111111', '#7E75E7', '#FFFFFF'],
        mobile: 'Auf dem Smartphone verschwindet das Seitenmenü im Burger-Menü, die Upload- und Statuskarten stehen in einer Spalte, und Schieberegler und Schalter nehmen die volle Breite ein.',
        mobileShots: [['../img/cases/beatfound/mobile.webp', 'Prüfung'], ['../img/cases/beatfound/revenue-m.webp', 'Einnahmen'], ['../img/cases/beatfound/tariffs-m.webp', 'Tarife']],
        modules: [
            ['Beat prüfen', 'Der Startscreen dient dem MP3-Upload. Daneben sieht man, wie viele Prüfungen in diesem Monat noch übrig sind, was gerade geprüft wird und wie die letzte Prüfung ausging. Darunter der Verlauf mit Suche: Für den Track „Rapgod“ wurde eine Übereinstimmung gefunden, und man sieht sofort, auf welchen Plattformen.', [['../img/cases/beatfound/checks.webp', 'Prüfung und Verlauf']]],
            ['Einnahmen berechnen', 'Der Nutzer fügt Track und Urheber hinzu, aktiviert die passenden Royalties und legt seinen Anteil per Schieberegler fest. Die Tabelle zeigt Streams, Einnahmen und Datum pro Plattform.', [['../img/cases/beatfound/revenue.webp', 'Einnahmenzähler']]],
            ['Auf Autopilot stellen', 'Der Autopilot prüft ausgewählte Beats selbstständig erneut – wöchentlich, alle zwei Wochen oder monatlich – und schickt das Ergebnis per E-Mail. Die Zahl der Prüfungen hängt vom Tarif ab, Tarife lassen sich zwischen jährlicher und monatlicher Zahlung umschalten, und die verbleibenden Prüfungen sind im Profil sichtbar.', [['../img/cases/beatfound/autopilot.webp', 'Autopilot'], ['../img/cases/beatfound/tariffs.webp', 'Tarife: Jahr'], ['../img/cases/beatfound/tariffs-month.webp', 'Tarife: Monat'], ['../img/cases/beatfound/profile.webp', 'Profil']]]
        ],
        tech: [
            ['Distribution', 'Distributor-Funktionen zur Promotion von Tracks auf Musikplattformen.'],
            ['Übereinstimmungen finden', 'Ein System, das Beat-Übereinstimmungen in Tracks auf den Plattformen erkennt.'],
            ['Integrationen', 'API für die Anbindung an Musikplattformen.'],
            ['Anpassung', 'Plattformübergreifendes Frontend für alle Geräte.']
        ],
        result: 'Eine fertige Web-App vom Konzept bis zur Umsetzung: Track-Promotion, Erkennung von Beat-Übereinstimmungen und volle Anpassung an alle Geräte.',
        facts: [['Kunde', 'Kunde aus dem Ausland']]
    },
    9: {
        title: 'INNOWHITE',
        file: 'innowhite.html',
        category: 'Kosmetik · Unternehmenswebsite',
        year: '2025',
        roleLine: 'Prototypen · Design · Full-Stack',
        stack: ['React', 'JavaScript', 'HTML', 'CSS'],
        demo: 'https://fridrix19.github.io/innowhite_test/',
        cover: g('44bcecc6d4'),
        previews: [['../img/cases/innowhite/hero.webp', 'Hero-Bereich'], ['../img/cases/innowhite/range.webp', 'Sortiment'], ['../img/cases/innowhite/gallery.webp', 'Fotogalerie']],
        description: 'Website eines Herstellers von aufhellender Mundpflege-Kosmetik. Von Grund auf entwickelt – von den Wireframes bis zum fertigen Produkt.',
        concept: 'Warum kann man dieser Kosmetik vertrauen?',
        audience: 'Innowhite stellt sichere und wissenschaftlich fundierte Aufhellungsprodukte her. Käufer sollen verstehen, dass das Produkt nicht nur aufhellt, sondern auch die Gesundheit ihres Lächelns schützt.',
        scope: 'Die Website erzählt von der Mission des Unternehmens, den Produkten und den Qualitätsstandards – von der Idee bis zum fertigen Produkt. Inhalte lassen sich ohne Entwickler pflegen.',
        roles: [
            ['Prototypen', 'Wireframes und Seitenprototypen erstellt.'],
            ['Design', 'Ein responsives Design für alle Geräte entwickelt.'],
            ['Entwicklung', 'Die Website umgesetzt, ein Content-Management angebunden und das Projekt zu einem fertigen Produkt gemacht.']
        ],
        design: 'Glanz auf Schwarz',
        visual: 'Der erste Screen: schwarzer Hintergrund, ein gläserner Zahn in der Mitte und goldene Kristalle an den Rändern. Die Headline INNO WHITE verläuft von Grau zu Weiß, die Navigation sitzt in einer schmalen Kapsel oben.',
        palette: ['#000000', '#303030', '#6B5729', '#C7C9C3'],
        mobile: 'Auf dem Smartphone wandert die Navigation in ein Vollbild-Burger-Menü, die Sortiment-Tabs brechen in zwei Zeilen um, und die Karten für Schritte und Vorteile stehen in einer Spalte.',
        mobileShots: [['../img/cases/innowhite/mobile.webp', 'Hero-Bereich'], ['../img/cases/innowhite/range-m.webp', 'Sortiment'], ['../img/cases/innowhite/menu-m.webp', 'Menü']],
        modules: [
            ['Die Marke kennenlernen', 'Die Website startet mit einem Intro-Video mit Logo, danach folgen ein gläserner Zahn und der Slogan. Darunter „Über uns“ und die Vorteile: peroxidfreie Formeln, EAWU-Zertifikate und ein wissenschaftlicher Ansatz. Die Kapsel-Navigation bleibt auf dem gesamten Weg oben.', [['../img/cases/innowhite/hero.webp', 'Hero-Bereich'], ['../img/cases/innowhite/about.webp', 'Über uns'], ['../img/cases/innowhite/advantages.webp', 'Vorteile']]],
            ['Produkt wählen', 'Das Sortiment ist in Tabs gegliedert: Mundspülungen, Gele, Strips, Sets, Zahnbürsten und Zahnpasten. Innerhalb eines Tabs blättert man per Pfeil durch die Produkte, jedes mit Foto und Beschreibung. Der Block „4 Schritte zur perfekten Formel“ erklärt, wie das Produkt entsteht.', [['../img/cases/innowhite/range.webp', 'Mundspülungen'], ['../img/cases/innowhite/range-gels.webp', 'Gele'], ['../img/cases/innowhite/steps.webp', '4 Schritte']]],
            ['Bestellen oder Kontakt aufnehmen', 'Der Button „Bestellen“ öffnet ein Fenster mit den Plattformen, auf denen die Produkte verkauft werden: Wildberries und Instagram. Für Geschäftskunden gibt es einen eigenen Block zur B2B-Zusammenarbeit, und die Fotogalerie zeigt das Produkt live.', [['../img/cases/innowhite/order.webp', 'Bestellfenster'], ['../img/cases/innowhite/contact.webp', 'Zusammenarbeit'], ['../img/cases/innowhite/gallery.webp', 'Fotogalerie']]]
        ],
        result: 'Eine voll funktionsfähige Website von Grund auf, die die Mission des Unternehmens widerspiegelt: sichere und wirksame Zahnaufhellung.',
        facts: [['Kunde', 'Innowhite, Belarus']]
    },
    20: {
        title: 'Zenitra',
        file: 'zenithra.web',
        category: 'Web3 · Ökosystem-Landingpage',
        year: '2024',
        roleLine: 'Lead Designer · Frontend',
        accent: '#A178F6',
        cover: zen(5),
        previews: [[zen(1), 'Über das Projekt'], [zen(2), 'Roadmap'], [zen(6), 'Token']],
        description: 'Ein Ökosystem zur Verwaltung digitaler Assets. Das Interface erklärt komplexe Blockchain-Prozesse in einfacher Sprache.',
        concept: 'Wie erklärt man Blockchain ohne Fachjargon?',
        audience: 'Besucher wollen verstehen, was Zenitra ist, wohin sich das Projekt entwickelt und wozu der Token dient. Die komplexe technische Basis soll sich so leicht lesen wie eine gewöhnliche Landingpage.',
        scope: 'Wir haben die visuelle Identität, die Seitenarchitektur, die Roadmap, den Tokenomics-Bereich und eine responsive Landingpage entwickelt. Eine PDF-Präsentation ergänzt die Produktstrategie.',
        roles: [
            ['Corporate Identity', 'Die visuelle Identität der Marke entwickelt.'],
            ['UI/UX', 'Plattformarchitektur, Roadmap und die Visualisierung der Tokenomics konzipiert.'],
            ['Frontend', 'Eine responsive, hochperformante Landingpage umgesetzt.']
        ],
        design: 'Outline-Grafik auf Schwarz',
        visual: 'Dunkler Hintergrund, Outline-Überschriften und isometrische Illustrationen. Violett ist Buttons und Navigation vorbehalten, der Kontrast hebt die Etappen der Roadmap und die Funktionen des Tokens hervor.',
        palette: ['#0A0A0A', '#141414', '#A178F6', '#58575B'],
        journey: 'Weg des Besuchers',
        modules: [
            ['Das Projekt verstehen', 'Der erste Screen benennt das Produkt und führt weiter. Isometrische Grafiken zeigen das Ökosystem, der Block Key features stellt seine Möglichkeiten vor.', [[zen(5), 'Startseite'], [zen(1), 'About']]],
            ['Roadmap ansehen', 'Die Roadmap ist in vier Phasen mit Aufgaben gegliedert. Auf einer eigenen Seite sind die Phasen als Treppe angeordnet: vom Teamaufbau bis zum Abschluss des MVP.', [[zen(2), 'Vier Phasen'], [zen(7), 'Phasentreppe']]],
            ['Den Token verstehen', 'Token erklärt die Rolle des Tokens im Ökosystem, Token utility die Anwendungsfälle: In-Game-Ökonomie, Belohnungen, Governance und Staking. Ganz unten folgen Community und Newsletter-Anmeldung.', [[zen(3), 'Token'], [zen(6), 'Token utility'], [zen(4), 'Community']]]
        ],
        materials: [
            { title: 'Startseite', file: '../img/zenitraproject/mainpage.pdf' },
            { title: 'Präsentation', file: '../img/zenitraproject/presentation_project.pdf' },
            { title: 'Roadmap', file: '../img/zenitraproject/ruadmap.pdf' },
            { title: 'Token', file: '../img/zenitraproject/token.pdf' }
        ],
        result: 'Ein minimalistisches Interface mit Fokus auf Typografie unterstreicht den technologischen Anspruch von Zenitra. Seitenlayouts und eine PDF-Präsentation zeigen die Entwicklungsstrategie und die technische Basis des Produkts.',
        facts: [['Kunde', 'Zenitra Ecosystem']]
    },
    15: {
        title: 'OKAK Market',
        file: 'okak.app',
        category: 'Marktplatz · Mobile App',
        year: '2025',
        roleLine: 'UX/UI-Design',
        phones: [['../img/app/mocup/Okakmarketmain (Bezel).png', 'Startseite'], ['../img/app/mocup/okak-home-short.webp', 'Produktkarte']],
        description: 'Ein mobiler Lebensmittel-Marktplatz. Das Design setzt auf schnelle Suche, transparenten Kauf und eine ansprechende Auslage.',
        concept: 'Wie findet man ein Produkt mit wenigen Fingertipps?',
        audience: 'Käufer kommen wegen eines bestimmten Produkts oder auf der Suche nach Ideen. Sie brauchen eine Suche, verständliche Kategorien und den Preis direkt auf der Karte – ohne unnötige Umwege.',
        scope: 'Wir haben die Nutzerszenarien, den Katalog, die Produktkarte, Suche und Filter, das Kundenkonto und den Warenkorb konzipiert und anschließend die Layouts für die Entwicklung vorbereitet.',
        roles: [
            ['Szenarien', 'Den Weg von der Suche bis zum Kauf konzipiert.'],
            ['Interface', 'Katalog, Produktkarte, Filter, Kundenkonto und Warenkorb gestaltet.'],
            ['Übergabe', 'Die Layouts für die Entwicklung vorbereitet.']
        ],
        design: 'Schwarze Akzente auf Hell',
        visual: 'Heller Hintergrund und schwarze Flächen für das Wichtigste: Banner, Empfehlung, Kaufen-Button. Freigestellte Produktfotos halten das Schaufenster aufgeräumt.',
        palette: ['#F6F7FC', '#FFFFFF', '#3F3E3D', '#060606'],
        modules: [
            ['Produkt finden', 'Suche und Filter-Chips stehen über dem Banner. Darunter folgen Kategorien als Icons und Empfehlungen mit Preis und „Kaufen“-Button direkt in der Karte.', [['../img/app/mocup/Okakmarketmain (Bezel).png', 'Startseite']], 'phones'],
            ['Kauf abschließen', 'Die Produktkarte enthält Fotos, Größe und Menge, Beschreibung und den Block „Wird oft zusammen gekauft“. Der Button „Jetzt kaufen“ ist zusammen mit der Summe unten fixiert.', [['../img/app/mocup/okak-home-short.webp', 'Produktkarte']], 'phones']
        ],
        result: 'Ein klares, funktionales Marktplatz-Interface. Navigation und Produktdarstellung helfen, schnell das Richtige zu finden und zu kaufen.',
        facts: [['Kunde', 'OKAK']]
    },
    27: {
        title: 'FirstPower',
        file: 'firstpower.app',
        category: 'Fitness · Mobile App',
        year: '2024',
        roleLine: 'Recherche · UX/UI-Design · Designsystem',
        accent: '#8BCAE4',
        stack: ['Figma', 'Photoshop', 'Illustrator', 'InDesign'],
        phones: [['../img/app/app_firstpower/mocup/mocup.png', 'Fortschritt']],
        previews: [[fp(2), 'Wettbewerber'], [fp(4), 'Wireframes'], [fp(21), 'Nutzer']],
        description: 'Eine Fitness-App, die Training, Schlaf, Ernährung und Fotoberichte an einem Ort bündelt.',
        concept: 'Was fehlt beliebten Fitness-Apps?',
        audience: 'Wir haben Adidas Running und Nike Training Club analysiert. Der einen App fehlen Trainingsprogramme und Schlaftracking, die andere hat viele veraltete Programme und kein Feedback. Die Nutzer reichen vom 32-jährigen Büroangestellten bis zum 51-jährigen IT-Spezialisten, der beschlossen hat, mit Sport anzufangen.',
        scope: 'FirstPower schließt diese Lücken: Trainingsprogramme mit Videos, Schlaf-Tracking, Ernährungsplan und Fotobericht zum Vergleich der Fortschritte.',
        roles: [
            ['Recherche', 'Wettbewerber verglichen und drei Nutzerprofile beschrieben.'],
            ['Prototypen', 'Wireframes aller Screens erstellt, bevor es an die Gestaltung ging.'],
            ['Designsystem', 'Logo, Farben, Schrift, Icons, Buttons, Eingabefelder und Navigation beschrieben.']
        ],
        design: 'Eine Schrift, sanftes Blau',
        visual: 'Basis ist eine Blaupalette mit dunklem Akzent, ergänzt durch warmes Sand und Koralle. Das Interface kommt mit einer Schrift in drei Schnitten aus.',
        palette: ['#8BCAE4', '#477487', '#E0AC7E', '#E76060'],
        fonts: ['Montserrat', 'Montserrat', 'Montserrat'],
        fontRoles: ['Bold', 'Medium', 'Light'],
        designShot: [fp(5), 'Styleguide'],
        modules: [
            ['Start', 'Das Onboarding erklärt kurz, was die App kann. Die Registrierung verteilt sich auf wenige Screens: Login, Kontoerstellung und Profilfragebogen.', [[fp(10), 'Onboarding'], [fp(11), 'Registrierung'], [fp(7), 'Komponenten']]],
            ['Fortschritt verfolgen', 'Der Startscreen zeigt Aktivität, Wasser, Kalorien, den Wochenfortschritt, Schlaf und die letzten Workouts. Die Tab-Bar führt zu Statistik, Fotobericht und Profil.', [[fp(12), 'Startscreen'], [fp(13), 'Tabs'], [fp(16), 'Fotobericht']]],
            ['Trainieren und erholen', 'Workouts kommen mit Videos und Erklärungen, Lieblingsgeräte lassen sich markieren. Dazu gibt es einen Schlafmodus mit Wecker und einen Ernährungsplan.', [[fp(15), 'Training'], [fp(14), 'Schlaf'], [fp('Frame 21'), 'Ernährung']]]
        ],
        result: 'Screen-Set, Designsystem und Mockup zeigen schnell, was die App kann und wie sie aussieht.',
        facts: [['Kunde', 'FirstPower']]
    },
    36: {
        title: 'IS eines Reha-Zentrums',
        file: 'rehab.sql',
        category: 'Informationssysteme · SQL Server',
        year: '2025',
        roleLine: 'Systemanalyse · SQL-Entwicklung',
        stack: ['MS SQL Server', 'MS Access', 'IDEF0', 'IDEF3', 'DFD'],
        cover: sql('Физическая реализация концептуальной модели'),
        previews: [[sql('Контекстная диаграмма бизнес-процесса «Оказание услуг реабилитации».'), 'IDEF0'], [sql('Декомпозиция процесса «Выписка пациента» (IDEF3)'), 'IDEF3'], [sql('Результат сохранения мед протокола SQL'), 'SQL']],
        description: 'Informationssystem des Rehabilitationszentrums „Reabiliti“: der Weg des Patienten vom ersten Kontakt bis zur Entlassung.',
        concept: 'Wie führt man Patienten ohne Papierchaos durch das Zentrum?',
        audience: 'Empfang, Ärzte und Leitung brauchen gemeinsame Daten: Patientenakte, Rehabilitationsplan, Erfassung der Behandlungen, Leistungskosten, Dokumente und Berichte. Manuelle Erfassung erzeugt Dubletten und Fehler.',
        scope: 'Wir haben den Fachbereich analysiert, Prozessmodelle in IDEF0, IDEF3 und DFD erstellt, die Datenbank konzipiert und die Serverlogik in MS SQL Server umgesetzt.',
        roles: [
            ['Analyse', 'Die Organisationsstruktur des Zentrums und die Prozesse der Leistungserbringung analysiert.'],
            ['Modellierung', 'Funktionsmodelle erstellt und die Datenbank auf drei Ebenen konzipiert.'],
            ['Entwicklung', 'Eine Client-Server-Architektur mit MS Access und MS SQL Server umgesetzt.']
        ],
        demoSection: 'Konzeption',
        journey: 'Vom Prozess zur Datenbank',
        modules: [
            ['Prozesse beschreiben', 'Das Kontextdiagramm legt die Systemgrenzen fest. Danach wird der Prozess in Teilprozesse, Datenflüsse und die Logik einzelner Schritte zerlegt.', [[sql('Организационная структура центра'), 'Organigramm'], [sql('Контекстная диаграмма бизнес-процесса «Оказание услуг реабилитации».'), 'A-0'], [sql('Подпроцессы основного бизнес-процесса «Оказание услуг реабилитации»'), 'A0'], [sql('Диаграмма потоков данных (DFD) «Клинико-экономический анализ»'), 'DFD']]],
            ['Schritte detaillieren', 'IDEF3 zeigt die Abfolge der Schritte und Verzweigungen: Erstellung der Dokumente, Entlassung, Rehabilitationsplan und Durchführung der Maßnahmen.', [[sql('Декомпозиция процесса «Оформление медицинских документов» (IDEF3)'), 'Dokumente'], [sql('Декомпозиция процесса «Выписка пациента» (IDEF3)'), 'Entlassung'], [sql('Логический анализ подпроцесса «Составление плана реабилитации»'), 'Plan'], [sql('Логический анализ подпроцесса «Проведение реабилитационных мероприятий»'), 'Maßnahmen']]],
            ['Datenbank konzipieren', 'Das konzeptionelle Modell verbindet Patienten, Maßnahmen und Personal. Das logische zeigt die Attribute, das physische die Tabellen und Schlüssel. Eine Prozedur speichert das medizinische Protokoll.', [[sql('онцептуальная модель верхнего уровня'), 'Konzeptionell'], [sql('Полная атрибутивная модель (Логический уровень)'), 'Logisch'], [sql('Физическая реализация концептуальной модели'), 'Physisch'], [sql('Результат сохранения мед протокола SQL'), 'Protokoll']]]
        ],
        tech: [
            ['Server', 'MS SQL Server speichert die Daten, sichert ihre Integrität und führt die Geschäftslogik aus.'],
            ['Kunde', 'MS Access: Formulare für Empfang, Ärzte, Nachschlagetabellen, Leistungserfassung und Berichtswesen.'],
            ['Prozeduren und Trigger', 'Registrierung neuer Patienten mit Dublettenprüfung, Speicherung von Protokollen, dynamische Preisgestaltung und Datumsprüfung.'],
            ['Berichte', 'Views zur Analyse gefragter Leistungen und zur Berechnung des Umsatzes für einen Zeitraum.']
        ],
        techTitle: 'Client-Server mit MS SQL',
        result: 'Das System reduziert manuelle Fehler, beschleunigt die Patientenbetreuung und liefert der Leitung verlässliche Analysen für Entscheidungen.',
        facts: null
    },
    22: {
        title: 'Kotopoliten',
        file: 'kotopoliten.html',
        category: 'Katzenheim · Landingpage',
        year: '2025',
        roleLine: 'UI/UX-Design',
        accent: '#FA9D7F',
        cover: g('54e10abc5e'),
        description: 'Landingpage-Konzept für ein Tierheim: Seitenstruktur, visuelles System und Key-Screens zur Präsentation der Idee.',
        concept: 'Wie hilft man einer Katze, ein Zuhause zu finden?',
        audience: 'Besucher kommen, um ein Tier aufzunehmen, dem Tierheim zu helfen oder einfach Katzen anzusehen. Ihnen ist wichtig, schnell Vertrauen zu fassen und zu finden, wo sie klicken sollen.',
        scope: 'Wir haben Struktur und Logik der Blöcke, das visuelle System und die wichtigsten Screens konzipiert. Das Konzept ist als Vorschau und PDF für die Präsentation beim Auftraggeber aufbereitet.',
        roles: [
            ['Struktur', 'Die Logik der Blöcke aufgebaut: Vorstellung, Zahlen, Tiere, Anfrage.'],
            ['Visuelles System', 'Typografie, Raster und Akzente ausgewählt.'],
            ['Präsentation', 'Die wichtigsten Screens und eine PDF-Präsentation erstellt.']
        ],
        design: 'Warmes Pfirsich und Pfötchen',
        visual: 'Pfirsichfarbener Hintergrund mit gewellten Rändern, dunkelgrüne Headlines und Buttons, Pfotenabdrücke als Dekor. Der große Name des Tierheims steht hinter dem Katzenfoto.',
        palette: ['#FFC9B9', '#2C6E49', '#FA9D7F', '#FFFFE3'],
        journey: 'Weg des Besuchers',
        modules: [
            ['Das Tierheim kennenlernen', 'Hero-Bereich: Name, Katze und zwei Botschaften: „Ein Zuhause, das warm und sicher ist“ und „Liebe auf allen vier Pfoten“. Darunter die Zahlen des Tierheims als Icons.', [[g('54e10abc5e'), 'Hero-Bereich'], ['../img/kotopolitenproject/preview/2.png', 'Das Tierheim in Zahlen']]],
            ['Katze auswählen und schreiben', 'Katzenkarten mit Fotos und Buttons, dazu ein Link zu allen Tieren. Am Ende steht das Anfrageformular neben einem Katzenporträt.', [[g('1a0fb8d55e'), 'Katzen'], [g('f590517256'), 'Formular']]]
        ],
        materials: [{ title: 'Startseite', file: '../img/kotopolitenproject/main.pdf' }],
        result: 'Ein stimmiges Landingpage-Konzept mit klarer Hierarchie, Fokus auf die Werte des Tierheims und verständlichen Handlungspunkten.',
        facts: [['Kunde', 'Kotopoliten']]
    },
    23: {
        title: 'Museum des Chaos',
        file: 'chaos.museum',
        category: 'Kultur · Landingpage',
        year: '2025',
        roleLine: 'UI/UX-Design',
        cover: g('1ca2d1bacd'),
        description: 'Landingpage-Konzept für das „Museum des Chaos“: gesammelte Referenzen, ausdrucksstarke Inszenierung und Layout-Varianten der Kernblöcke.',
        concept: 'Wie zeigt man Chaos, ohne die Ordnung zu verlieren?',
        audience: 'Besucher kommen, um ihre Idee hochzuladen, mehr über das Museum zu erfahren oder Projekte anzusehen. Die Atmosphäre soll laut sein, der Weg einfach.',
        scope: 'Wir haben die visuelle Richtung anhand einer Referenz festgelegt, Struktur und zentrale Szenarien konzipiert, Varianten der Sektionen gestaltet und zwei PDF-Versionen vorbereitet.',
        roles: [
            ['Richtung', 'Referenzen gesammelt und die visuelle Richtung festgelegt.'],
            ['Struktur', 'Die Landingpage und die zentralen Szenarien konzipiert.'],
            ['Layouts', 'Variable Sektionen und die finalen PDFs gestaltet.']
        ],
        design: 'Schweizer Raster, laute Schrift',
        visual: 'Schwarz-Weiß-Palette und große Grotesk. Zahlen in schwarzen Flächen, Fotos mit hohem Kontrast, Pfeile verbinden die Fakten. Die Richtung gab das Plakat Musée Art Graphique Genève vor.',
        palette: ['#FFFFFF', '#000000', '#8A8A8A', '#EAEAEA'],
        designLabel: 'Visuelle Richtung',
        designShot: ['../img/musemproject/referense/referense.png', 'Referenz', 'phones'],
        journey: 'Weg des Besuchers',
        modules: [
            ['Mehr über das Museum', 'Der Hero-Bereich erklärt die Mechanik: Idee entwickeln, in die Whitelist hochladen, Portfolio anhängen und auf die Freigabe der Experten warten. Darunter Fakten in Zahlen.', [[g('1ca2d1bacd'), 'Hero-Bereich'], [g('8cee308192'), 'Fakten']]],
            ['Projekte ansehen', 'Jedes Projekt ist eine Karte wie ein Museumsschild: Nummer, Daten, Autor, verwendete Programme und Auktionspreis.', [['../img/musemproject/preview/3.png', 'Projekte']]]
        ],
        materials: [
            { title: 'Startseite', file: '../img/musemproject/main.pdf' },
            { title: 'Startseite mit Formular', file: '../img/musemproject/main(form).pdf' }
        ],
        result: 'Ein Konzept mit ausdrucksstarker Atmosphäre und klarer Struktur: Vorschau der Key-Screens, Referenz für die Richtung und zwei PDF-Versionen für unterschiedliche Präsentationen.',
        facts: [['Kunde', 'Museum des Chaos']]
    },
    26: {
        title: 'Retro Walna',
        file: 'retro.wave',
        category: 'Grafikdesign · Ausstellungsidentität',
        year: '2025',
        roleLine: 'Grafikdesign',
        accent: '#A460E6',
        cover: g('87b1326b02'),
        previews: [[g('a5100682c2'), 'Referenzen'], [g('34206f78c5'), 'Postkarte'], [g('96ad51fbbd'), 'Eintrittskarte']],
        description: 'Corporate Identity der Ausstellung „Retro-Futurismus ‚Welle‘“: Plakat, Postkarte und Eintrittskarte in einem Stil.',
        concept: 'Wie sah die Zukunft aus der Vergangenheit aus?',
        audience: 'Die Ausstellung widmet sich dem Retrofuturismus: Kunstobjekte, Collagen und Installationen, inspiriert von Vintage-Science-Fiction. Die Materialien sollen diese Stimmung schon vor dem Betreten des Saals vermitteln.',
        scope: 'Wir haben Referenzen gesammelt, mehrere Varianten der visuellen Lösung entwickelt und den Stil auf Plakat, Postkarte und Ticket übertragen.',
        roles: [
            ['Referenzen', 'Die Richtung festgelegt: Futurismus, Filmplakate, Neonakzente.'],
            ['Komposition', 'Mit Form, Rastern und Kontrasten gearbeitet.'],
            ['Anwendungen', 'Den Stil auf Plakat, Postkarte und Ticket übertragen.']
        ],
        design: 'Raster, Globus und violette Welle',
        visual: 'Graphitgrauer Hintergrund, cremefarbene Grafik und violette Flächen. Drahtgitter, Globus und Schachbrettmuster verweisen auf die Science-Fiction des letzten Jahrhunderts, die Grotesk-Schrift auf Plakate.',
        palette: ['#2A2524', '#3D383B', '#A460E6', '#E9E7E7'],
        demoSection: 'Anwendungen',
        journey: 'Von der Idee zu den Anwendungen',
        modules: [
            ['Richtung vorgeben', 'Ausstellungsbeschreibung und fünf Referenzen: von futuristischer Malerei bis zu Filmstills. Daher Chrom, Neon und Drahtgittergrafik.', [['../img/retro_walna/1.png', 'Cover'], [g('a5100682c2'), 'Referenzen']]],
            ['Anwendungen zusammenstellen', 'Plakat mit Daten und QR-Code, Postkarte „Ich bin auf der Welle!“ und Eintrittskarte mit Nummer und Barcode beruhen auf demselben Raster und derselben Palette.', [[g('87b1326b02'), 'Plakat'], [g('34206f78c5'), 'Postkarte'], [g('96ad51fbbd'), 'Eintrittskarte']]]
        ],
        result: 'Ein Set von Varianten in einheitlichem Stil: Plakat, Postkarte und Eintrittskarte der Ausstellung, zusammengestellt als Vorschau fürs Portfolio.',
        facts: [['Kunde', 'Retro Walna']]
    },
    17: {
        title: 'Solo Leveling App',
        file: 'levelup.app',
        category: 'Gamification · Mobile App',
        year: '2025',
        roleLine: 'UX/UI-Design',
        accent: '#5886CB',
        phones: [['../img/app/mocup/solomain (Bezel).png', 'Begrüßung'], ['../img/app/mocup/solo6 (Bezel).png', 'Startseite']],
        description: 'Die App „Solo-Levelaufstieg“: Echte Fähigkeiten werden wie in einem RPG gelevelt, angelehnt an den Stil von Solo Leveling.',
        concept: 'Wie bringt man sich dazu, jeden Tag zu trainieren?',
        audience: 'Routine wird schnell langweilig. Wenn Aufgaben wie Quests aussehen und Fortschritt wie Charakterlevel, hält die Motivation länger.',
        scope: 'Wir haben einen visuellen Stil im RPG-Look, ein System aus Status und Leveln, Screens für Aufgaben und Erfolge sowie interaktive Fortschrittselemente entwickelt.',
        roles: [
            ['Stil', 'Einen dunklen RPG-Stil mit kräftigen Akzenten entwickelt.'],
            ['Level-System', 'Status, Level, Aufgaben und Belohnungen konzipiert.'],
            ['Anpassung', 'Das Interface an verschiedene Smartphone-Bildschirme angepasst.']
        ],
        design: 'Dunkles Spiel, leuchtende Portale',
        visual: 'Dunkelblauer Hintergrund, verzierte Headline und Monster als Helden der Screens. Rot und Hellblau heben Portale, Aufgaben und Belohnungen hervor.',
        palette: ['#18243C', '#000000', '#5886CB', '#783341'],
        mobile: 'Das Interface ist an verschiedene Smartphone-Bildschirme angepasst.',
        mobileShots: [['../img/app/solomain.png', 'Begrüßung'], ['../img/app/solo6.png', 'Startseite'], ['../img/app/solo3.png', 'Shop']],
        modules: [
            ['Ins Spiel einsteigen', 'Splashscreen, Begrüßung und die Herausforderung „Bist du bereit? Es gibt kein Zurück!“. Das Onboarding erklärt die Regeln vor der ersten Aufgabe.', [['../img/app/mocup/Sololevel (Bezel).png', 'Splashscreen'], ['../img/app/mocup/solomain (Bezel).png', 'Begrüßung'], ['../img/app/mocup/solo5 (Bezel).png', 'Bist du bereit?']], 'phones'],
            ['Aufgabe erfüllen', 'Der Startscreen zeigt Level und Tagesaufgabe. Die Aufgabe des Tages ist eine Liste von Übungen mit Fortschritt und den Buttons „Annehmen“ und „Ablehnen“.', [['../img/app/mocup/solo6 (Bezel).png', 'Startseite'], ['../img/app/mocup/solo7 (Bezel).png', 'Aufgabe des Tages'], ['../img/app/mocup/solo2 (Bezel).png', 'Regeln']], 'phones'],
            ['Belohnung erhalten', 'Für Aufgaben gibt es Spielwährung, die im Shop gegen Preise getauscht wird. Manchmal öffnen sich Tore, die die Erfahrung verdoppeln.', [['../img/app/mocup/solo3 (Bezel).png', 'Belohnungsshop'], ['../img/app/mocup/solo4 (Bezel).png', 'Tore']], 'phones']
        ],
        result: 'Ein dunkles, aggressives Interface mit leuchtenden Akzenten schafft Spielatmosphäre. Gamification hilft, bei Routineaufgaben motiviert zu bleiben.',
        facts: null
    },
    12: {
        title: 'LayerZero: Interview',
        file: 'interview.mp4',
        category: 'Motion Design · Interview-Show',
        year: '2025',
        roleLine: 'Motion Design',
        video: '1151519805',
        description: 'Animierte Gestaltung der LayerZero-Interview-Show: visueller Stil, Titel, Übergänge und interaktive Elemente.',
        concept: 'Wie gestaltet man ein Gespräch so, dass es bis zum Ende angesehen wird?',
        audience: 'Ein Interview lebt von Worten, deshalb darf die Grafik nicht die Aufmerksamkeit an sich reißen. Ihre Aufgabe ist es, Sprecher vorzustellen, Themen zu markieren und Szenen zu verbinden.',
        scope: 'Wir haben das visuelle Konzept der Show, ein System animierter Titel und Bauchbinden, die Szenenübergänge und den finalen Schnitt erstellt.',
        roles: [
            ['Konzeption', 'Den visuellen Stil der Show entwickelt.'],
            ['Titel', 'Ein System animierter Titel und Bauchbinden erstellt.'],
            ['Zusammenschnitt', 'Übergänge animiert, gerendert und zusammengestellt.']
        ],
        design: 'LayerZero-Minimalismus',
        designLabel: 'Visueller Stil',
        visual: 'Klare Linien und flüssige Dynamik im Markenstil von LayerZero.',
        result: 'Ein minimalistischer, technischer Animationsstil passend zur Marke verleiht der Interview-Show ein professionelles Erscheinungsbild.',
        facts: [['Kunde', 'LayerZero']]
    },
    28: {
        title: 'LayerZero V2 — Timeline',
        file: 'timeline.mp4',
        category: 'Motion Design · Timeline',
        year: '2025',
        roleLine: 'Motion Design · Schnitt',
        video: '1153267206',
        description: 'Dynamisches Timeline-Video: Release von V2, Ökosystem-Updates und Community-Meilensteine mit Fokus auf Typografie, Grafik und Schnittrhythmus.',
        concept: 'Wie erzählt man ein Jahr in wenigen Minuten?',
        audience: 'Die Community verfolgt das Projekt, erinnert sich aber nicht an alle Daten. Das Video soll die wichtigsten Ereignisse schnell in Erinnerung rufen und ein Gefühl von Bewegung hinterlassen.',
        scope: 'Wir haben das Storytelling entlang der Daten aufgebaut, Typografie und grafische Übergänge gestaltet, das Video im Rhythmus der Musik geschnitten und für die Veröffentlichung vorbereitet.',
        roles: [
            ['Storytelling', 'Die Timeline nach Daten und Ereignissen aufgebaut.'],
            ['Typografie', 'Titel und grafische Übergänge gestaltet.'],
            ['Schnitt', 'Das Video im Rhythmus der Musik geschnitten und für die Veröffentlichung vorbereitet.']
        ],
        design: 'Daten, Headlines, Inserts',
        designLabel: 'Visueller Stil',
        visual: 'Die Struktur wiederholt sich: Datum, zentrale Headline, visuelles Insert. Die Schwarz-Weiß-Ästhetik von LayerZero macht den Text sofort lesbar.',
        palette: ['#000000', '#FFFFFF'],
        result: 'Ein Timeline-Video mit fortlaufender Struktur: Die Dynamik wirkt wie ein einziger Clip, und der Text ist auf den ersten Blick lesbar.',
        facts: [['Kunde', 'LayerZero']]
    },
    29: {
        title: 'lzRead — Intro',
        file: 'lzread.mp4',
        category: 'Motion Design · Intro-Video',
        year: '2025',
        roleLine: 'Motion Design',
        video: '1153267214',
        description: 'Intro-Video für lzRead: Die Idee „read data from anywhere“ wird über Typografie, kontrastreiche Grafik und inhaltliche Blöcke erklärt.',
        concept: 'Wie erklärt man eine Technologie in einer Minute?',
        audience: 'Die Zuschauer sollen verstehen, was lzRead macht, wie man es nutzt und wo es sich einsetzen lässt. Das Video führt von der These zu Beispielen.',
        scope: 'Wir haben die Titel und das visuelle System gestaltet, die Blöcke Prove, Price, Govern, Sync, How to use und Applications animiert, das Tempo auf die Musik abgestimmt und das Finale zusammengestellt.',
        roles: [
            ['Visuelles System', 'Titel und Grafik des Videos gestaltet.'],
            ['Infografik', 'Die inhaltlichen Abschnitte und die Infografik animiert.'],
            ['Rhythmus', 'Tempo und Übergänge auf die Musik abgestimmt und exportiert.']
        ],
        design: 'These, Erklärung, Beispiel',
        designLabel: 'Visueller Stil',
        visual: 'Präsentationslogik: These, Erklärung, Anwendungsbeispiele und finaler Slogan. Die Bildsprache folgt der Markenästhetik von LayerZero.',
        result: 'Ein klar strukturiertes Intro erklärt das Produktkonzept und endet mit einem wirkungsvollen Outro-Slogan.',
        facts: [['Kunde', 'LayerZero']]
    },
    30: {
        title: 'LayerZero — Typography',
        file: 'type.mp4',
        category: 'Motion Design · Typografie',
        year: '2025',
        roleLine: 'Motion Design',
        video: '1153267200',
        description: 'Eine typografische Szene: große Headlines, grafische Akzente und präzises Timing beim Einblenden des Textes.',
        concept: 'Kann Text die Hauptrolle spielen?',
        audience: 'Ein kurzer Clip lebt allein von Schrift und Rhythmus. Jedes Wort muss im richtigen Moment erscheinen und mühelos lesbar sein.',
        scope: 'Wir haben Typografie und Komposition aufgebaut, das Erscheinen und Aufdecken des Textes animiert und das finale Rendering erstellt.',
        roles: [
            ['Komposition', 'Typografie und Bildraster aufgebaut.'],
            ['Animation', 'Das Erscheinen und Aufdecken des Textes animiert.'],
            ['Rendering', 'Das finale Video erstellt.']
        ],
        design: 'Groß, kontrastreich, auf den Punkt',
        designLabel: 'Visueller Stil',
        visual: 'Große Headline, minimalistische Grafik und Kontrast. Die Dynamik entsteht durch Timing, nicht durch Effekte.',
        result: 'Ein prägnanter typografischer Clip mit präzisem Timing und ausdrucksstarker Inszenierung.',
        facts: [['Kunde', 'LayerZero']]
    },
    34: {
        title: 'Ethisches Dilemma',
        file: 'dilemma.game',
        category: 'Hackathon · Strategiespiel',
        year: '2025',
        roleLine: 'UI/UX-Design · Frontend',
        accent: '#F4A46C',
        cover: g('b4f0978760'),
        description: 'Ein Spiel, in dem Sie der Firmenchef sind. Finanzen, Ruf, öffentliche Meinung und Belegschaft müssen im Gleichgewicht bleiben.',
        concept: 'Wie lange hält Ihr Unternehmen durch?',
        audience: 'Jeder Zug ist eine Situation mit zwei Optionen. Die Wahl beeinflusst vier Werte – fällt auch nur einer auf null, endet das Spiel.',
        scope: 'Entschieden wird per Swipe der Figurenkarte nach links oder rechts. Ziel ist es, so lange wie möglich durchzuhalten.',
        roles: [
            ['Mechanik', 'Die Auswahl über Charakterkarten entwickelt.'],
            ['Szenario', 'Fragen und Antwortoptionen zusammengestellt.'],
            ['Interface', 'Risiken und Folgen jeder Entscheidung aufgezeigt.']
        ],
        design: 'Pixel-Büro',
        designLabel: 'Visueller Stil',
        visual: 'Pixelfiguren in Anzügen, ein warmer beiger Hintergrund und vier Werte-Icons oben. Ein Hinweis mit der Antwortoption erscheint auf der Swipe-Seite.',
        palette: ['#F1CDAD', '#70482A', '#511A0F', '#4BAF4F'],
        demoSection: 'Gameplay',
        journey: 'Weg des Spielers',
        modules: [
            ['Start', 'Im Menü: Spiel starten, Fortschritt zurücksetzen oder Anleitung öffnen. Die Anleitung erklärt Idee und Ziel.', [[g('b4f0978760'), 'Menü'], [g('523862a333'), 'Anleitung']]],
            ['Entscheidung treffen', 'Eine Figur bringt eine Situation. Swipe nach links – eine Antwort, nach rechts – die andere. Die Werte oben ändern sich sofort.', [['../img/eticdelem/2.png', 'Swipe nach links'], ['../img/eticdelem/3.png', 'Swipe nach rechts']]],
            ['Keinen Wert auf null fallen lassen', 'Fällt einer der Werte auf null, wird er mit einem Kreuz markiert und das Spiel endet.', [['../img/eticdelem/4.png', 'Spielende']]]
        ],
        result: 'Jede Frage ist eine Spielsituation, und der Swipe macht die Entscheidung schnell und intuitiv. Der Spieler muss seine Entscheidungen so treffen, dass er möglichst lange durchhält.',
        facts: null
    },
};
})();
