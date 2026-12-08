// ============================================================
// Stringhe UI bilingui — tutto il testo "di interfaccia" vive qui.
// I contenuti lunghi (descrizioni pezzi, about) vivono nei content
// collections e nelle pagine.
// ============================================================

export const languages = { it: 'IT', en: 'EN' } as const;
export const defaultLang = 'it' as const;
export type Lang = keyof typeof ui;

export const ui = {
  it: {
    // Meta
    'site.title':
      'Double LayeR Prints — oggetti stampati in 3D, uno strato alla volta',
    'site.description':
      'Double LayeR Prints: oggetti stampati in 3D, progettati e realizzati da Tancredi e Rachele. Strato dopo strato.',

    // Nav
    'nav.works': 'Lavori',
    'nav.about': 'Chi siamo',
    'nav.contact': 'Contatti',
    'nav.openMenu': 'Apri il menu',
    'nav.closeMenu': 'Chiudi il menu',
    'nav.skip': 'Salta al contenuto',
    'nav.theme': 'Tema',
    'nav.themeDark': 'Attiva il tema scuro',
    'nav.themeLight': 'Attiva il tema chiaro',
    'nav.themeLang': 'Tema / Lingua',

    // Rail "piano di stampa"
    'rail.aria': 'Indice della pagina, per strati',
    'rail.intro': 'Intro',
    'rail.selected': 'Lavori selezionati',
    'rail.process': 'Come lavoriamo',
    'rail.duo': 'Due strati',
    'rail.talk': 'Parliamone',
    'rail.piece': 'Il pezzo',
    'rail.specs': 'Specifiche',
    'rail.about': 'Chi siamo',
    'rail.printers': 'Le stampanti',
    'rail.archive': 'Archivio stampe',
    'rail.pieces': 'I pezzi',

    // Home — hero
    'hero.tagline':
      'Siamo Tancredi e Rachele: due persone, due stampanti, un\u2019ossessione per gli oggetti fatti bene. Ogni pezzo che vedi qui è uscito strato dopo strato dal nostro laboratorio.',
    'hero.cta.works': 'Vedi i lavori',
    'hero.cta.contact': 'Scrivici',
    'hero.photoCaption': 'Il laboratorio: Kobra 3 e Kobra X',
    'hero.photoAlt':
      'Le due stampanti del laboratorio: una Anycubic Kobra 3 e una Anycubic Kobra X con le bobine di filamento',

    // Home — lavori selezionati
    'home.selected.title': 'Lavori selezionati',
    'home.selected.intro':
      'I pezzi di cui andiamo più fieri: figure, oggetti per la casa e piccole sculture. Ognuno è stampato, controllato e rifinito da noi.',
    'home.selected.all': 'Tutti i lavori',

    // Home — processo
    'process.title': 'Come lavoriamo',
    'process.1.title': 'Progettiamo',
    'process.1.text':
      'Ogni pezzo nasce da un modello 3D: lo disegniamo o lo adattiamo, poi lo prepariamo per lo slicing, curando orientamento, supporti e riempimento.',
    'process.2.title': 'Stampiamo',
    'process.2.text':
      'Le nostre due stampanti lavorano in parallelo. Per ogni oggetto scegliamo il filamento giusto tra PLA e PLA+.',
    'process.3.title': 'Rifiniamo',
    'process.3.text':
      'Rimuoviamo supporti, controlliamo le superfici e sistemiamo i dettagli a mano. Se un pezzo non ci convince, lo ristampiamo.',

    // Home — about teaser
    'home.about.title': 'Due strati, come noi',
    'home.about.text':
      'Double LayeR è il nostro modo di lavorare: la stampa 3D costruisce gli oggetti uno strato alla volta, e noi siamo in due a costruire questo progetto. Tancredi si occupa di modelli, firmware e slicer, Rachele sceglie colori e finiture.',
    'home.about.cta': 'La nostra storia',

    // Lavori
    'works.eyebrow': '; ARCHIVIO STAMPE / 0.12-0.28 MM',
    'works.title': 'I lavori',
    'works.intro':
      'Tutto ciò che è uscito dalle nostre stampanti e vale la pena mostrare. Filtra per origine e categoria, apri un pezzo per vedere foto e specifiche.',
    'works.filter.all': 'Tutte',
    'works.filter.allOrigins': 'Tutte le origini',
    'works.filter.originLabel': 'Filtra per origine',
    'works.filterLabel': 'Filtra per categoria',
    'works.empty': 'Nessun pezzo con questi filtri, per ora.',
    'works.count': 'pezzi',
    'works.count.one': 'pezzo',
    'works.fill.title': 'Non trovi quello che cerchi?',
    'works.fill.text':
      'Raccontaci l\u2019idea: la stampiamo su misura, strato dopo strato.',
    'works.fill.action': 'Parliamone',

    // Categorie
    'cat.figures': 'Figure',
    'cat.home': 'Casa',
    'cat.tools': 'Strumenti',
    'cat.art': 'Arte',

    // Origine
    'origin.original': 'Fatto da noi',
    'origin.remix': 'Remix',

    // Dettaglio pezzo
    'work.back': 'Tutti i lavori',
    'work.specs': 'Specifiche di stampa',
    'spec.material': 'Materiale',
    'spec.colors': 'Colori',
    'spec.height': 'Altezza',
    'spec.dimensions': 'Dimensioni',
    'spec.weight': 'Peso',
    'work.cta': 'Scrivici via email',
    'work.mailSubject': 'Info su "{title}"',
    'work.photoPlaceholder': 'Foto in arrivo — il pezzo esiste, la foto professionale no (ancora).',

    // Chi siamo
    'about.eyebrow': '; DUE STAMPANTI · DUE PERSONE',
    'about.title': 'Chi siamo',
    'about.printers.title': 'Le nostre stampanti',
    'about.cta': 'Vieni a vedere i pezzi',

    // Contatti
    'contact.eyebrow': '; CANALI DIRETTI / RISPOSTA 24H',
    'contact.title': 'Parliamone',
    'contact.intro':
      'Vuoi un pezzo che hai visto qui, un colore diverso, o hai un\u2019idea da stampare insieme? Scegli il canale che preferisci: rispondiamo sempre.',
    'contact.ig.desc': 'Dove pubblichiamo le foto dei pezzi appena usciti dal piatto. Scrivici in DM.',
    'contact.ig.action': 'Apri Instagram',
    'contact.email.desc': 'Per richieste più lunghe, file .stl o collaborazioni. Rispondiamo entro un giorno.',
    'contact.email.action': 'Scrivici una email',

    // Contatti — form
    'rail.write': 'Scrivici',
    'form.eyebrow': '; SCRIVI DA QUI',
    'form.title': 'Scrivici',
    'form.intro':
      'Compila il modulo: il messaggio ci arriva direttamente per email e rispondiamo entro un giorno.',
    'form.directNote': 'Preferisci un canale diretto? Qui sopra trovi Instagram e l\u2019email.',
    'form.labelType': '; RICHIESTA',
    'form.typePlaceholder': 'Scegli…',
    'form.typeRequired': 'Scegli una tipologia di richiesta.',
    'form.type.piece': 'Un pezzo visto sul sito',
    'form.type.idea': 'Un\u2019idea da stampare insieme',
    'form.type.collab': 'Collaborazione',
    'form.type.other': 'Altro',
    'form.labelEmail': '; EMAIL',
    'form.labelMessage': '; MESSAGGIO',
    'form.send': 'Invia il messaggio',
    'form.sending': 'In stampa…',
    'form.successTitle': '; PRINT COMPLETE',
    'form.successText': 'Messaggio inviato. Rispondiamo entro un giorno.',
    'form.errorTitle': '; LAYER SHIFTED',
    'form.errorText': 'L\u2019invio non è riuscito. Riprova tra poco, oppure scrivici direttamente:',
    'form.errorMailto': 'Scrivici via email',
    'form.mailSubject': 'Nuovo messaggio dal sito Double LayeR Prints',

    // Footer
    'footer.tagline': 'Oggetti stampati in 3D, uno strato alla volta.',
    'footer.menu': 'Menu',
    'footer.contacts': 'Contatti',
    'footer.colophonCode': '; PRINT COMPLETE',
    'footer.colophonCopy': '© 2026 Double LayeR Prints — stampato a 0,2 mm',

    // 404
    '404.title': 'Layer mancante',
    '404.text':
      'Questa pagina non esiste: è come uno strato saltato nella stampa. Torna alla home e riparti dal piano.',
    '404.cta': 'Torna alla home',
  },

  en: {
    'site.title':
      'Double LayeR Prints — 3D printed objects, one layer at a time',
    'site.description':
      'Double LayeR Prints: 3D printed objects, designed and made by Tancredi and Rachele. Layer by layer.',

    'nav.works': 'Works',
    'nav.about': 'About us',
    'nav.contact': 'Contact',
    'nav.openMenu': 'Open menu',
    'nav.closeMenu': 'Close menu',
    'nav.skip': 'Skip to content',
    'nav.theme': 'Theme',
    'nav.themeDark': 'Switch to dark theme',
    'nav.themeLight': 'Switch to light theme',
    'nav.themeLang': 'Theme / Language',

    'rail.aria': 'Page index, layer by layer',
    'rail.intro': 'Intro',
    'rail.selected': 'Selected works',
    'rail.process': 'How we work',
    'rail.duo': 'Two layers',
    'rail.talk': 'Let\u2019s talk',
    'rail.piece': 'The piece',
    'rail.specs': 'Print specs',
    'rail.about': 'About us',
    'rail.printers': 'Our printers',
    'rail.archive': 'Print archive',
    'rail.pieces': 'The pieces',

    'hero.tagline':
      'We are Tancredi and Rachele: two people, two printers, one obsession with well-made objects. Every piece you see here was built in our workshop, layer by layer.',
    'hero.cta.works': 'See the works',
    'hero.cta.contact': 'Get in touch',
    'hero.photoCaption': 'The workshop: Kobra 3 and Kobra X',
    'hero.photoAlt':
      'The two printers in the workshop: an Anycubic Kobra 3 and an Anycubic Kobra X with filament spools',

    'home.selected.title': 'Selected works',
    'home.selected.intro':
      'The pieces we are proudest of: figures, home objects and small sculptures. Each one is printed, checked and finished by us.',
    'home.selected.all': 'All works',

    'process.title': 'How we work',
    'process.1.title': 'We design',
    'process.1.text':
      'Every piece starts as a 3D model: we design or adapt it, then prepare it for slicing, taking care over orientation, supports and infill.',
    'process.2.title': 'We print',
    'process.2.text':
      'Our two printers work in parallel. For each object we pick the right filament between PLA and PLA+.',
    'process.3.title': 'We finish',
    'process.3.text':
      'We remove the supports, check the surfaces and fix the details by hand. If a piece doesn\u2019t satisfy us, we print it again.',

    'home.about.title': 'Two layers, like us',
    'home.about.text':
      'Double LayeR is how we work: 3D printing builds objects one layer at a time, and there are two of us building this project. Tancredi takes care of models, firmware and slicers, Rachele picks colors and finishes.',
    'home.about.cta': 'Our story',

    // Works
    'works.eyebrow': '; PRINT ARCHIVE / 0.12-0.28 MM',
    'works.title': 'The works',
    'works.intro':
      'Everything that came out of our printers and is worth showing. Filter by origin and category, open a piece for photos and specs.',
    'works.filter.all': 'All',
    'works.filter.allOrigins': 'All origins',
    'works.filter.originLabel': 'Filter by origin',
    'works.filterLabel': 'Filter by category',
    'works.empty': 'No pieces match these filters (yet).',
    'works.count': 'pieces',
    'works.count.one': 'piece',
    'works.fill.title': 'Can\u2019t find what you\u2019re looking for?',
    'works.fill.text':
      'Tell us your idea: we\u2019ll print it to order, layer by layer.',
    'works.fill.action': 'Let\u2019s talk',

    'cat.figures': 'Figures',
    'cat.home': 'Home',
    'cat.tools': 'Tools',
    'cat.art': 'Art',

    // Origin
    'origin.original': 'Made by us',
    'origin.remix': 'Remix',

    'work.back': 'All works',
    'work.specs': 'Print specs',
    'spec.material': 'Material',
    'spec.colors': 'Colors',
    'spec.height': 'Height',
    'spec.dimensions': 'Dimensions',
    'spec.weight': 'Weight',
    'work.cta': 'Email us',
    'work.mailSubject': 'About "{title}"',
    'work.photoPlaceholder': 'Photos coming soon — the piece exists, the professional photo does not (yet).',

    'about.eyebrow': '; TWO PRINTERS · TWO PEOPLE',
    'about.title': 'About us',
    'about.printers.title': 'Our printers',
    'about.cta': 'Come see the pieces',

    'contact.eyebrow': '; DIRECT CHANNELS / RESPONSE 24H',
    'contact.title': 'Let\u2019s talk',
    'contact.intro':
      'Want a piece you saw here, a different color, or have an idea to print together? Pick the channel you prefer: we always reply.',
    'contact.ig.desc': 'Where we post photos of pieces fresh off the build plate. DM us.',
    'contact.ig.action': 'Open Instagram',
    'contact.email.desc': 'For longer requests, .stl files or collaborations. We reply within a day.',
    'contact.email.action': 'Send us an email',

    // Contacts — form
    'rail.write': 'Write to us',
    'form.eyebrow': '; WRITE RIGHT HERE',
    'form.title': 'Write to us',
    'form.intro':
      'Fill in the form: the message lands straight in our inbox and we reply within a day.',
    'form.directNote': 'Prefer a direct channel? Instagram and email are right above.',
    'form.labelType': '; REQUEST',
    'form.typePlaceholder': 'Choose…',
    'form.typeRequired': 'Choose a request type.',
    'form.type.piece': 'A piece I saw on the site',
    'form.type.idea': 'An idea to print together',
    'form.type.collab': 'Collaboration',
    'form.type.other': 'Something else',
    'form.labelEmail': '; EMAIL',
    'form.labelMessage': '; MESSAGE',
    'form.send': 'Send the message',
    'form.sending': 'Printing…',
    'form.successTitle': '; PRINT COMPLETE',
    'form.successText': 'Message sent. We reply within a day.',
    'form.errorTitle': '; LAYER SHIFTED',
    'form.errorText': 'The message did not go through. Try again in a moment, or write to us directly:',
    'form.errorMailto': 'Email us instead',
    'form.mailSubject': 'New message from the Double LayeR Prints website',

    'footer.tagline': '3D printed objects, one layer at a time.',
    'footer.menu': 'Menu',
    'footer.contacts': 'Contact',
    'footer.colophonCode': '; PRINT COMPLETE',
    'footer.colophonCopy': '© 2026 Double LayeR Prints — printed at 0.2 mm',

    '404.title': 'Missing layer',
    '404.text':
      'This page doesn\u2019t exist: it\u2019s like a skipped layer in a print. Head back home and start again from the bed.',
    '404.cta': 'Back to home',
  },
} as const;

export type UIKey = keyof (typeof ui)['it'];
