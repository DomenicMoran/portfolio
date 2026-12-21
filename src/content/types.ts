/**
 * Gemeinsame Form beider Sprachfassungen.
 *
 * Ein Typ statt zweier Dateien, die auseinanderlaufen: Fehlt in `en.ts` ein
 * Feld, das `de.ts` hat, schlägt der Typecheck fehl. Eine Übersetzung kann
 * damit nicht stillschweigend unvollständig werden.
 */

export type Shot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  label?: string;
  variant?: "browser" | "phone" | "screen";
};

type DisclosureCopy = {
  teaser: string;
  expand: string;
  hide: string;
};

export type CaseStudy = {
  id: string;
  index: string;
  name: string;
  tagline: string;
  year: string;
  role: string;
  statusLabel: string;
  accent: "acid";
  problem: string;
  solution: string;
  hardPart: { title: string; body: string };
  highlights: readonly string[];
  stack: readonly { group: string; items: readonly string[] }[];
  metrics: readonly { value: string; label: string }[];
  links: readonly {
    label: string;
    href: string;
    kind: "live" | "store" | "code" | "social";
  }[];
  architecture: string;
  automation?: {
    title: string;
    lede: string;
    groups: readonly { title: string; items: readonly string[] }[];
  };
  shots?: readonly Shot[];
  keinScreenshot?: string;
  /**
   * Gesetzt an allem, was gebaut, aber noch nicht ausgeliefert ist.
   *
   * Die Seite argumentiert damit, dass jede Zusage nachprüfbar ist, und das
   * Kurzprofil ist das Blatt, das weitergereicht wird: Dort stehen die
   * Systeme in Produktion, und der Platz reicht für genau diese sieben
   * (`OnePager.tsx` nennt die gemessenen sieben Pixel Rest). Ein System ohne
   * Adresse und ohne Ladeneintrag gehört nicht in dieselbe Liste wie eines,
   * das jemand aufrufen kann. Auf der Seite steht es trotzdem, mit dem Stand
   * im Kopf der Fallstudie und ohne einen Verweis, der ins Leere führte.
   */
  nochNichtAusgeliefert?: true;
  /**
   * Die Fachartikel, die aus genau diesem System stammen, als Adressteil,
   * je Sprachfassung.
   *
   * Sechs der sieben Artikel handeln von einem Fehler in einem dieser Systeme,
   * und die Fallstudie verwies auf keinen davon: Gezählt an der
   * ausgelieferten Seite gab es aus dem Fallstudien-Bereich null Verweise in
   * den Artikelbereich. Wer wissen will, wie tief das geht, musste erst
   * weiterscrollen und dann raten, welcher Artikel zu welchem System gehört.
   */
  articles?: readonly string[];
  /** Gesetzt in `bereiteFallstudienVor`: alles außer den fünf fertigen Produkten. */
  prototyp?: boolean;
  /** Teaser und Knopftext für die eingeklappte Fallstudie auf der Startseite. */
  disclosure?: DisclosureCopy;
};

