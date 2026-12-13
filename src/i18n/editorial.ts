import type { Locale } from './index';

const copy = {
  en: {
    home: {
      eyebrow: 'Independent macOS studio',
      title: 'Small tools. Native to your Mac.',
      lead: '111iridescence publishes focused macOS utilities built with Rust and native Apple frameworks. The apps work with your files locally and are distributed through GitHub Releases.',
      browse: 'Browse applications',
      about: 'About the studio',
    },
    catalog: {
      eyebrow: 'Native macOS software',
      title: 'Applications',
      lead: 'Two native macOS utilities for reading documents and working with structured files, available through GitHub Releases.',
    },
    index: { app: 'Application', platform: 'Platform', release: 'Release', public: 'Public', universal: 'Universal' },
    discover: 'Discover',
    productPage: 'Product page',
    releaseNotes: 'Release notes',
    specs: ['Supported macOS', 'Architecture', 'File handling', 'Operation'],
    aboutLabels: ['01 / Background', '02 / Stack & craft', '03 / Transparency'],
    notFound: {
      title: 'Page not found',
      message: 'This address does not exist on 111iridescence.org. Return to the homepage or open one of the published applications.',
      home: 'Return home',
      nav: 'Return to the site',
    },
    apps: {
      'iridescence-pdf-reader': {
        category: 'Document workflows',
        summary: 'Read and annotate PDFs with local OCR.',
        heading: 'Application specification',
        intro: 'A native macOS PDF reader for technical reading, with document workspaces, tabs, annotations, and local OCR.',
        sections: [
          { id: 'workspaces', label: '01 / Workspaces', title: 'Document workspaces and tabs', body: 'Keep related PDFs together in folder-based workspaces and switch between documents in tabs. Page thumbnails stay visible beside the document.', image: 'tabs.png' },
          { id: 'analysis', label: '02 / Analysis', title: 'Annotations, inspector, and local OCR', body: 'Highlight text, add comments, and inspect document information. Apple Vision recognises text on scanned pages locally on your Mac.', image: 'annotations.png' },
          { id: 'search', label: '03 / Search', title: 'Find a passage in a PDF', body: 'Search the full text, skim result excerpts in the inspector, and jump to a match without losing sight of the document.', image: 'search.png' },
          { id: 'favorites', label: '04 / Library', title: 'Pin PDFs and workspaces', body: 'Keep important documents and folders at the top of the Library. Drag favourites into the order you want to see them.', image: 'favorites.png' },
        ],
      },
      quickpad: {
        category: 'Text & structured files',
        summary: 'Edit text and inspect Markdown, JSON, and CSV.',
        heading: 'Text & structured file inspector',
        intro: 'A lightweight native macOS text editor and inspector for Markdown, JSON, and CSV, designed to handle large files and preserve their encoding.',
        sections: [
          { id: 'inspectors', label: '01 / Inspection modes', title: 'Markdown, JSON, and CSV', body: 'Edit plain text, preview Markdown beside its source, inspect nested JSON, and browse CSV files in a table.', image: 'quickpad-json.png' },
          { id: 'markdown', label: '02 / Markdown', title: 'Preview Markdown as you write', body: 'Keep the rendered document beside the source to check headings, lists, and formatting as you edit.', image: 'quickpad-markdown.png' },
          { id: 'csv', label: '03 / CSV', title: 'Read CSV as a table', body: 'Open a delimited file in split view to compare its raw lines with rows and columns in the inspector.', image: 'quickpad-csv.png' },
        ],
        specLabel: '04 / Specifications',
        specTitle: 'Large files and encoding safety',
        fileHandling: 'Preserves the original encoding and line endings when saving.',
        operation: 'Files are processed locally on your Mac.',
      },
    },
  },
  fr: {
    home: {
      eyebrow: 'Atelier macOS indépendant',
      title: 'Des outils simples, natifs sur Mac.',
      lead: '111iridescence publie des utilitaires macOS conçus avec Rust et les frameworks natifs d’Apple. Les apps traitent vos fichiers localement et sont distribuées via GitHub Releases.',
      browse: 'Voir les applications',
      about: 'À propos du studio',
    },
    catalog: {
      eyebrow: 'Logiciels macOS natifs',
      title: 'Applications',
      lead: 'Deux utilitaires macOS natifs pour lire des documents et travailler avec des fichiers structurés, disponibles via GitHub Releases.',
    },
    index: { app: 'Application', platform: 'Plateforme', release: 'Version', public: 'Publique', universal: 'Universel' },
    discover: 'Découvrir',
    productPage: 'Fiche de l’application',
    releaseNotes: 'Notes de version',
    specs: ['Version de macOS', 'Architecture', 'Gestion des fichiers', 'Fonctionnement'],
    aboutLabels: ['01 / Parcours', '02 / Technologies', '03 / Transparence'],
    notFound: {
      title: 'Page introuvable',
      message: 'Cette adresse n’existe pas sur 111iridescence.org. Revenez à l’accueil ou ouvrez l’une des fiches des applications publiées.',
      home: 'Revenir à l’accueil',
      nav: 'Revenir au site',
    },
    apps: {
      'iridescence-pdf-reader': {
        category: 'Lecture de documents',
        summary: 'Lire et annoter des PDF avec OCR local.',
        heading: 'Fiche technique',
        intro: 'Un lecteur PDF natif pour macOS pensé pour la lecture technique, avec espaces de travail, onglets, annotations et OCR local.',
        sections: [
          { id: 'workspaces', label: '01 / Espaces de travail', title: 'Espaces de travail et onglets', body: 'Regroupez les PDF associés dans des espaces de travail organisés par dossier et passez d’un document à l’autre par les onglets. Gardez les miniatures à portée de main pendant la lecture.', image: 'tabs.png' },
          { id: 'analysis', label: '02 / Analyse', title: 'Annotations, inspecteur et OCR local', body: 'Surlignez le texte, ajoutez des commentaires et consultez les informations du document. Apple Vision reconnaît le texte des pages scannées localement sur votre Mac.', image: 'annotations.png' },
          { id: 'search', label: '03 / Recherche', title: 'Retrouver un passage dans un PDF', body: 'Lancez une recherche plein texte, parcourez les extraits dans l’inspecteur et accédez directement à une occurrence.', image: 'search.png' },
          { id: 'favorites', label: '04 / Bibliothèque', title: 'Épingler vos PDF et espaces de travail', body: 'Gardez les documents et dossiers importants en haut de la bibliothèque. Réorganisez vos favoris par glisser-déposer.', image: 'favorites.png' },
        ],
      },
      quickpad: {
        category: 'Texte et fichiers structurés',
        summary: 'Éditer du texte et inspecter Markdown, JSON et CSV.',
        heading: 'Éditeur et inspecteur de fichiers',
        intro: 'Un éditeur de texte natif pour macOS avec inspection de fichiers Markdown, JSON et CSV, conçu pour ouvrir des fichiers volumineux et préserver leur encodage.',
        sections: [
          { id: 'inspectors', label: '01 / Modes d’inspection', title: 'Markdown, JSON et CSV', body: 'Éditez du texte brut, affichez l’aperçu Markdown à côté du code source, inspectez les structures JSON imbriquées et parcourez vos CSV sous forme de tableau.', image: 'quickpad-json.png' },
          { id: 'markdown', label: '02 / Markdown', title: 'Prévisualiser le Markdown en écrivant', body: 'Gardez le rendu à côté du texte source pour contrôler les titres, les listes et la mise en forme pendant la saisie.', image: 'quickpad-markdown.png' },
          { id: 'csv', label: '03 / CSV', title: 'Lire un CSV sous forme de tableau', body: 'Ouvrez un fichier délimité en vue scindée pour comparer le texte brut aux lignes et colonnes de l’inspecteur.', image: 'quickpad-csv.png' },
        ],
        specLabel: '04 / Spécifications',
        specTitle: 'Fichiers volumineux et préservation de l’encodage',
        fileHandling: 'Préserve l’encodage et les fins de ligne d’origine lors de l’enregistrement.',
        operation: 'Les fichiers sont traités localement sur votre Mac.',
      },
    },
  },
} as const;

export const editorialCopy = (locale: Locale) => copy[locale];
