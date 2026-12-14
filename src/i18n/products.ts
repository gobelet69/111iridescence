import type { AppSlug } from '../data/apps';
import type { Locale } from './index';

interface Feature {
  id: string;
  tab?: string;
  title: string;
  body: string;
  shot?: string;
  alt?: string;
  keys?: [string, string][];
}

interface Product {
  headline: string;
  intro: string;
  explore: string;
  heroAlt: string;
  feature: Feature;
  demoTitle: string;
  demo: Feature[];
  details: Feature[];
  engineering: string;
  engineeringBody: string;
  questions: [string, string][];
}

const products: Record<Locale, Record<AppSlug, Product>> = {
  en: {
    'iridescence-pdf-reader': {
      headline: 'A workspace for everything you read.',
      intro: 'Open a course folder, a research archive or a set of manuals. Search across its PDFs, jump to the right page and keep your notes beside it.',
      explore: 'Explore a workspace',
      heroAlt: 'Surface Studies open in a Reader workspace, with two PDF tabs and page thumbnails.',
      feature: {
        id: 'workspaces',
        title: 'Your whole project, in one window.',
        body: 'Open a folder as a workspace and browse its subfolders from the sidebar. Switch between papers without a trip to Finder. Reader can restore the workspace’s tabs and last document when you come back. If you prefer to read one PDF at a time, turn tabs off in the toolbar.',
      },
      demoTitle: 'Follow a question through your library.',
      demo: [
        { id: 'search', tab: 'Workspace search', title: 'Find the passage across PDFs.', body: 'Search for “surface” across Field Notes, then open a match directly on its page. Switch between the current PDF, its folder and the workspace. Reader indexes the active workspace in the background.', shot: 'search', alt: 'Workspace search for surface, with results in Sampling Protocol, Research Notes and Surface Studies.' },
        { id: 'command-palette', tab: 'Command palette', title: 'Get there from the keyboard.', body: 'Use Quick Open to find a PDF. From the palette you can also run a command, jump to a page or search across the workspace.', shot: 'palette', alt: 'Reader command palette showing available actions.', keys: [['⌘P', 'Quick Open'], ['⇧⌘P', 'Command palette'], ['p:', 'Jump to a page'], ['//', 'Search the workspace']] },
        { id: 'scan', tab: 'Scanned page', title: 'Start with the original scan.', body: 'Open a scanned PDF in the same workspace as your other documents. The page stays visible as you read and navigate.', shot: 'scan', alt: 'A scanned coastal survey field notebook page displayed in Reader.' },
        { id: 'ocr', tab: 'Recognised text', title: 'Copy text from a scan.', body: 'Run text recognition on the current page with Apple Vision. Select or copy the recognised text. Recognition runs on your Mac and leaves the original PDF intact.', shot: 'ocr', alt: 'Reader’s OCR result window with selectable text and a Copy Text button.' },
      ],
      details: [
        { id: 'analysis', title: 'Keep your notes next to the page.', body: 'Highlight, underline or strike through a passage and add a comment. Use the inspector to navigate page previews, the outline, bookmarks and annotations.', shot: 'annotations', alt: 'A review note for Surface Studies in Reader’s annotations inspector.' },
        { id: 'favorites', title: 'Return to the documents you use most.', body: 'Pin PDFs and workspaces, drag them into the order you want and resume reading from the library. Keep iCloud Drive and local folders in the same workflow.', shot: 'library', alt: 'Reader library showing pinned documents and a workspace above recent activity.' },
      ],
      engineering: 'Native reading, local processing.',
      engineeringBody: 'Reader uses Swift, AppKit and PDFKit for the document window, and Vision for on-demand OCR. Workspace indexing is scoped to the open workspace. You can read, annotate and run OCR on files already on your Mac while offline.',
      questions: [
        ['Can I read without tabs?', 'Yes. Switch off tabs from the reader toolbar. The explorer and inspector remain available.'],
        ['Does OCR rewrite the PDF?', 'OCR opens a separate text result you can select and copy. It preserves the original PDF.'],
      ],
    },
    quickpad: {
      headline: 'Plain text. More possibilities.',
      intro: 'Edit a note or a log, review Markdown as you write, and make sense of JSON and CSV beside the source. It all happens in one native Mac editor.',
      explore: 'Try the format gallery',
      heroAlt: 'QuickPad displaying a coastal survey JSON file beside its expandable tree inspector.',
      feature: {
        id: 'inspectors',
        title: 'One editor. A view for each file.',
        body: 'Stay in the source, split the window or give the preview the whole pane when the format supports it. Explore real QuickPad captures of the same field survey in different formats.',
      },
      demoTitle: 'Choose a file format',
      demo: [
        { id: 'plain-text', tab: 'Text', title: 'Make the edit and move on.', body: 'Open plain text with tabs, line numbers, word wrap, Go to Line and find and replace. The status bar shows the cursor position and file encoding.', shot: 'main', alt: 'QuickPad editing the Field Notes text file with line numbers and a status bar.' },
        { id: 'markdown', tab: 'Markdown', title: 'Write on the left. Read on the right.', body: 'Check headings, tables, code blocks, quotes and task lists in the live Markdown preview as you edit the source.', shot: 'markdown', alt: 'A Markdown field report with a station table and task list in QuickPad’s split view.' },
        { id: 'json', tab: 'JSON', title: 'Get to the branch you need.', body: 'Expand objects and arrays, filter keys and copy a value or its path. Format the document when you want to make the source easier to read.', shot: 'json', alt: 'JSON source alongside a collapsible tree with filtering controls.' },
        { id: 'csv', tab: 'CSV / TSV', title: 'Read the columns as a table.', body: 'Inspect delimited text in a table next to its source. QuickPad handles quoted CSV fields and displays rows through a native table view.', shot: 'csv', alt: 'QuickPad with survey sample rows in a table next to the CSV source.' },
        { id: 'yaml', tab: 'YAML', title: 'Follow nested configuration.', body: 'Open a YAML file and follow the structure in a tree beside the editable text.', shot: 'yaml', alt: 'YAML station configuration next to its tree in QuickPad.' },
        { id: 'xml', tab: 'XML', title: 'See the document hierarchy.', body: 'Browse XML elements and attributes in a tree while keeping the original tags in view.', shot: 'xml', alt: 'XML survey manifest and its nested elements in QuickPad.' },
        { id: 'toml', tab: 'TOML', title: 'See how settings are grouped.', body: 'Follow the sections and values of a TOML file without losing your place in the source.', shot: 'toml', alt: 'TOML survey settings next to grouped values in QuickPad.' },
        { id: 'html', tab: 'HTML', title: 'Check the page as you edit.', body: 'Open a local HTML file beside its WebKit preview to check how the markup renders.', shot: 'html', alt: 'A local HTML survey summary rendered next to its source.' },
      ],
      details: [
        { id: 'integrity', title: 'Keep the file the way you found it.', body: 'QuickPad detects common text encodings and line endings, and preserves them on save unless you choose to convert them. Writes are atomic, and the editor checks for binary files and external changes. A separate local recovery copy can bring back unsaved edits and open tabs.', shot: 'find', alt: 'QuickPad’s find and replace bar over a plain-text survey note.' },
      ],
      engineering: 'A native editor for files that get long.',
      engineeringBody: 'QuickPad uses Swift and AppKit for editing and WebKit for Markdown and HTML previews. Native table views display delimited data, and opening a file avoids a redundant recovery write. Editing and recovery are local to the Mac.',
      questions: [
        ['Does QuickPad support both kinds of Macs?', 'Yes. The public universal build supports Apple Silicon and Intel on macOS 13 or later.'],
        ['Where do unsaved edits go?', 'QuickPad keeps a separate local recovery copy that it can reopen with your session. Save the document to write the changes to the original file.'],
      ],
    },
  },
  fr: {
    'iridescence-pdf-reader': {
      headline: 'Un espace pour tout ce que vous lisez.',
      intro: 'Ouvrez le dossier d’un cours, d’une recherche ou d’un projet. Cherchez dans ses PDF, allez à la bonne page et gardez vos notes sous les yeux.',
      explore: 'Explorer un espace de travail',
      heroAlt: 'Le PDF Surface Studies ouvert dans Reader, avec deux onglets et les miniatures des pages.',
      feature: {
        id: 'workspaces',
        title: 'Tout votre dossier dans une fenêtre.',
        body: 'Ouvrez un dossier comme espace de travail et parcourez ses sous-dossiers dans la barre latérale. Passez d’un article à l’autre sans rouvrir le Finder. Reader peut restaurer vos onglets et le dernier document consulté. Pour lire un seul PDF à la fois, désactivez les onglets dans la barre d’outils.',
      },
      demoTitle: 'Du mot-clé au passage qui vous intéresse.',
      demo: [
        { id: 'search', tab: 'Recherche', title: 'Retrouvez un passage parmi vos PDF.', body: 'Cherchez « surface » dans Field Notes, puis ouvrez directement la page d’un résultat. Limitez la recherche au PDF, à son dossier ou à tout l’espace. Reader indexe l’espace actif en arrière-plan.', shot: 'search', alt: 'Recherche du terme surface dans Sampling Protocol, Research Notes et Surface Studies.' },
        { id: 'command-palette', tab: 'Palette de commandes', title: 'Allez droit au but avec le clavier.', body: 'L’ouverture rapide retrouve un PDF. La palette permet aussi de lancer une commande, d’aller à une page ou de chercher dans tout l’espace de travail.', shot: 'palette', alt: 'Palette de Reader avec la liste des commandes disponibles.', keys: [['⌘P', 'Ouverture rapide'], ['⇧⌘P', 'Palette de commandes'], ['p:', 'Aller à une page'], ['//', 'Chercher dans l’espace']] },
        { id: 'scan', tab: 'Page scannée', title: 'Partez du document scanné.', body: 'Ouvrez un PDF scanné dans le même espace que les autres documents. La page reste visible pendant la lecture et la navigation.', shot: 'scan', alt: 'Page scannée d’un carnet de terrain affichée dans Reader.' },
        { id: 'ocr', tab: 'Texte reconnu', title: 'Copiez le texte d’un scan.', body: 'Lancez la reconnaissance de la page avec Apple Vision. Sélectionnez ou copiez le texte reconnu. La reconnaissance s’exécute sur votre Mac et préserve le PDF d’origine.', shot: 'ocr', alt: 'Fenêtre de résultat OCR de Reader avec le texte sélectionnable et le bouton de copie.' },
      ],
      details: [
        { id: 'analysis', title: 'Gardez vos notes à côté du texte.', body: 'Surlignez, soulignez ou barrez un passage et ajoutez un commentaire. L’inspecteur rassemble les miniatures, le sommaire, les signets et les annotations.', shot: 'annotations', alt: 'Note de relecture de Surface Studies visible dans l’inspecteur d’annotations.' },
        { id: 'favorites', title: 'Reprenez les documents qui comptent.', body: 'Épinglez vos PDF et vos espaces de travail, réorganisez-les par glisser-déposer et reprenez la lecture depuis la bibliothèque. Vos dossiers locaux et iCloud Drive restent accessibles.', shot: 'library', alt: 'Bibliothèque Reader avec des documents et un espace épinglés au-dessus de l’activité récente.' },
      ],
      engineering: 'Une app native, des traitements locaux.',
      engineeringBody: 'Reader s’appuie sur Swift, AppKit et PDFKit pour la lecture, et sur Vision pour la reconnaissance de texte à la demande. L’indexation se concentre sur l’espace ouvert. Les documents déjà présents sur votre Mac peuvent être lus, annotés et reconnus hors ligne.',
      questions: [
        ['Peut-on lire sans onglets ?', 'Oui. Désactivez les onglets dans la barre d’outils. L’explorateur et l’inspecteur restent accessibles.'],
        ['La reconnaissance de texte modifie-t-elle le PDF ?', 'Reader affiche le résultat à part, pour le sélectionner ou le copier. Il préserve le PDF d’origine.'],
      ],
    },
    quickpad: {
      headline: 'Le texte brut, sous tous ses angles.',
      intro: 'Retouchez une note ou un journal, relisez du Markdown et explorez un JSON ou un CSV à côté du texte source, dans le même éditeur Mac.',
      explore: 'Explorer les formats',
      heroAlt: 'Fichier JSON d’un relevé côtier dans QuickPad, à côté de son arborescence dépliable.',
      feature: {
        id: 'inspectors',
        title: 'Un éditeur. Une vue pour chaque format.',
        body: 'Restez dans le source, partagez la fenêtre ou passez à l’aperçu seul quand le format le permet. Retrouvez le même relevé de terrain dans plusieurs formats, à partir de captures de QuickPad.',
      },
      demoTitle: 'Choisir un format',
      demo: [
        { id: 'plain-text', tab: 'Texte', title: 'Ouvrez, corrigez, passez à la suite.', body: 'Retrouvez les onglets, les numéros de ligne, le retour à la ligne et la recherche avec remplacement. La barre d’état indique la position du curseur et l’encodage.', shot: 'main', alt: 'Note de terrain dans QuickPad avec numéros de ligne et barre d’état.' },
        { id: 'markdown', tab: 'Markdown', title: 'Écrivez à gauche. Relisez à droite.', body: 'Vérifiez les titres, tableaux, blocs de code, citations et listes de tâches dans l’aperçu Markdown, au fil de votre saisie.', shot: 'markdown', alt: 'Compte rendu Markdown avec tableau et tâches dans la vue scindée de QuickPad.' },
        { id: 'json', tab: 'JSON', title: 'Dépliez la branche qui vous intéresse.', body: 'Dépliez les objets et tableaux, filtrez les clés et copiez une valeur ou son chemin. Reformatez le document pour rendre le source plus lisible.', shot: 'json', alt: 'Source JSON à côté de l’arborescence dépliable et de son champ de filtre.' },
        { id: 'csv', tab: 'CSV / TSV', title: 'Retrouvez les colonnes d’un coup d’œil.', body: 'Affichez les données délimitées en tableau à côté du source. QuickPad gère les champs CSV entre guillemets et affiche les lignes dans un tableau natif.', shot: 'csv', alt: 'Relevés du sondage dans un tableau QuickPad, à côté du fichier CSV.' },
        { id: 'yaml', tab: 'YAML', title: 'Suivez une configuration imbriquée.', body: 'Ouvrez votre fichier YAML et suivez sa structure dans un arbre à côté du texte éditable.', shot: 'yaml', alt: 'Configuration YAML des stations à côté de son arborescence.' },
        { id: 'xml', tab: 'XML', title: 'Voyez la hiérarchie du document.', body: 'Parcourez les éléments et attributs XML dans l’arborescence, avec les balises d’origine sous les yeux.', shot: 'xml', alt: 'Manifeste XML du relevé et ses éléments imbriqués dans QuickPad.' },
        { id: 'toml', tab: 'TOML', title: 'Repérez les groupes de réglages.', body: 'Suivez les sections et les valeurs d’un fichier TOML sans perdre votre place dans le source.', shot: 'toml', alt: 'Réglages TOML du relevé à côté des valeurs organisées par groupe.' },
        { id: 'html', tab: 'HTML', title: 'Vérifiez le rendu au fil des retouches.', body: 'Ouvrez un fichier HTML local à côté de son aperçu WebKit pour vérifier le rendu du balisage.', shot: 'html', alt: 'Résumé HTML local affiché à côté de son balisage.' },
      ],
      details: [
        { id: 'integrity', title: 'Retrouvez vos fichiers tels que vous les avez ouverts.', body: 'QuickPad détecte les encodages et fins de ligne courants et les conserve à l’enregistrement, sauf si vous demandez une conversion. L’écriture est atomique. L’éditeur vérifie les fichiers binaires et les modifications externes. Une copie de récupération locale permet de retrouver les onglets et les modifications non enregistrées.', shot: 'find', alt: 'Barre de recherche et remplacement au-dessus d’une note dans QuickPad.' },
      ],
      engineering: 'Un éditeur natif pour les textes qui s’allongent.',
      engineeringBody: 'QuickPad utilise Swift et AppKit pour l’éditeur, et WebKit pour les aperçus Markdown et HTML. Les données délimitées s’affichent dans un tableau natif. L’ouverture évite une écriture de récupération redondante. La saisie et la récupération restent locales.',
      questions: [
        ['QuickPad fonctionne-t-il sur les Mac Intel ?', 'Oui. Le téléchargement public est universel et fonctionne sur Apple Silicon et Intel à partir de macOS 13.'],
        ['Où vont les modifications non enregistrées ?', 'QuickPad conserve une copie de récupération locale, qu’il peut rouvrir avec votre session. Enregistrez le document pour écrire les modifications dans le fichier d’origine.'],
      ],
    },
  },
};

export const productCopy = (locale: Locale, slug: AppSlug) => products[locale][slug];