export type Content = {
  lang: "de" | "en";

  site: {
    url: string;
    name: string;
    role: string;
    location: string;
    email: string;
    /**
     * Vorbelegter Betreff jeder Mail von dieser Seite.
     *
     * Ohne ihn oeffnet sich ein leeres Fenster. Mit ihm steht die Herkunft
     * schon drin, bevor jemand tippt, aenderbar wie jeder Betreff.
     */
    mailSubject: string;
    availability: {
      label: string;
      /** Wo gearbeitet wird. */
      detail: string;
      /** Ab wann, die erste Rückfrage jedes Recruiters. */
      entry: string;
      /** In welchen Sprachen. */
      languages: string;
      /**
       * Die Gehaltsspanne, einmal für Faktenkachel und Kurzprofil.
       *
       * Sie stand nur in den Recruiter-Fakten und damit nur auf der Seite.
       * Das Kurzprofil ist aber das Blatt, das weitergereicht wird, und es
       * nennt Rolle, Ort, Eintritt und Sprachen, alles außer der Zahl, nach
       * der als nächstes gefragt wird.
       */
      salary: string;
    };
    meta: { title: string; description: string };
    /** Ein Satz auf der Social-Vorschaukarte, je Sprache eigener Text. */
    ogTagline: string;
  };

  nav: readonly { label: string; href: string }[];
  navContact: string;
  skipToContent: string;

  /**
   * Beschriftungen, die nur Screenreader und Tastaturnutzer erreichen.
   *
   * Sie standen vorher fest verdrahtet auf Deutsch in den Komponenten. Auf
   * der englischen Fassung las ein Screenreader damit deutsche Ansagen vor.
   */
  a11y: {
    toTop: string;
    mainNav: string;
    footerNav: string;
    /**
     * Name des Rückwegs auf den Rechtsseiten.
     *
     * Nicht „Hauptnavigation“: Dort steht ein einziger Verweis zurück auf die
     * Startseite, und zwei Landmarken desselben Namens auf einer Webseite
     * helfen niemandem, der die Landmarkenliste benutzt.
     */
    legalNav: string;
    /** Name der Bedienleiste über dem Kurzprofil. */
    onepagerNav: string;
    openMenu: string;
    closeMenu: string;
    commandPalette: string;
    currentSection: string;
    /** Titel des Verweises auf llms.txt im Dokumentkopf. */
    llmsTitel: string;
    /** Titel des humans.txt-Verweises. Die Datei ist deutsch. */
    humansTitel: string;
    replay: string;
    /** Bedienung der Bildstrecke in den Fallstudien. */
    shots: { label: string; vor: string; zurueck: string; von: string };
  };

  /** Beschriftungen der Befehlspalette. */
  palette: {
    title: string;
    searchLabel: string;
    placeholder: string;
    empty: string;
    /**
     * Die Zahl der Treffer, für die Ansage beim Tippen.
     *
     * Die Liste filtert live von 23 Einträgen auf einen. Wer sie sieht, merkt
     * das sofort; wer sie sich vorlesen lässt, hörte nichts, das
     * Combobox-Muster sagt nur die aktive Option an, und bei null Treffern
     * gibt es keine.
     *
     * Als Zeichenkette mit `{n}` und nicht als Funktion: Die Palette ist eine
     * Client-Komponente, und eine Funktion lässt sich nicht dorthin reichen:
     * der Bau bricht mit „Functions cannot be passed directly to Client
     * Components" ab. Dieselbe Form wie bei `demoSalati.gap`.
     *
     * Die Zahl steht hinten, damit keine zweite Fassung für den Singular nötig
     * ist: „1 results" wäre falsch, „Results: 1“ ist es nicht.
     */
    results: string;
    jump: string;
    /**
     * Die Taste neben dem `K`, wenn kein Apple-Gerät davorsitzt.
     *
     * Das ⌘-Zeichen stand dort für alle, auch auf Windows und Linux, wo es
     * auf keiner Tastatur liegt. Der Griff ist dort `Strg` beziehungsweise
     * `Ctrl`, und weil beides schon immer funktionierte, fehlte nur das
     * Wort. Für Apple bleibt das Zeichen; die Umschaltung macht
     * `useApplePlatform`.
     */
    modifier: string;
    pdf: { label: string; hint: string };
    onepagerWeb: { label: string; hint: string };
    mail: string;
    github: string;
    linkedin: string;
  };

  hero: {
    eyebrow: string;
    headline: readonly { text: string; accent?: boolean }[];
    lede: string;
    ctaPrimary: { label: string; href: string };
    ctaSecondary: { label: string; href: string };
    /**
     * Ein Satz unter den Knöpfen, der auf die zwei Vorführungen zeigt.
     *
     * Beide stecken in ihrer Fallstudie, also weit unten. Wer den Kopf liest
     * und weiterzieht, erfährt sonst nie, dass hier etwas zum Anfassen steht.
     */
    tryIt: { before: string; label: string; href: string; after: string };
    proof: readonly { value: string; label: string }[];
  };

  /**
   * Der Produkt-Einstieg unter dem Kopf: eigene Systeme mit dem Kaufpfad.
   * MFC ist das Produkt, das heute gekauft werden kann, die
   * Pro-Apps liegen in beiden Läden zur Prüfung. Der Verweis
   * unten führt zur vollständigen Übersicht, dem Fallstudien-Abschnitt.
   */
  produkte: {
    eyebrow: string;
    title: string;
    lede: string;
    fertigTitel: string;
    /** CTA auf den fünf fertigen Produktkarten (DE/EN getrennt). */
    liveCta: string;
    /** Kennzeichnung statt Live-Verweis für ein abgeschlossenes Produkt ohne Adresse. */
    abgeschlossenCta: string;
    /** Die fünf ausgelieferten Systeme, Reihenfolge verbindlich. */
    fertig: readonly {
      name: string;
      beschreibung: string;
      /** Fehlt bei abgeschlossenen Produkten: kein Verweis auf eine pausierte Seite. */
      href?: string;
      detailHref: string;
    }[];
    prototypTitel: string;
    prototypBadge: string;
    prototypLede: string;
    mfc: {
      name: string;
      beschreibung: string;
      preis: string;
      kaufen: string;
      href: string;
    };
    proAppsTitel: string;
    proAppsLede: string;
    proApps: readonly { name: string; beschreibung: string; href: string }[];
    uebersicht: { label: string; href: string };
    disclosure: DisclosureCopy;
  };

  work: {
    eyebrow: string;
    title: string;
    lede: string;
    tabs: {
      highlights: string;
      automation: string;
      architecture: string;
      stack: string;
    };
    labels: {
      problem: string;
      solution: string;
      hardPart: string;
      readOn: string;
    };
    /**
     * Die eingeklappten Projekte hinter den drei ausführlichen Fallstudien.
     *
     * Dreizehn volle Fallstudien auf einmal sind eine halbe Stunde Lesezeit,
     * siehe die Startseite vor dieser Änderung. Drei stehen ausführlich, der
     * Rest kompakt hinter einem Umschalter, analog zu `Writing.tsx`.
     */
    more: {
      title: string;
      show: string;
      hide: string;
    };
    /**
     * Überschrift über den zwei Vorführungen, deren Fallstudie eingeklappt ist.
     *
     * NOURI und Dartile tragen je eine Rechen-Vorführung (Tagesbilanz,
     * Checkout-Tafel), die der Vorspann ausdrücklich verspricht: „Drei von
     * über zehn Systemen ... rechnen hier im Browser mit". Beide Fallstudien
     * stehen jetzt hinter dem Umschalter, die Vorführungen bleiben trotzdem
     * ohne Klick erreichbar, sonst hielte die Seite ihr eigenes Versprechen
     * nicht mehr ein.
     */
    demosTitle: string;
    prototypBadge: string;
    disclosure: {
      hide: string;
    };
  };

  caseStudies: readonly CaseStudy[];

  publikation: {
    eyebrow: string;
    title: string;
    lede: string;
    labels: {
      author: string;
      isbn: string;
      publisher: string;
      format: string;
      published: string;
      printPrice: string;
      ebookPrice: string;
      bod: string;
      amazon: string;
      ebook: string;
      ebookSoon: string;
      authorSite: string;
    };
    disclosure: DisclosureCopy;
    book: {
      title: string;
      author: string;
      isbn: string;
      publisher: string;
      format: string;
      formatLine: string;
      pages: number;
      published: string;
      publishedLabel: string;
      pricePrint: string;
      priceEbook: string;
      coverSrc: string;
      coverAlt: string;
      summary: string;
      links: {
        bodPrint?: string;
        amazonPrint?: string;
        ebook?: string;
        authorPage?: string;
      };
    };
  };

  /**
   * Was gerade entsteht und noch keine Fallstudie trägt.
   *
   * Drei Repositories, in denen bisher der Arbeitsbereich, ein gemeinsamer
   * Kern und die Prüfläufe stehen. Eine Fallstudie mit Merkmalen,
   * Architekturbild und Kennzahlen wäre an dieser Stelle erfunden: Es gibt
   * die Rechenlogik noch nicht, die sie beschreiben würde. Sie ganz
   * wegzulassen wäre die andere Hälfte derselben Unehrlichkeit, weil die
   * Namen bereits als Marke und Repository existieren.
   *
   * Also drei Zeilen mit dem, was da ist, und ohne alles, was noch nicht da
   * ist: kein Verweis, keine Zahl, kein Bild.
   */
  werkbank: {
    title: string;
    lede: string;
    items: readonly { name: string; body: string; stand: string }[];
  };

  about: {
    eyebrow: string;
    portrait: string;
    /**
     * Dieselbe Aufnahme auf hellem Grund, für Papier.
     *
     * Am Bildschirm steht die Seite auf fast Schwarz, und ein Porträt mit
     * heller Wand ist darin die einzige helle Fläche weit und breit, es
     * sieht aufgeklebt aus. Gedruckt ist es genau umgekehrt.
     */
    portraitPrint: string;
    title: string;
    paragraphs: readonly string[];
    stats: readonly { value: string; label: string; note: string }[];
    statsHinweis: string;
    timelineLabel: string;
    timeline: readonly {
      period: string;
      title: string;
      org: string;
      body: string;
      current: boolean;
    }[];
    openSource: {
      label: string;
      lede: string;
      items: readonly {
        name: string;
        href: string;
        body: string;
        meta: string;
      }[];
    };
    certificates: {
      label: string;
      /**
       * `href` ist der Prüf-Link des Ausstellers. Coursera und Udemy vergeben
       * je Zertifikat eine öffentliche Bestätigungsseite; die gehört hierhin,
       * nicht eine hochgeladene Datei. Eine Datei kann jeder bauen, die
       * Bestätigungsseite des Ausstellers nicht.
       *
       * `date` ist das Ausstellungsdatum als ISO-Wert und wird lokalisiert
       * ausgegeben. Fehlt ein `href`, bleibt der Eintrag reiner Text und sieht
       * bewusst nicht wie ein Link aus.
       */
      note?: string;
      /** Verweis auf die hinterlegten Dateien, wenn es welche gibt. */
      noteHref?: { label: string; href: string };
      groups: readonly {
        issuer: string;
        items: readonly { name: string; href?: string; date?: string }[];
      }[];
    };
    disclosure: {
      bio: DisclosureCopy;
      certificates: DisclosureCopy;
      openSource: DisclosureCopy;
    };
  };

  workflow: {
    eyebrow: string;
    title: string;
    lede: string;
    principles: readonly {
      n: string;
      title: string;
      body: string;
      artifacts: readonly string[];
    }[];
    demo: {
      label: string;
      note: string;
      lines: readonly { kind: string; text: string }[];
    };
    disclosure: {
      principleHide: string;
    };
    speed: {
      eyebrow: string;
      title: string;
      lede: string;
      /**
       * Drei gezählte Werte, keine Balken.
       *
       * Vorher standen hier zwei Balken ohne Skala und ohne Zahl, überschrieben
       * mit „relative Darstellung, kein Benchmark". Auf einer Seite, deren
       * Kernaussage Belegbarkeit ist, war das der schwächste Punkt: ein
       * Diagramm, das aussieht wie Daten und keine sind.
       */
      facts: readonly { value: string; label: string; note: string }[];
      note: string;
    };
  };

  skills: {
    eyebrow: string;
    title: string;
    lede: string;
    disclosure: DisclosureCopy;
    domains: readonly {
      id: string;
      title: string;
      summary: string;
      skills: readonly { name: string; evidence: string }[];
    }[];
  };

  recruiter: {
    eyebrow: string;
    title: string;
    lede: string;
    facts: readonly { label: string; value: string }[];
    /**
     * Je Behauptung ein Beleg, den man anklicken kann.
     *
     * Der Abschnitt ist eine Landeadresse: Die Kopfleiste, die 404-Seite und
     * jeder geteilte Verweis auf `#hire` setzen jemanden mitten hinein. Von
     * dort führte kein Weg in die Fallstudien oder Artikel, gezählt an der
     * ausgelieferten Seite: vier Verweise, alle nach draußen (PDF, Mail,
     * LinkedIn, GitHub). Wer die Behauptung prüfen wollte, musste hochscrollen
     * und raten.
     *
     * `proof` ist die Adresse, `proofLabel` das, was dort steht.
     */
    strengths: readonly {
      title: string;
      body: string;
      proof?: string;
      proofLabel?: string;
    }[];
    cta: {
      pdf: { label: string; href: string };
      /** Dieselbe Kurzfassung als Seite, für alle, die lieber lesen als laden. */
      web: { label: string; href: string };
      mail: { label: string };
      /** Der Knopf, der die Adresse in die Zwischenablage legt. */
      copy: { label: string; done: string; failed: string };
    };
  };

  contact: {
    eyebrow: string;
    title: string;
    lede: string;
    hinweis: string;
    copy: string;
    copied: string;
    checkliste: { titel: string; punkte: readonly string[] };
    fakten: readonly { label: string; wert: string }[];
  };

  footer: {
    legalNote: string;
    impressum: string;
    datenschutz: string;
    /** Spaltenüberschriften. Ohne sie ist die Fußzeile eine Linksammlung. */
    navLabel: string;
    contactLabel: string;
    legalLabel: string;
    onepager: string;
    sourceLabel: string;
    sourceHref: string;
    /**
     * Herkunftszeile, die nur im Ausdruck erscheint.
     *
     * Ein ausgedrucktes Blatt verliert die Adresszeile des Browsers und damit
     * jeden Hinweis darauf, woher es stammt und wie alt es ist. Auf einer
     * Seite, deren Argument „jede Zahl ist belegt“ lautet, gehört beides
     * aufs Papier.
     */
    printNote: string;
  };

  /**
   * Die Vorführung der Gebetszeit-Rechnung aus Salati.
   *
   * Vier Systeme in Produktion, alle privat. Wer die Seite liest, kann bis
   * dahin nichts davon anfassen. Dies ist der eine Teil, der sich herauslösen
   * und im Browser rechnen lässt, mit derselben Bibliothek und denselben
   * Voreinstellungen wie in der ausgelieferten App.
   */
  demoSalati: {
    title: string;
    lede: string;
    /** Name der Ortswahl für Vorleseprogramme. */
    placeLabel: string;
    /** Die sechs Zeiten des Tages, in der Sprache der Fassung. */
    prayers: {
      fajr: string;
      sunrise: string;
      dhuhr: string;
      asr: string;
      maghrib: string;
      isha: string;
    };
    /** Beschriftung vor dem nächsten anstehenden Gebet. */
    next: string;
    /** Steht, wenn für heute alle Zeiten vorbei sind. */
    dayDone: string;
    /** Steht statt einer Zeit, wenn die Rechnung nicht zustande kam. */
    failed: string;
    /** Name der Regelwahl für Vorleseprogramme. */
    ruleLabel: string;
    /** Die vier Regeln für hohe Breiten, in der Reihenfolge der Schaltflächen. */
    rules: { auto: string; angle: string; seventh: string; middle: string };
    /**
     * Welche Regel hinter „wie in der App" am gewählten Ort steckt. `{regel}`
     * wird ersetzt.
     *
     * Ohne diesen Satz sind zwei der vier Schaltflächen für den Betrachter
     * ununterscheidbar: Über 48° ist „wie in der App" dieselbe Rechnung wie
     * „winkelbasiert", darunter greift keine der Ausweichregeln. Gemessen in
     * Tromsø, Berlin und Kairo liefern die beiden überall dieselben Zeiten,
     * und wer zwischen ihnen wechselt, sieht nichts geschehen.
     */
    autoIst: string;
    /** Beschriftung des Tagesreglers. */
    dayLabel: string;
    /** Vor der Spanne zwischen der frühesten und spätesten Regel. */
    spread: string;
    /** Wie viele Tage im Jahr ohne Ergebnis bleiben. `{n}` wird ersetzt. */
    gap: string;
    /** Was die durchgezogene und was die gestrichelte Linie bedeutet. */
    legend: { active: string; others: string };
    /** Vor der gemessenen Rechenzeit. `{ms}` wird ersetzt. */
    speed: string;
    /** Markierung des heutigen Tages im Band. */
    today: string;
    /** Woher die Rechnung stammt und was sie nicht tut. */
    note: string;
    /** Der Befund hinter der Regelwahl, in wenigen Sätzen. */
    hardPart: string;
  };

  /**
   * Die Tagesrechnung aus NOURI.
   *
   * Zwölf Gerichte aus dem Katalog des Produktivrepos, mit den Werten, die
   * dort je Portion hinterlegt sind. Das Tagesziel setzt der Besucher: In der
   * App hängt es am Profil, und ein hier erfundenes wäre die einzige Zahl auf
   * dieser Seite ohne Beleg.
   */
  demoNouri: {
    title: string;
    lede: string;
    /** Name der Gerichteauswahl für Vorleseprogramme. */
    mealsLabel: string;
    units: {
      kcal: string;
      protein: string;
      carbs: string;
      fat: string;
      fiber: string;
    };
    /** Beschriftung des Kalorienreglers. */
    targetLabel: string;
    /** Der Knopf, der den Tag zusammenstellt. */
    solve: string;
    /** Was der Lauf geprüft hat. `{n}` und `{ms}` werden ersetzt. */
    solveNote: string;
    /** Steht, wenn keine Zusammenstellung unter das Ziel passt. */
    noFit: string;
    /** Wie weit die Zusammenstellung unter dem Ziel bleibt. `{n}` wird ersetzt. */
    below: string;
    /** Beschriftung der Punktwolke für Vorleseprogramme. */
    fieldLabel: string;
    /** Die drei Achsen- und Legendenwörter der Punktwolke. */
    field: {
      x: string;
      y: string;
      best: string;
      chosen: string;
      target: string;
    };
    note: string;
  };

  /**
   * Die Checkout-Tafel aus Dartile.
   *
   * Die dritte Vorführung und die einzige, deren Rechenkern öffentlich liegt:
   * Die Kachel lädt `darts-checkout` von npm, dasselbe Paket, das in der App
   * rechnet. Was hier steht, lässt sich damit nicht nur nachlesen, sondern
   * nachinstallieren.
   */
  demoDartile: {
    title: string;
    lede: string;
    /** Name des Reglers für den Restwert. */
    restLabel: string;
    /** Name der Modus-Wahl für Vorleseprogramme. */
    outLabel: string;
    /** Die drei Aus-Modi, in der Reihenfolge der Schaltflächen. */
    outs: { doppel: string; master: string; gerade: string };
    /** Überschrift über dem vorgeschlagenen Weg. */
    best: string;
    /** Überschrift über den gleich langen Alternativen. */
    alternatives: string;
    /** Steht, wenn der Rest mit drei Pfeilen nicht zu schaffen ist. */
    noWay: string;
    /** Die sieben Bogey-Zahlen im Fließtext. `{liste}` wird ersetzt. */
    bogey: string;
    /** Wie viele Wege geprüft wurden und wie lange es dauerte. */
    speed: string;
    /**
     * Dasselbe ohne die Dauer, für den ersten Aufbau.
     *
     * Die Kachel wird auch auf dem Server gerendert, und `performance.now()`
     * liefert dort eine andere Zahl als im Browser: gemessen ein React-Fehler
     * 418 auf `/` und `/en`. Die Anzahl der Wege ist auf beiden Seiten
     * dieselbe, die Dauer nicht, also fehlt sie bis zur ersten Bedienung.
     */
    speedOhneZeit: string;
    /** Name des Bandes über den ganzen Wertebereich. */
    fieldLabel: string;
    /** Die vier Fälle, die das Band einfärbt. */
    legend: {
      eins: string;
      zwei: string;
      drei: string;
      keiner: string;
    };
    /** Woher die Rechnung stammt und was sie nicht tut. */
    note: string;
  };

  /**
   * Die Beschriftungen des Kurzprofils.
   *
   * Bis eben stand der One-Pager nur auf Deutsch, und die englische Fußzeile
   * verlinkte trotzdem darauf: Wer „One-pager as PDF" anklickte, bekam ein
   * deutsches Dokument, ausgerechnet das Blatt, das weitergereicht wird.
   */
  onepager: {
    /** Seitentitel und Beschreibung für die Metadaten. */
    title: string;
    description: string;
    /** Der Absatz unter dem Namen. `{commits}` wird durch die Untergrenze ersetzt. */
    positioning: string;
    projects: string;
    focus: string;
    path: string;
    /** Ein Satz unter dem Werdegang. */
    pathNote: string;
    /**
     * Überschrift der Zeile mit den veröffentlichten Paketen.
     *
     * Auf dem Blatt stehen vier Produktivsysteme, und alle vier sind privat:
     * Kundendaten und lizenzierte Inhalte. Wer das Blatt liest und prüfen
     * will, kann genau nichts davon öffnen. Die vier Pakete sind der Teil,
     * der offen liegt, mit Tests, CI und Lizenz.
     */
    openSource: string;
    /** Der Nachsatz dazu, ohne die Namen: die kommen aus dem Inhalt. */
    openSourceNote: string;
    /** Fußzeile des Blattes. */
    fullCaseStudies: string;
    asOf: string;
    back: string;
    /** Leiste über dem Blatt, nur am Bildschirm. */
    printHint: string;
    printButton: string;
    /** Präfix vor einer abgerundeten Zahl: „über 4.000" / „over 4,000". */
    atLeast: string;
  };

  notFound: {
    eyebrow: string;
    title: string;
    body: string;
    onward: string;
    home: string;
    report: string;
    /**
     * Der Betreff der Meldung über einen toten Verweis.
     *
     * Nicht `site.mailSubject`: Der lautet „Anfrage über domenicmoran.de“ und
     * ist für den gedacht, der wegen einer Stelle schreibt. Wer hier schreibt,
     * meldet einen Fehler, und die Meldung soll im Postfach als solche
     * ankommen, ohne dass jemand sie erst öffnet.
     */
    reportSubject: string;
    /** Beschriftung der Adresse in der Meldung eines toten Verweises. */
    reportPath: string;
    /**
     * Der Hinweis für den, der in der anderen Sprache gekommen ist.
     *
     * Zusammengesetzt aus `title` und `home` stand dort „This page does not
     * exist. Home", zwei Fragmente, und der Verweis hieß „Home“. Als eigener
     * Satz sagt er, wohin er führt, und der Verweis trägt die Beschreibung
     * statt eines Worts.
     */
    otherLanguage: { text: string; link: string };
  };

  /** Verweist jeweils auf die andere Sprachfassung. */
  languageSwitch: { to: "de" | "en"; label: string; aria: string };
};

/** Links, die in beiden Fassungen identisch sind. */
export const SOCIALS = {
  github: "https://github.com/DomenicMoran" as string,
  linkedin: "https://www.linkedin.com/in/domenicmoran" as string,
};

export const TECH_TICKER = [
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Expo",
  "Postgres",
  "Supabase",
  "Stripe",
  "Node.js",
  "Fastify",
  "Playwright",
  "Docker",
  "Cloudflare",
  "Hetzner",
  "n8n",
  "Whisper",
  "Tailwind",
  "Turborepo",
  "Vitest",
] as const;
