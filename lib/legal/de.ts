import type { LegalDict } from "./types";

const de: LegalDict = {
  code: "de",
  label: "Deutsch",
  navPrivacy: "Datenschutzerklärung",
  navTerms: "AGB",
  back: "Zur Startseite",
  opTitle: "Anbieterangaben",
  opCompany: "Unternehmen",
  opCeo: "Vertretung",
  opBiz: "Handelsregisternummer",
  opContact: "Kontakt",
  opOfficer: "Datenschutzbeauftragter",
  companyValue: "The More Co., Ltd. (주식회사 더모아)",
  ceoValue: "Lee Woo Yeol",
  opContactValue: "24-Stunden-Formular oder lwy2016@naver.com",
  privacy: {
    eyebrow: "LEGAL · PRIVACY",
    title: "Datenschutzerklärung",
    lead: "{brand} erhebt nur die Daten, die für eine Bauanfrage nötig sind, und löscht sie nach Abschluss der Beratung ohne Verzögerung.",
    updated: "Gültig ab 13. Dezember 2026",
    sections: [
      {
        h: "1. Geltungsbereich",
        p: [
          "Diese Erklärung beschreibt, wie {brand} (piworks-studio.vercel.app, der „Dienst“), betrieben von The More Co., Ltd. (das „Unternehmen“), die Daten verarbeitet, die Sie über das rund um die Uhr verfügbare Anfrageformular senden.",
          "Wir halten uns an die geltenden Datenschutzgesetze und erheben nur, was für eine Beratung nötig ist. Ändert sich diese Erklärung, veröffentlichen wir die Änderung und ihr Inkrafttreten auf dieser Seite.",
        ],
      },
      {
        h: "2. Welche Daten wir erheben",
        p: ["Bei einer Anfrage erhalten wir:"],
        ul: [
          "Erforderlich — Ihr Name oder Firmenname",
          "Erforderlich — E-Mail oder Telefonnummer",
          "Erforderlich — Beschreibung der gewünschten App",
          "Erforderlich — das gewünschte Paket",
          "Optional — ob Sie einen Telefonanruf wünschen (nur wenn angekreuzt)",
          "Automatisch — Sprache und Ansichtsmodus",
        ],
        p2: [
          "Ihre IP-Adresse und Browserdaten können kurz in den Zugriffsprotokollen des Hosters erscheinen. Wir nutzen sie nur für den Betrieb des Dienstes und zur Missbrauchsabwehr.",
        ],
      },
      {
        h: "3. Zwecke",
        p: [
          "Wir nutzen Ihre Daten, um mit Angebot und Beratung zu antworten, Sie über den Zeitplan zu informieren und die Anfrage zu dokumentieren.",
          "Wir nutzen sie nicht für Werbung oder Marketing und verwenden sie nicht für andere Zwecke.",
        ],
      },
      {
        h: "4. Speicherdauer",
        p: [
          "Wir löschen Ihre Daten ohne Verzögerung, wenn die Beratung endet oder Sie es verlangen. Auch bei längeren Projekten löschen wir sie, sobald sie nicht mehr benötigt werden.",
          "Anfragen werden privat (private) in Vercel Blob gespeichert; Daten auf dem Übertragungsweg sind per HTTPS verschlüsselt. Beim Löschen werden die gespeicherten Dateien entfernt.",
        ],
      },
      {
        h: "5. Weitergabe an Dritte",
        p: [
          "Wir geben Ihre personenbezogenen Daten nicht an Dritte weiter und verkaufen sie nicht. Ausnahme ist allein eine rechtmäßige Anfrage von Behörden nach geltendem Recht.",
        ],
      },
      {
        h: "6. Auftragsverarbeiter und Drittlandtransfer",
        p: ["Für den Dienst setzen wir folgenden Anbieter ein."],
        ul: [
          "Vercel Inc. — Webhosting und Speicherung der Anfragen / Land: USA / Daten: Inhalt der Anfrage / Methode: HTTPS-Übertragung / Dauer: wie oben",
        ],
        p2: ["Ändert sich der Anbieter, kündigen wir es in dieser Erklärung an."],
      },
      {
        h: "7. Ihre Rechte",
        p: [
          "Sie können jederzeit Auskunft, Berichtigung, Löschung oder die Einschränkung der Verarbeitung Ihrer Daten verlangen.",
          "Senden Sie die Anfrage über das Formular oder die E-Mail unten; wir prüfen sie und handeln ohne Verzögerung.",
        ],
      },
      {
        h: "8. Cookies und Browserspeicher",
        p: [
          "Wir verwenden keine Werbe- oder Tracking-Cookies. Nur die gewählte Sprache wird im Browserspeicher (localStorage) gespeichert und nie an den Server gesendet.",
        ],
      },
      {
        h: "9. Pi-Anmeldung und Zahlungen",
        piOnly: true,
        p: [
          "Melden Sie sich im Pi Browser mit Pi an, sehen wir nur Ihren Pi-Benutzernamen. Wir fragen niemals die Wallet-Passphrase (24 Wörter) oder den privaten Schlüssel ab und speichern sie nicht.",
          "Zahlungen für zusätzliche Überarbeitungen verarbeitet Pi Network. Kartennummern oder Wallet-Geheimnisse erhalten wir nie.",
        ],
      },
      {
        h: "10. Sicherheit und Kinder",
        p: [
          "Wir schützen Ihre Daten durchgehend mit HTTPS-Verschlüsselung, privater Speicherung der Anfragen, minimalem Administratorzugriff und minimaler Aufbewahrung.",
          "Der Dienst richtet sich nicht an Kinder. Daten von Kindern unter 14 Jahren erheben wir nicht ohne Einwilligung der Erziehungsberechtigten und löschen sie, sobald wir davon erfahren.",
        ],
      },
    ],
  },
  terms: {
    eyebrow: "LEGAL · TERMS",
    title: "Allgemeine Geschäftsbedingungen",
    lead: "{brand} macht aus einer Idee eine Website, eine Web-App und eine Play-Store-App. Hier steht genau, wie die Arbeit läuft, was sie kostet und wem das Ergebnis gehört.",
    updated: "Gültig ab 13. Dezember 2026",
    sections: [
      {
        h: "1. Zweck und Begriffe",
        p: [
          "Diese Bedingungen regeln die Nutzung von {brand} (der „Dienst“), betrieben von The More Co., Ltd. (das „Unternehmen“), sowie Rechte und Pflichten von Unternehmen und Kunde.",
          "„Kunde“ ist, wer über den Dienst eine App anfragt oder in Auftrag gibt. „Lieferergebnis“ sind die App, Bildschirme, Code und Einstellungen, die das Unternehmen erstellt und übergibt.",
        ],
      },
      {
        h: "2. Leistungsumfang",
        p: ["Wir helfen bei Folgendem."],
        ul: [
          "Eine One-Page-Website, Landingpage oder eine maßgeschneiderte Web-App bauen",
          "Ihre Website in eine Handy-App umwandeln und bei Google Play veröffentlichen",
          "Eine App mit Planung, Design, Entwicklung und 12 Sprachen erstellen",
        ],
        ulPi: [
          "Pi-Anmeldung und Pi-Zahlungen in Ihre bestehende Website oder App einbauen",
          "Ihre Website in eine Handy-App umwandeln und bei Google Play veröffentlichen",
          "Eine App mit Planung, Design, Entwicklung und 12 Sprachen erstellen",
          "Unterstützung bei der Pi-App-Registrierung und der Store-Einreichung",
        ],
        p2: ["Beratung und Angebot sind kostenlos."],
      },
      {
        h: "3. Anfrage und Vertrag",
        p: [
          "Sie senden Ihre Anfrage über das 24-Stunden-Formular oder per E-Mail; wir prüfen sie und senden Angebot und Zeitplan.",
          "Der Vertrag entsteht, wenn Sie Angebot und Zeitplan annehmen und die Anzahlung leisten. Vor dem Start zeigen wir Ihnen die Bildschirmentwürfe.",
        ],
      },
      {
        h: "4. Preise und Zahlung",
        p: [
          "Die Paketpreise starten bei Einstieg ₩30,000~, Erstellung ₩99,000~ und Komplettpaket ₩250,000~. Auf einer normalen Website zahlen Sie in KRW oder USD; Endbetrag und Zeitplan werden in der Beratung bestätigt.",
        ],
        pPi: [
          "Die Paketpreise sind die Basisbeträge für Einstieg, Erstellung und Komplettpaket, zum aktuellen π-Kurs umgerechnet und nur in π angezeigt.",
          "In einer Pi-App zahlen Sie nur in Pi. Endbetrag und Zeitplan werden in der Beratung bestätigt; der π-Betrag ändert sich mit dem Kurs.",
        ],
      },
      {
        h: "5. Zwei enthaltene Überarbeitungen und zusätzliche Überarbeitungen",
        p: [
          "Jedes Paket enthält zwei Basis-Überarbeitungen. Eine Basis-Überarbeitung ist die Änderung von Text, Farben, Anordnung oder die Behebung eines Fehlers im vereinbarten Umfang.",
          "Danach werden zusätzliche Funktionen oder Bildschirmänderungen pro Stück berechnet. Eine zusätzliche Überarbeitung kostet ₩10,000.",
        ],
        pPi: [
          "Jedes Paket enthält zwei Basis-Überarbeitungen. Eine Basis-Überarbeitung ist die Änderung von Text, Farben, Anordnung oder die Behebung eines Fehlers im vereinbarten Umfang.",
          "Danach werden zusätzliche Funktionen oder Bildschirmänderungen pro Stück in π berechnet, aus dem Basisbetrag zum aktuellen Kurs umgerechnet.",
        ],
      },
      {
        h: "6. Ihre Mitwirkung",
        p: [
          "Sie stellen benötigte Materialien, Kontozugänge und Rückmeldungen rechtzeitig bereit. Verzögert sich eine Antwort, verschiebt sich der Zeitplan entsprechend.",
        ],
      },
      {
        h: "7. Eigentum an App und Konten",
        p: [
          "Website, Domain und Google-Play-Konto gehören Ihnen. Wir registrieren alles unter Ihrem Konto und übertragen Ihnen die Verwaltungsrechte.",
          "Den von uns geschriebenen Code dürfen Sie zum Betrieb des Lieferergebnisses frei nutzen. Open-Source-Bibliotheken behalten ihre eigenen Lizenzen.",
        ],
      },
      {
        h: "8. Unabhängiges Studio und Plattformprüfung",
        p: [
          "Das Unternehmen ist ein unabhängiges Studio und kein offizieller Partner einer Plattform. Google Play und weitere Namen sind Marken ihrer Inhaber; eine Verbindung behaupten wir nicht.",
          "Über die Store-Prüfung entscheidet die Plattform. Eine Zulassung oder Platzierung garantieren wir nicht.",
        ],
        pPi: [
          "Das Unternehmen ist ein unabhängiges Studio und kein offizieller Partner von Pi Network. Pi und Google Play sind Marken ihrer Inhaber; eine Verbindung behaupten wir nicht.",
          "Über Pi-App-Registrierung und Store-Prüfung entscheiden die Plattformen. Eine Zulassung oder Platzierung garantieren wir nicht.",
        ],
      },
      {
        h: "9. Zeitplan, Kündigung und Erstattung",
        p: [
          "Die Bauzeiten sind Einstieg am selben Tag–1 Tag, Erstellung 2–4 Tage und Komplettpaket 3–5 Tage (ohne Store-Prüfung). Änderungen der Plattformrichtlinien, Prüfverzögerungen oder Änderungen am Auftrag können sie verlängern; wir informieren vorab.",
          "Sie können jederzeit um Abbruch bitten. Storno und Erstattung folgen geltendem Recht und den bei der Anfrage genannten Bedingungen; bereits erbrachte Leistungen werden abgerechnet.",
        ],
      },
      {
        h: "10. Haftung und anwendbares Recht",
        p: [
          "Soweit nicht Vorsatz oder grobe Fahrlässigkeit vorliegt, haftet das Unternehmen nicht für mittelbare Schäden oder entgangenen Gewinn aus der Nutzung des Lieferergebnisses. Diese Bedingungen mindern keine gesetzlichen Rechte.",
          "Es gilt das Recht der Republik Korea. Streitigkeiten lösen wir durch gutes Einvernehmen; Änderungen veröffentlichen wir mit Datum auf dieser Seite. Kontakt über Formular oder E-Mail unten.",
        ],
      },
    ],
  },
};

export default de;
