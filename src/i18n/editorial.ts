import type { Locale } from './index';

const copy = {
  en: {
    home: {
      eyebrow: 'Independent macOS studio',
      title: 'Small tools. Native to your Mac.',
      lead: '111iridescence publishes focused macOS utilities built with Swift and native Apple frameworks. The apps work with your files locally and are distributed through GitHub Releases.',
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
        summary: 'Search PDF workspaces, keep reading sessions, and annotate with local OCR.',
        heading: 'Application specification',
        performance: {
          title: 'Workspace search performance',
          note: 'Median of five paired local runs on Apple Silicon with 8 GB of memory and a synthetic index of 2,900 entries. The benchmark ran eight searches with no matches against a loaded index.',
          metrics: [
            { label: 'Eight workspace searches', result: '1,215 ms → 309 ms' },
            { label: 'Peak RSS during the search benchmark', result: '31.2 MiB → 9.7 MiB' },
          ],
        },
        intro: 'Open a folder of PDFs, search its contents and return to your reading session. Tabs, annotations and on-device OCR live in the same native Mac window.',
        sections: [
          { id: 'workspaces', label: '01 / Workspaces', title: 'Document workspaces and tabs', body: 'Open a folder as a workspace and switch between PDFs in tabs. Reader can restore the open tabs and active PDF for each workspace. Turn off tabs in the toolbar to keep one PDF open at a time.', image: 'tabs.png' },
          { id: 'analysis', label: '02 / Analysis', title: 'Annotations, inspector, and local OCR', body: 'Highlight text, add comments, and inspect document information. Apple Vision recognises text on scanned pages locally on your Mac.', image: 'annotations.png' },
          { id: 'search', label: '03 / Search', title: 'Search the active workspace', body: 'Search the current PDF, its folder or the whole workspace. Reader indexes only the active workspace in the background and caches it separately. Open a result directly at the matching page.', image: 'search.png' },
          { id: 'favorites', label: '04 / Library', title: 'Pin PDFs and workspaces', body: 'Keep important documents and folders at the top of the Library. Drag favourites into the order you want to see them.', image: 'favorites.png' },
        ],
      },
      quickpad: {
        category: 'Text & structured files',
        summary: 'Edit text and inspect Markdown, JSON, and CSV.',
        heading: 'Text & structured file inspector',
        performance: {
          title: 'Working with longer text files',
          note: 'Median of three paired local runs on Apple Silicon with 8 GB of memory. The synthetic Unicode document was 1.5 MiB. Edit latency measures the synchronous editor action and recovery write.',
          metrics: [
            { label: 'Open the document in the editor', result: '1,300 ms → 286 ms' },
            { label: 'Insert a character at the end', result: '785 ms → 606 ms' },
            { label: 'Recovery writes on successful open', result: '2 → 1' },
          ],
        },
        intro: 'A lightweight native macOS text editor and inspector for Markdown, JSON, and CSV, designed to handle large files and preserve their encoding.',
        sections: [
          { id: 'inspectors', label: '01 / Inspection modes', title: 'Markdown, JSON, and CSV', body: 'Edit plain text, preview Markdown beside its source, inspect nested JSON, and browse CSV files in a table.', image: 'quickpad-json.png' },
          { id: 'markdown', label: '02 / Editor', title: 'Find text and recover drafts', body: 'Find and replace text without leaving the editor. QuickPad stores recovery copies separately so open tabs and unsaved edits can be restored.', image: 'quickpad-find.png' },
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
      lead: '111iridescence publie des utilitaires macOS conçus avec Swift et les frameworks natifs d’Apple. Les apps traitent vos fichiers localement et sont distribuées via GitHub Releases.',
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
        summary: 'Rechercher dans des espaces PDF, reprendre une session et annoter avec OCR local.',
        heading: 'Fiche technique',
        performance: {
          title: 'Performances de la recherche',
          note: 'Médiane de cinq passages comparatifs sur Apple Silicon avec 8 Go de mémoire et un index synthétique de 2 900 entrées. Le test lance huit recherches sans résultat sur un index déjà chargé.',
          metrics: [
            { label: 'Huit recherches dans l’espace de travail', result: '1 215 ms → 309 ms' },
            { label: 'Pic de mémoire résidente pendant le test', result: '31,2 Mio → 9,7 Mio' },
          ],
        },
        intro: 'Ouvrez un dossier de PDF, recherchez dans son contenu et reprenez votre session de lecture. Onglets, annotations et OCR local restent dans la même fenêtre macOS.',
        sections: [
          { id: 'workspaces', label: '01 / Espaces de travail', title: 'Espaces de travail et onglets', body: 'Ouvrez un dossier comme espace de travail et passez d’un PDF à l’autre par les onglets. Reader peut restaurer les onglets et le PDF actif de chaque espace. Désactivez les onglets depuis la barre d’outils pour garder un seul PDF ouvert.', image: 'tabs.png' },
          { id: 'analysis', label: '02 / Analyse', title: 'Annotations, inspecteur et OCR local', body: 'Surlignez le texte, ajoutez des commentaires et consultez les informations du document. Apple Vision reconnaît le texte des pages scannées localement sur votre Mac.', image: 'annotations.png' },
          { id: 'search', label: '03 / Recherche', title: 'Rechercher dans l’espace actif', body: 'Interrogez le PDF courant, son dossier ou tout l’espace. Reader indexe en arrière-plan uniquement l’espace actif et conserve un cache par espace. Un résultat ouvre directement la page correspondante.', image: 'search.png' },
          { id: 'favorites', label: '04 / Bibliothèque', title: 'Épingler vos PDF et espaces de travail', body: 'Gardez les documents et dossiers importants en haut de la bibliothèque. Réorganisez vos favoris par glisser-déposer.', image: 'favorites.png' },
        ],
      },
      quickpad: {
        category: 'Texte et fichiers structurés',
        summary: 'Éditer du texte et inspecter Markdown, JSON et CSV.',
        heading: 'Éditeur et inspecteur de fichiers',
        performance: {
          title: 'Travailler sur des textes plus longs',
          note: 'Médiane de trois passages comparatifs sur Apple Silicon avec 8 Go de mémoire. Le document Unicode synthétique fait 1,5 Mio. La durée d’insertion inclut le traitement synchrone dans l’éditeur et l’écriture de récupération.',
          metrics: [
            { label: 'Ouvrir le document dans l’éditeur', result: '1 300 ms → 286 ms' },
            { label: 'Insérer un caractère en fin de document', result: '785 ms → 606 ms' },
            { label: 'Écritures de récupération à l’ouverture', result: '2 → 1' },
          ],
        },
        intro: 'Un éditeur de texte natif pour macOS avec inspection de fichiers Markdown, JSON et CSV, conçu pour ouvrir des fichiers volumineux et préserver leur encodage.',
        sections: [
          { id: 'inspectors', label: '01 / Modes d’inspection', title: 'Markdown, JSON et CSV', body: 'Éditez du texte brut, affichez l’aperçu Markdown à côté du code source, inspectez les structures JSON imbriquées et parcourez vos CSV sous forme de tableau.', image: 'quickpad-json.png' },
          { id: 'markdown', label: '02 / Editor', title: 'Rechercher du texte et récupérer ses brouillons', body: 'Recherchez et remplacez du texte depuis l’éditeur. QuickPad conserve des copies de récupération séparées pour restaurer les onglets et les modifications non enregistrées.', image: 'quickpad-find.png' },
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
