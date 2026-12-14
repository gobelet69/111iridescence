export type AppSlug = 'iridescence-pdf-reader' | 'quickpad';
import type { Locale } from '../i18n';
import { englishAppContent } from './app-locales';
export type PublicationStatus = 'available' | 'coming-soon';
export type AcceptedAsset = 'dmg' | 'macos-zip' | 'universal-dmg';

export interface AppScreenshot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  small?: string;
  sizes?: string;
  detailLinkLabel?: string;
  dark?: { src: string; width: number; height: number; small?: string };
}

export interface AppFeature {
  title: string;
  description: string;
}

export interface AppSection {
  id: string;
  title: string;
  description: string;
  screenshot?: string;
}

export interface ReleasePolicy {
  acceptedAssets: AcceptedAsset[];
}

export interface AppDefinition {
  slug: AppSlug;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  longDescription: string;
  icon: string;
  accent: 'iris' | 'blue' | 'cyan';
  platform: 'macOS';
  compatibility: string;
  architecture: string;
  publicationStatus: PublicationStatus;
  repository: `gobelet69/${string}`;
  releasePolicy: ReleasePolicy;
  primaryScreenshot: AppScreenshot;
  screenshots: AppScreenshot[];
  features: AppFeature[];
  sections: AppSection[];
  seo: {
    title: string;
    description: string;
    image: string;
  };
}

