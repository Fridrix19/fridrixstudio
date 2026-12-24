// Architecture diagrams in the Tugrik format, one per case.
// nodes: [name, subtitle, wire label, description]; top / core / bottom are node indexes.
// flow (optional): the second tab, a step-by-step exchange between actors.
const architectures = {
    10: {
        intro: 'Eine mehrseitige Web-App in HTML, CSS und JavaScript. Jeder Bereich hat eine eigene Seite, gemeinsame Logik und Raster werden überall eingebunden.',
        nodes: [
            ['Prüfung', 'index.html', 'MP3-Upload', 'Startseite: MP3-Upload-Bereich, Zähler der verbleibenden Prüfungen, Status der laufenden Prüfung, letztes Ergebnis und Verlauf mit Suche.'],
            ['Einnahmen', 'Revenue.html', 'Royalties', 'Einnahmenrechner: Track und Urheber, Schalter für Master und Publishing Royalty, Schieberegler für den eigenen Anteil und eine Tabelle der Streams nach Plattform.'],
            ['Autopilot', 'Autopilot.html', 'Häufigkeit', 'Einstellungen für automatische Nachprüfungen: wöchentlich, alle zwei Wochen oder monatlich, Benachrichtigungen per E-Mail und Auswahl der zu prüfenden Tracks.'],
            ['JavaScript', 'Gemeinsame Seitenlogik', '', 'Gemeinsame Skripte für alle Seiten: Burger-Menü, Datei-Upload, Suche im Verlauf, aufklappbare Zeilen, Schalter und Schieberegler. Anteile und Zustände werden sofort neu berechnet, ohne Neuladen der Seite.'],
            ['HTML und CSS', 'Raster · responsiv', 'Frontend-Umsetzung', 'Gemeinsames Grundgerüst: Seitenmenü mit den Bereichen, rechtes Profilpanel und Karten. Auf dem Smartphone wandert das Menü ins Burger-Menü, und die Karten stehen in einer Spalte.'],
            ['Tarife', 'Subscription.html', 'Jahr / Monat', 'Drei Tarife mit Prüflimits. Ein Schalter wechselt zwischen jährlicher und monatlicher Zahlung.'],
            ['Profil', 'Profile.html', 'Limits', 'Zugangsdaten, persönliche Daten, aktuelles Abo und verbleibende Prüfungen – zum Beispiel 3 von 10.']
        ],
        flow: {
            label: 'Beat-Prüfung',
            heading: 'Wie aus einer MP3 ein Ergebnis wird',
            actors: ['Producer', 'Seite', 'JavaScript', 'Verlauf'],
            steps: [
                [0, 1, 'MP3 auswählen', 'Datei hineinziehen oder auf den Bereich klicken'],
                [1, 2, 'Datei und Titel', 'An den Handler übergeben'],
                [2, 1, 'Prüfstatus', 'Kreisförmiger Fortschritt in der Karte'],
                [2, 3, 'Neuer Eintrag', 'Track, BPM, Genre und Datum'],
                [3, 1, 'Ergebnis', 'Übereinstimmung und Plattformen'],
                [1, 0, 'Ergebniskarte', 'Letzte Prüfung und Limitzähler'],
                [0, 3, 'Suche im Verlauf', 'Filter nach Tracktitel']
            ],
            note: 'Jede Prüfung verringert das Monatslimit. Sind die Prüfungen aufgebraucht, schlägt das Profil einen Tarif mit höherem Limit vor.'
        }
    },
    9: {
        intro: 'Ein One-Pager in React. Jede Sektion ist eine eigene Komponente, Texte, Produkte und Fotos sind in Daten ausgelagert.',
        nodes: [
            ['Intro', 'Video · Logo', 'Start', 'Ein Clip mit Logo beim ersten Besuch. Danach öffnet sich der erste Screen mit gläsernem Zahn und Slogan.'],
            ['Navigation', 'Kapsel · Burger', 'Anker', 'Eine schmale Kapsel oben führt per Anker zu den Abschnitten. Auf dem Smartphone wird sie zum Vollbild-Burger-Menü.'],
            ['Sortiment', 'Tabs · Slider', 'Produkte', 'Sechs Kategorie-Tabs. Innerhalb eines Tabs blättert man per Pfeil durch die Produkte, jedes mit Foto und Beschreibung.'],
            ['React', 'Sektionskomponenten', '', 'Die Seite besteht aus Komponenten: erster Screen, „Über uns“, Vorteile, Neuheiten, Sortiment, Schritte, Zusammenarbeit, Fotogalerie und Footer. Gewählter Tab, Slide und geöffnete Fenster liegen im Komponenten-State.'],
            ['Content', 'Texte · Produkte · Fotos', 'Daten', 'Texte, Produktkarten und Fotos liegen getrennt vom Markup. Sie lassen sich aktualisieren, ohne die Komponenten anzufassen.'],
            ['Bestellfenster', 'Wildberries · Instagram', 'Kauf', 'Der Button „Bestellen“ öffnet ein Fenster über der Seite mit Links zu den Plattformen, auf denen die Produkte verkauft werden.'],
            ['Styles', 'CSS · Animationen', 'Optik', 'Headlines mit Verlauf, goldene Akzente und Blöcke, die beim Scrollen einblenden. Auf dem Smartphone wird das Raster einspaltig.']
        ],
        flow: {
            label: 'Bestellung',
            heading: 'Wie Besucher zum Kauf gelangen',
            actors: ['Besucher', 'Sortiment', 'Bestellfenster', 'Plattform'],
            steps: [
                [0, 1, 'Kategorie-Tab', 'Zum Beispiel „Gele“'],
                [1, 0, 'Produktseiten', 'Foto, Beschreibung und Slider-Pfeile'],
                [0, 2, 'Button „Bestellen“', 'Fenster über der Seite'],
                [2, 0, 'Plattformliste', 'Wildberries und Instagram'],
                [0, 3, 'Weiterleitung', 'Kauf auf der gewählten Plattform']
            ],
            note: 'Einen eigenen Warenkorb hat die Website nicht: Gekauft wird auf den Plattformen, auf denen die Marke bereits vertreten ist. Für Großhandelskäufe gibt es einen eigenen B2B-Block mit Kontakten.'
        }
    },
    36: {
        intro: 'Ein Client-Server-System: Formulare und Berichte in MS Access, Daten und Geschäftslogik in MS SQL Server.',
        nodes: [
            ['Anmeldung', 'Access-Formulare', 'ODBC', 'Patientenanmeldung, Krankenakten, Terminvergabe für Behandlungen und Erstellung von Dokumenten.'],
            ['Ärzte', 'Access-Formulare', 'Protokolle', 'Rehabilitationsplan, Erfassung durchgeführter Maßnahmen und medizinische Protokolle.'],
            ['Leitung', 'Access-Berichte', 'Analytik', 'Berichte zu gefragten Leistungen und Umsatz im gewählten Zeitraum.'],
            ['MS SQL Server', 'Daten und Geschäftslogik', '', 'Speichert Patienten, Personal, Leistungen, Maßnahmen und Dokumente. Wacht über die Integrität und führt die Geschäftslogik aus, damit der Client keine ungültigen Daten schreiben kann.'],
            ['Prozeduren', 'Gespeicherte Prozeduren', 'EXEC', 'Registrierung neuer Patienten mit Duplikatprüfung, Speicherung medizinischer Protokolle und dynamische Berechnung der Leistungskosten.'],
            ['Trigger', 'Prüfungen', 'Integrität', 'Prüfen Daten und Beziehungen beim Schreiben, damit in Protokollen und Maßnahmen keine ungültigen Werte landen.'],
            ['Views', 'Views', 'SELECT', 'Fertige Abfragen für Berichte: gefragte Leistungen und Umsatz im Zeitraum.']
        ],
        flow: {
            label: 'Neuer Patient',
            heading: 'Wie ein Patient ins System kommt',
            actors: ['Anmeldung', 'MS Access', 'SQL Server', 'Arzt'],
            steps: [
                [0, 1, 'Anmeldeformular', 'Vollständiger Name, Geburtsdatum, Versicherungsnummer'],
                [1, 2, 'EXEC der Registrierung', 'Prozedur mit Parametern'],
                [2, 1, 'Duplikatprüfung', 'Neuer Patient oder gefundene Akte'],
                [1, 0, 'Krankenakte', 'Patientenakte öffnen'],
                [3, 1, 'Untersuchungsprotokoll', 'Arztformular'],
                [1, 2, 'Protokoll speichern', 'Prozedur und Datums-Trigger'],
                [2, 1, 'Bestätigung', 'Protokoll in der Krankenakte'],
                [1, 3, 'Rehabilitationsplan', 'In der Akte verfügbar']
            ],
            note: 'Ist ein Patient bereits registriert, legt die Prozedur kein Duplikat an, sondern gibt die vorhandene Akte zurück. Fehlerhafte Daten stoppt ein Trigger, nicht das Formular.'
        }
    },

    // Products without a stated stack: diagrams of how the product works.
    34: {
        label: 'Spiellogik', title: 'So funktioniert das Spiel',
        intro: 'Jeder Zug ist eine Karte mit einer Situation. Ein Swipe verändert vier Werte, und das Spiel läuft, solange keiner auf null gefallen ist.',
        hint: 'Wählen Sie ein Element, um seine Rolle zu sehen',
        nodes: [
            ['Menü', 'Start · Reset · Anleitung', 'Start', 'Spiel starten, Fortschritt zurücksetzen oder die Anleitung mit Kern und Ziel öffnen.'],
            ['Karte', 'Figur und Situation', 'Swipe', 'Eine Figur bringt eine Situation mit zwei Antwortoptionen.'],
            ['Hinweis', 'Antwortoption', 'Auswahl', 'Beim Swipen erscheint auf der Seite der Bewegung ein Hinweis mit der gewählten Option.'],
            ['Spielablauf', 'Entscheidung und Folgen', '', 'Wendet die gewählte Option auf die Werte an und zeigt die nächste Karte.'],
            ['Finanzen', 'Wert', '±', 'Das Geld des Unternehmens. Entscheidungen mit Kosten oder Gewinn wirken sich zuerst darauf aus.'],
            ['Reputation', 'Wert', '±', 'Wie Partner und Markt zum Unternehmen stehen.'],
            ['Meinung und Personal', 'Werte', '±', 'Öffentliche Meinung und Mitarbeitende. Fällt ein Wert auf null, wird er durchgekreuzt, und das Spiel endet.']
        ],
        flow: {
            label: 'Ein Zug',
            heading: 'Wie eine Entscheidung das Unternehmen verändert',
            actors: ['Spieler', 'Karte', 'Spielablauf', 'Werte'],
            steps: [
                [1, 0, 'Situation', 'Figur und zwei Optionen'],
                [0, 1, 'Swipe', 'Nach links oder rechts'],
                [1, 2, 'Gewählte Option', 'Folgen der Entscheidung'],
                [2, 3, 'Änderungen', 'Finanzen, Reputation, Meinung, Personal'],
                [3, 2, 'Null-Prüfung', 'Alle Werte über null?'],
                [2, 1, 'Nächste Karte', 'Neuer Zug']
            ],
            note: 'Fällt auch nur ein Wert auf null, ist das Spiel vorbei. Ziel ist es, so lange wie möglich durchzuhalten.'
        }
    },

    // Design-only cases: structure of the product rather than code.
    20: {
        label: 'Produktstruktur', title: 'Struktur von Zenitra',
        intro: 'Die Landingpage führt Besucher vom Gesamtbild des Ökosystems zum Token und zur Community.',
        hint: 'Wählen Sie einen Block, um seine Rolle zu sehen',
        nodes: [
            ['Hero-Bereich', 'Produkt · CTA', 'Kennenlernen', 'Nennt das Produkt und führt weiter über die Seite.'],
            ['Key features', 'Funktionen', 'Ökosystem', 'Isometrische Grafiken zeigen das Ökosystem, und der Block stellt seine Möglichkeiten vor.'],
            ['Roadmap', '4 Phasen', 'Plan', 'Vier Phasen mit Aufgaben. Auf einer eigenen Seite sind sie als Treppe angeordnet: vom Teamaufbau bis zum MVP.'],
            ['Landingpage', 'Responsives Frontend', '', 'Verbindet die Abschnitte zu einer Geschichte: was es ist, wohin sich das Projekt entwickelt und wozu der Token dient.'],
            ['Token', 'Rolle des Tokens', 'Ökonomie', 'Erklärt die Stellung des Tokens im Ökosystem.'],
            ['Token utility', 'Szenarien', 'Anwendung', 'In-Game-Ökonomie, Belohnungen, Governance und Staking.'],
            ['Community', 'Abonnement', 'Kontakt', 'Community-Links und Newsletter-Anmeldung am Seitenende.']
        ]
    },
    22: {
        label: 'Produktstruktur', title: 'Struktur der Landingpage',
        intro: 'Die Blöcke führen vom Kennenlernen und Vertrauen zur Auswahl eines Tieres und zur Anfrage.',
        hint: 'Wählen Sie einen Block, um seine Rolle zu sehen',
        nodes: [
            ['Hero-Bereich', 'Name · Katze', 'Kennenlernen', 'Der Name des Tierheims hinter dem Katzenfoto und zwei Aussagen über Wärme und Sicherheit.'],
            ['Zahlen', 'Icons', 'Vertrauen', 'Die Zahlen des Tierheims als Icons belegen, dass man sich hier um Katzen kümmert.'],
            ['Katzen', 'Karten', 'Auswahl', 'Karten mit Fotos und Buttons, Link zu allen Tieren.'],
            ['Landingpage', 'Weg des Besuchers', '', 'Führt zu einem von drei Zielen: ein Tier adoptieren, dem Tierheim helfen oder einfach Katzen anschauen.'],
            ['Alle Tiere', 'Katalog', 'Mehr erfahren', 'Die vollständige Liste der Katzen, die ein Zuhause suchen.'],
            ['Anfrage', 'Formular', 'Kontakt', 'Anfrageformular neben dem Porträt der Katze.'],
            ['Präsentation', 'PDF', 'Präsentation', 'Die wichtigsten Screens als PDF für die Präsentation beim Kunden.']
        ]
    },
    23: {
        label: 'Produktstruktur', title: 'Struktur der Landingpage',
        intro: 'Die Landingpage erklärt die Mechanik des Museums und führt den Urheber von der Idee bis zur Genehmigung durch die Experten.',
        hint: 'Wählen Sie einen Block, um seine Rolle zu sehen',
        nodes: [
            ['Hero-Bereich', 'Mechanik', 'Idee', 'Erklärt, wie alles funktioniert: Idee entwickeln, in die Whitelist hochladen, Portfolio anhängen und auf die Genehmigung warten.'],
            ['Fakten', 'Zahlen in Kästen', 'Vertrauen', 'Die wichtigsten Zahlen des Museums, durch Pfeile verbunden.'],
            ['Projekte', 'Museumsschilder', 'Auslage', 'Nummer, Daten, Urheber, verwendete Programme und Auktionspreis.'],
            ['Landingpage', 'Schwarz-Weiß-System', '', 'Hält den lauten Auftritt und einen einfachen Weg: das Museum kennenlernen, Projekte ansehen, eine Idee einreichen.'],
            ['Whitelist', 'Idee hochladen', 'Anfrage', 'Hier lädt der Urheber seine Idee hoch.'],
            ['Portfolio', 'Arbeiten des Urhebers', 'Bestätigung', 'Angehängte Arbeiten helfen den Experten, den Urheber einzuschätzen.'],
            ['Experten', 'Genehmigung', 'Lösung', 'Experten prüfen die Bewerbung und genehmigen das Projekt.']
        ]
    },
    15: {
        label: 'App-Struktur', title: 'Struktur von OKAK Market',
        intro: 'Der Startscreen bündelt alle Einstiege in den Katalog, und ein Kauf dauert höchstens zwei Schritte.',
        hint: 'Wählen Sie einen Screen, um seine Rolle zu sehen',
        nodes: [
            ['Suche', 'Filter-Chips', 'Anfrage', 'Suche und Filter-Chips über dem Banner für alle, die ein bestimmtes Produkt suchen.'],
            ['Kategorien', 'Icons', 'Katalog', 'Kategorien als Icons: Obst, Kräuter, Fisch, Fleisch, Getränke.'],
            ['Empfehlungen', 'Preis · „Kaufen“', 'Ideen', 'Karten mit Preis und „Kaufen“-Button direkt auf dem Startscreen.'],
            ['Startseite', 'Auslage', '', 'Bündelt alle Einstiege in den Katalog und ermöglicht den Kauf ohne unnötige Umwege.'],
            ['Produktkarte', 'Größe · Menge', 'Auswahl', 'Fotos, Größe und Menge, Beschreibung und „Wird oft zusammen gekauft“.'],
            ['Warenkorb', 'Kauf', 'Bezahlung', 'Der Button „Jetzt kaufen“ ist zusammen mit der Summe unten fixiert.'],
            ['Kundenkonto', 'Profil', 'Bestellungen', 'Persönliche Daten und Bestellungen des Käufers.']
        ]
    },
    17: {
        label: 'App-Struktur', title: 'Struktur der Solo Leveling App',
        intro: 'Das Onboarding führt ins Spiel ein, der Startscreen vergibt die Tagesaufgabe, und die Belohnungen schließen den Kreislauf.',
        hint: 'Wählen Sie einen Screen, um seine Rolle zu sehen',
        nodes: [
            ['Splashscreen', 'Begrüßung', 'Herausforderung', 'Intro und die Herausforderung „Bist du bereit? Es gibt kein Zurück!“'],
            ['Onboarding', 'Regeln', 'Start', 'Erklärt die Regeln vor der ersten Aufgabe.'],
            ['Status', 'Level · Attribute', 'Fortschritt', 'Charakterlevel und Wachstum der Attribute.'],
            ['Startscreen', 'Level · Tagesaufgabe', '', 'Zeigt das Level und die tägliche Aufgabe – den Einstieg in jeden Tag.'],
            ['Aufgabe des Tages', 'Übungen', 'Annehmen', 'Liste der Übungen mit Fortschritt und den Buttons „Annehmen“ und „Ablehnen“.'],
            ['Shop', 'Preise', 'Währung', 'Die Währung aus den Aufgaben wird gegen Preise eingetauscht.'],
            ['Tore', 'Doppelte EP', 'Bonus', 'Manchmal öffnen sich Tore, die die Erfahrungspunkte verdoppeln.']
        ]
    },
    27: {
        label: 'App-Struktur', title: 'Struktur von FirstPower',
        intro: 'Der Startscreen bündelt Aktivität, Schlaf und Ernährung, die Tab-Bar führt zu den übrigen Bereichen.',
        hint: 'Wählen Sie einen Screen, um seine Rolle zu sehen',
        nodes: [
            ['Onboarding', 'Funktionen', 'Kennenlernen', 'Erklärt kurz, was die App kann.'],
            ['Registrierung', 'Login · Konto', 'Zugang', 'Login und Kontoerstellung über wenige Screens.'],
            ['Fragebogen', 'Profil', 'Ziele', 'Profilfragebogen zur Auswahl passender Programme.'],
            ['Startseite', 'Aktivität · Wasser · Schlaf', '', 'Aktivität, Wasser, Kalorien, Wochenfortschritt, Schlaf und letzte Workouts.'],
            ['Training', 'Video', 'Programme', 'Workouts mit Videos und Erklärungen, Lieblingsgeräte lassen sich markieren.'],
            ['Schlaf', 'Wecker', 'Rhythmus', 'Schlafmodus mit Wecker.'],
            ['Ernährung', 'Plan', 'Speiseplan', 'Ernährungsplan.'],
            ['Fotobericht', 'Vergleich', 'Fortschritt', 'Fotos zum Vergleich der Fortschritte.']
        ],
        top: [0, 1, 2], core: 3, bottom: [4, 5, 6, 7]
    }
};

for (const id in architectures) if (projects[id]) projects[id].arch = architectures[id];
