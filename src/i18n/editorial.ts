import type { Locale } from './index';

const copy = {
  en: {
    home: {
      eyebrow: 'Independent macOS studio',
      title: 'Small tools. Native to your Mac.',
      lead: 'Find the passage you need in a folder full of PDFs. Open a file and see how it’s put together. Two native Mac apps for the files you work with every day.',
      browse: 'Browse applications',
      about: 'About the studio',
    },
    catalog: {
      eyebrow: 'Native macOS software',
      title: 'Applications',
      lead: 'Pick up a reading project in Reader, or open a text file and explore it in QuickPad.',
    },
    index: { app: 'Application', platform: 'Platform', release: 'Release', public: 'Public', universal: 'Universal' },
    getForMac: 'Get the app for Mac',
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
        summary: 'Search across a folder of PDFs and pick up right where you left off.',
        promise: 'Find the right page.',
        action: 'Explore a workspace',
        proof: 'About 4× faster in our workspace search benchmark',
        performance: {
          title: 'Workspace search performance',
          note: 'Median of five paired local runs on Apple Silicon with 8 GB of memory and a synthetic index of 2,900 entries. The benchmark ran eight searches with no matches against a loaded index.',
          metrics: [
            { label: 'Eight workspace searches', result: '1,215 ms → 309 ms' },
            { label: 'Peak RSS during the search benchmark', result: '31.2 MiB → 9.7 MiB' },
          ],
        },
        intro: 'Open a course or project folder. Search every PDF in it, jump to the matching page and come back to your tabs later.',
        sections: [
          { id: 'search', label: 'Search', title: 'Find the right page across a folder', body: 'Remember the phrase but not which PDF it was in? Search a document, its folder or the whole workspace. Skim the excerpts and click a match to open its page. Only the active workspace is indexed in the background.', image: 'search.png' },
          { id: 'workspaces', label: 'Workspaces', title: 'Come back to the same set of PDFs', body: 'Open a folder once. When you return, Reader can bring back its tabs and the document you were reading. For a single PDF, switch off tabs from the toolbar and keep the workspace within reach.', image: 'tabs.png' },
          { id: 'analysis', label: 'Reading', title: 'Keep your notes next to the page', body: 'Highlight a passage and leave a comment in the same window. When a PDF is a scan, recognise the page with Apple Vision and copy the text on your Mac.', image: 'annotations.png' },
          { id: 'favorites', label: 'Library', title: 'Start with the files you need most', body: 'Keep important documents and folders at the top of the Library. Drag favourites into the order you want to see them.', image: 'favorites.png' },
        ],
      },
      quickpad: {
        category: 'Text & structured files',
        summary: 'Edit text, explore JSON and CSV, and keep your unfinished drafts.',
        promise: 'See what’s inside the file.',
        action: 'See the editor in action',
        proof: '1.30 s to 286 ms to open a 1.5 MiB file in our benchmark',
        performance: {
          title: 'Working with longer text files',
          note: 'Median of three paired local runs on Apple Silicon with 8 GB of memory. The synthetic Unicode document was 1.5 MiB. Edit latency measures the synchronous editor action and recovery write.',
          metrics: [
            { label: 'Open the document in the editor', result: '1,300 ms → 286 ms' },
            { label: 'Insert a character at the end', result: '785 ms → 606 ms' },
            { label: 'Recovery writes on successful open', result: '2 → 1' },
          ],
        },
        intro: 'Open a log, fix a line in a config file or look through a CSV. QuickPad puts the raw text and a readable preview side by side, with your drafts ready when you come back.',
        sections: [
          { id: 'inspectors', label: 'Preview', title: 'Start with the text, preview as you go', body: 'Open a JSON response and expand just the branch you need. Preview Markdown while editing the source or switch to a table for CSV. The original text stays right beside the preview.', image: 'quickpad-main.png' },
          { id: 'markdown', label: 'Editor', title: 'Make a quick edit and pick it up later', body: 'Find and replace text without leaving the editor. QuickPad stores recovery copies separately so open tabs and unsaved edits can be restored.', image: 'quickpad-find.png' },
          { id: 'csv', label: 'Tables', title: 'Give a CSV readable columns', body: 'Open a delimited file in split view to compare its raw lines with rows and columns in the inspector.', image: 'quickpad-csv.png' },
        ],
        specLabel: 'Compatibility',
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
      lead: 'Retrouver un passage dans un dossier plein de PDF. Ouvrir un fichier et comprendre ce qu’il contient. Deux apps Mac pour les fichiers du quotidien.',
      browse: 'Voir les applications',
      about: 'À propos du studio',
    },
    catalog: {
      eyebrow: 'Logiciels macOS natifs',
      title: 'Applications',
      lead: 'Reprenez un dossier de lecture dans Reader ou ouvrez un fichier texte pour l’explorer dans QuickPad.',
    },
    index: { app: 'Application', platform: 'Plateforme', release: 'Version', public: 'Publique', universal: 'Universel' },
    getForMac: 'Télécharger pour Mac',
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
        summary: 'Cherchez dans tout un dossier de PDF et reprenez chaque lecture là où vous l’avez laissée.',
        promise: 'Retrouvez le bon passage.',
        action: 'Voir un espace de travail',
        proof: 'Recherche environ 4× plus rapide dans notre benchmark',
        performance: {
          title: 'Performances de la recherche',
          note: 'Médiane de cinq passages comparatifs sur Apple Silicon avec 8 Go de mémoire et un index synthétique de 2 900 entrées. Le test lance huit recherches sans résultat sur un index déjà chargé.',
          metrics: [
            { label: 'Huit recherches dans l’espace de travail', result: '1 215 ms → 309 ms' },
            { label: 'Pic de mémoire résidente pendant le test', result: '31,2 Mio → 9,7 Mio' },
          ],
        },
        intro: 'Ouvrez le dossier d’un cours ou d’un projet. Cherchez une phrase dans tous ses PDF, sautez à la page et retrouvez vos onglets à votre retour.',
        sections: [
          { id: 'search', label: 'Recherche', title: 'Un mot-clé. La bonne page.', body: 'Vous vous souvenez d’une phrase mais plus du PDF ? Cherchez dans le document, son dossier ou tout l’espace. Parcourez les extraits et cliquez sur un résultat pour ouvrir sa page. Seul l’espace actif est indexé en arrière-plan.', image: 'search.png' },
          { id: 'workspaces', label: 'Espaces de travail', title: 'Reprenez le dossier là où vous l’avez laissé', body: 'Ouvrez un dossier une fois. Au retour, Reader peut rouvrir ses onglets et le document que vous lisiez. Pour rester sur un seul PDF, désactivez les onglets depuis la barre d’outils. Le dossier reste à portée de main.', image: 'tabs.png' },
          { id: 'analysis', label: 'Lecture', title: 'Gardez vos notes à côté du texte', body: 'Surlignez un passage et laissez un commentaire dans la même fenêtre. Sur un PDF scanné, utilisez Apple Vision pour reconnaître le texte de la page et le copier directement sur votre Mac.', image: 'annotations.png' },
          { id: 'favorites', label: 'Bibliothèque', title: 'Vos dossiers importants à portée de clic', body: 'Gardez les documents et dossiers importants en haut de la bibliothèque. Réorganisez vos favoris par glisser-déposer.', image: 'favorites.png' },
        ],
      },
      quickpad: {
        category: 'Texte et fichiers structurés',
        summary: 'Éditez vos textes, explorez vos JSON et CSV et retrouvez vos brouillons.',
        promise: 'Vos fichiers, en clair.',
        action: 'Voir QuickPad en action',
        proof: 'De 1,30 s à 286 ms pour ouvrir un fichier de 1,5 Mio dans notre benchmark',
        performance: {
          title: 'Travailler sur des textes plus longs',
          note: 'Médiane de trois passages comparatifs sur Apple Silicon avec 8 Go de mémoire. Le document Unicode synthétique fait 1,5 Mio. La durée d’insertion inclut le traitement synchrone dans l’éditeur et l’écriture de récupération.',
          metrics: [
            { label: 'Ouvrir le document dans l’éditeur', result: '1 300 ms → 286 ms' },
            { label: 'Insérer un caractère en fin de document', result: '785 ms → 606 ms' },
            { label: 'Écritures de récupération à l’ouverture', result: '2 → 1' },
          ],
        },
        intro: 'Ouvrez un journal, corrigez une ligne de configuration ou parcourez un CSV. Gardez le texte et son aperçu côte à côte, et retrouvez vos brouillons en revenant.',
        sections: [
          { id: 'inspectors', label: 'Aperçus', title: 'Du texte brut à la vue scindée', body: 'Ouvrez une réponse JSON et dépliez seulement la branche qui vous intéresse. Prévisualisez le Markdown en l’éditant ou affichez votre CSV en tableau. Le texte d’origine reste visible à côté.', image: 'quickpad-main.png' },
          { id: 'markdown', label: 'Éditeur', title: 'Une retouche rapide, un brouillon retrouvé', body: 'Recherchez et remplacez du texte depuis l’éditeur. QuickPad conserve des copies de récupération séparées pour restaurer les onglets et les modifications non enregistrées.', image: 'quickpad-find.png' },
          { id: 'csv', label: 'Tables', title: 'Voyez enfin les colonnes de votre CSV', body: 'Ouvrez un fichier délimité en vue scindée pour comparer le texte brut aux lignes et colonnes de l’inspecteur.', image: 'quickpad-csv.png' },
        ],
        specLabel: 'Compatibilité',
        specTitle: 'Fichiers volumineux et préservation de l’encodage',
        fileHandling: 'Préserve l’encodage et les fins de ligne d’origine lors de l’enregistrement.',
        operation: 'Les fichiers sont traités localement sur votre Mac.',
      },
    },
  },
} as const;

export const editorialCopy = (locale: Locale) => copy[locale];