const frenchApps: AppDefinition[] = [
  {
    slug: 'iridescence-pdf-reader',
    name: 'Iridescence PDF Reader',
    shortName: 'PDF Reader',
    tagline: 'Lire vite. Rester concentré.',
    description: 'Un lecteur PDF natif pour macOS, conçu pour une lecture rapide, fluide et sans distraction.',
    longDescription: 'Ouvrez un document ou tout un espace de travail, retrouvez instantanément ce que vous cherchez et annotez sans quitter une interface résolument macOS.',
    icon: '/apps/iridescence-pdf-reader/icon.png',
    accent: 'iris',
    platform: 'macOS',
    compatibility: 'macOS 14 ou version ultérieure',
    architecture: 'Apple Silicon',
    publicationStatus: 'available',
    repository: 'gobelet69/iridecence-pdf-reader',
    releasePolicy: { acceptedAssets: ['dmg', 'macos-zip'] },
    primaryScreenshot: {
      src: '/apps/iridescence-pdf-reader/reader-workspace-light.png',
      alt: 'Fenêtre principale d’Iridescence PDF Reader avec l’espace de travail, le document et l’inspecteur.',
      width: 2360,
      height: 1440,
      dark: { src: '/apps/iridescence-pdf-reader/reader-workspace-dark.png', width: 2360, height: 1440 },
    },
    screenshots: [
      {
        src: '/apps/iridescence-pdf-reader/reader-workspace-light.png',
        alt: 'Espace de travail d’Iridescence PDF Reader avec la liste des documents et les miniatures.',
        width: 2360,
        height: 1440,
        dark: { src: '/apps/iridescence-pdf-reader/reader-workspace-dark.png', width: 2360, height: 1440 },
        caption: 'Un document, son dossier et ses repères dans une même fenêtre.',
      },
      {
        src: '/apps/iridescence-pdf-reader/tabs.png',
        alt: 'Reader en mode document unique avec l’explorateur de l’espace de travail.',
        width: 2360,
        height: 1440,
        dark: { src: '/apps/iridescence-pdf-reader/tabs-dark.png', width: 2360, height: 1440 },
        caption: 'L’explorateur et l’inspecteur restent accessibles quand les onglets sont désactivés.',
      },
      {
        src: '/apps/iridescence-pdf-reader/annotations.png',
        alt: 'Une annotation et la liste des commentaires dans l’inspecteur.',
        width: 2360,
        height: 1440,
        dark: { src: '/apps/iridescence-pdf-reader/annotations-dark.png', width: 2360, height: 1440 },
        caption: 'Surlignages, soulignements, barrés et commentaires PDFKit.',
      },
      { src: '/apps/iridescence-pdf-reader/search.png', alt: 'Résultats de recherche plein texte dans l’inspecteur à côté du PDF.', width: 2360, height: 1440, dark: { src: '/apps/iridescence-pdf-reader/search-dark.png', width: 2360, height: 1440 } },
      { src: '/apps/iridescence-pdf-reader/favorites.png', alt: 'Grille des favoris avec trois PDF et un espace de travail épinglés dans la bibliothèque.', width: 2360, height: 1440, dark: { src: '/apps/iridescence-pdf-reader/favorites-dark.png', width: 2360, height: 1440 } },
      {
        src: '/apps/iridescence-pdf-reader/palette-command.png',
        alt: 'Palette de commandes inspirée de Spotlight.',
        width: 1240,
        height: 814,
        caption: 'Commandes, recherche, fichiers et pages depuis le clavier.',
      },
      {
        src: '/apps/iridescence-pdf-reader/ocr-panel.png',
        alt: 'Texte reconnu par Apple Vision dans le panneau OCR.',
        width: 1080,
        height: 840,
        caption: 'Le texte d’un scan devient sélectionnable, copiable et exportable.',
      },
      {
        src: '/apps/iridescence-pdf-reader/settings.png',
        alt: 'Réglages natifs d’Iridescence PDF Reader.',
        width: 1200,
        height: 800,
        dark: { src: '/apps/iridescence-pdf-reader/settings-dark.png', width: 1200, height: 800 },
        caption: 'Lecture, espaces de travail et confidentialité restent configurables.',
      },
    ],
    features: [
      { title: 'Natif, vraiment', description: 'Conçu en Swift avec AppKit et PDFKit.' },
      { title: 'Espaces de travail', description: 'Parcourez les dossiers, suivez l’état iCloud et indexez vos PDF en arrière-plan.' },
      { title: 'Plusieurs documents', description: 'Des onglets indépendants gardent position, zoom, historique et modifications.' },
      { title: 'Lecture active', description: 'Sommaire, miniatures, recherche, signets, annotations et commentaires restent proches.' },
      { title: 'Palette rapide', description: 'Ouvrez une commande, un fichier, une recherche ou une page comme dans Spotlight.' },
      { title: 'OCR Apple Vision', description: 'Reconnaissez le texte d’une page scannée localement et exportez-le en TXT.' },
    ],
    sections: [
      { id: 'workspaces', title: 'Vos dossiers deviennent des espaces de lecture', description: 'Ouvrez un dossier entier, naviguez dans sa hiérarchie et laissez macOS rapatrier les éléments iCloud nécessaires.', screenshot: '/apps/iridescence-pdf-reader/reader-workspace-light.png' },
      { id: 'reading', title: 'Lire, repérer, annoter', description: 'Miniatures, sommaire, recherche, signets et annotations PDFKit organisent le travail sans recouvrir le document.', screenshot: '/apps/iridescence-pdf-reader/annotations.png' },
      { id: 'command-palette', title: 'Tout retrouver depuis le clavier', description: 'La palette rassemble actions, recherche plein texte, saut de page, documents récents et fichiers de l’espace de travail.', screenshot: '/apps/iridescence-pdf-reader/palette-command.png' },
      { id: 'ocr', title: 'Le texte des scans, enfin accessible', description: 'Apple Vision reconnaît la page à la demande sur le Mac. Le résultat peut être copié ou enregistré, sans service distant.', screenshot: '/apps/iridescence-pdf-reader/ocr-panel.png' },
    ],
    seo: {
      title: 'Iridescence PDF Reader pour macOS',
      description: 'Lecteur PDF macOS natif avec espaces de travail, onglets, annotations, palette de commandes, OCR Apple Vision et iCloud Drive.',
      image: '/apps/iridescence-pdf-reader/og.png',
    },
  },
  {
    slug: 'quickpad',
    name: 'QuickPad',
    shortName: 'QuickPad',
    tagline: 'Éditez du texte. Inspectez vos fichiers.',
    description: 'Un éditeur de texte et inspecteur de fichiers structurés ultra-rapide pour macOS, écrit en Swift 6 et AppKit.',
    longDescription: 'Éditez du texte et inspectez le Markdown, le JSON et les CSV à côté du code source. QuickPad restaure les brouillons depuis un fichier de récupération local séparé.',
    icon: '/apps/quickpad/icon.png',
    accent: 'iris',
    platform: 'macOS',
    compatibility: 'macOS 13 ou version ultérieure',
    architecture: 'Apple Silicon et Intel',
    publicationStatus: 'available',
    repository: 'gobelet69/quickpad',
    releasePolicy: { acceptedAssets: ['universal-dmg', 'dmg'] },
    primaryScreenshot: {
      src: '/apps/quickpad/quickpad-main.png',
      alt: 'Fenêtre de QuickPad avec un document texte et plusieurs onglets.',
      width: 2480,
      height: 1300,
      caption: 'QuickPad 1.2.2',
      dark: { src: '/apps/quickpad/quickpad-main-dark.png', width: 2480, height: 1300 },
    },
    screenshots: [
      {
        src: '/apps/quickpad/quickpad-main.png',
        alt: 'Éditeur de texte QuickPad avec plusieurs onglets.',
        width: 2480,
        height: 1300,
        dark: { src: '/apps/quickpad/quickpad-main-dark.png', width: 2480, height: 1300 },
        caption: 'Texte brut et fichiers structurés dans le même éditeur.',
      },
      {
        src: '/apps/quickpad/quickpad-json.png',
        alt: 'Inspecteur d’arborescence JSON de QuickPad avec filtrage et extraction de chemin JSON.',
        width: 2480,
        height: 1300,
        dark: { src: '/apps/quickpad/quickpad-json-dark.png', width: 2480, height: 1300 },
        caption: 'Arborescence JSON interactive avec filtrage instantané et copie de chemin.',
      },
      { src: '/apps/quickpad/quickpad-find.png', alt: 'Commandes de recherche et de remplacement au-dessus de l’éditeur.', width: 2480, height: 1300, dark: { src: '/apps/quickpad/quickpad-find-dark.png', width: 2480, height: 1300 } },
      { src: '/apps/quickpad/quickpad-csv.png', alt: 'Texte CSV et tableau de données côte à côte.', width: 2480, height: 1300, dark: { src: '/apps/quickpad/quickpad-csv-dark.png', width: 2480, height: 1300 } },
    ],
    features: [
      { title: 'Éditeur natif', description: 'L’éditeur AppKit réunit les onglets, la recherche avec remplacement et les numéros de ligne.' },
      { title: 'Aperçus structurés', description: 'Aperçu Markdown GFM en direct, arborescence JSON interactive et grille CSV RFC 4180.' },
      { title: 'Récupération des brouillons', description: 'Restaurez les onglets et le texte non enregistré depuis une copie locale séparée.' },
      { title: 'Intégrité universelle', description: 'Détection automatique UTF-8, UTF-16, ISO-8859-1, fins de ligne LF/CRLF et protection binaire.' },
      { title: 'Écriture atomique', description: 'Sauvegarde résiliente via fichier de transit atomique pour éviter toute corruption.' },
      { title: '100 % local et privé', description: 'L’éditeur et les inspecteurs traitent les documents sur votre Mac.' },
    ],
    sections: [
      { id: 'speed', title: 'Fichiers texte volumineux', description: 'L’éditeur réduit le coût du calcul de la largeur de la gouttière et évite une deuxième écriture de récupération après une ouverture réussie.', screenshot: '/apps/quickpad/quickpad-main.png' },
      { id: 'inspectors', title: 'Inspectez Markdown, JSON et CSV côte à côte', description: 'Basculez entre le code source, la vue scindée et l’inspecteur dédié pour explorer un arbre JSON ou une table CSV de plus de 100 000 lignes.', screenshot: '/apps/quickpad/quickpad-json.png' },
      { id: 'integrity', title: 'Vos fichiers restent intacts, du premier au dernier octet', description: 'Chaque enregistrement passe par une écriture atomique sécurisée en préservant l’encodage et les fins de ligne d’origine.', screenshot: '/apps/quickpad/quickpad-main.png' },
    ],
    seo: {
      title: 'QuickPad pour macOS',
      description: 'Éditeur de texte macOS natif ultra-rapide en Swift 6 et AppKit avec aperçu Markdown, inspecteur JSON/CSV et écriture atomique.',
      image: '/apps/quickpad/og.png',
    },
  },
];

export function getApps(locale: Locale = 'en'): AppDefinition[] {
  if (locale === 'fr') return frenchApps;
  return frenchApps.map((app) => ({ ...app, ...englishAppContent[app.slug] }));
}

export const apps = getApps('en');

export function getApp(slug: string, locale: Locale = 'fr'): AppDefinition {
  const app = getApps(locale).find((candidate) => candidate.slug === slug);
  if (!app) throw new Error(`Unknown app slug: ${slug}`);
  return app;
}
