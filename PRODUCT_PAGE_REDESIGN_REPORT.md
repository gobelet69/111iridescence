# Reader et QuickPad — Refonte des fiches produit

Validation locale du 14 décembre 2026. Base du site `f1a4a88`. Sources natives capturées aux révisions publiées `bfa5762` pour Reader 2.5.0 et `e4d1c11` pour QuickPad 1.2.2.

## Plan suivi

1. Relever les routes, les captures, la découverte de version, les tests et les mesures de la fiche existante.
2. Confronter les angles proposés aux implémentations et aux sources des versions publiques.
3. Construire des jeux de données fictifs, rendre les interfaces natives et mesurer les opérations retenues.
4. Mettre en ligne localement deux compositions bilingues et tester les interactions, l’accessibilité et les liens.
5. Relire le rendu sans préparation sur plusieurs tailles, corriger les défauts et rejouer les contrôles.

## État initial et choix éditoriaux

Les deux pages partageaient la même grille, un titre d’application suivi d’une accroche et plusieurs rangées image–texte similaires. La recherche et les performances y figuraient déjà. Les espaces de travail, la palette et l’OCR restaient secondaires. QuickPad ne montrait que quelques formats et ouvrait la galerie sur du texte brut sans aperçu.

- Reader suit une lecture de projet. Le premier écran montre une fenêtre de travail complète. La section suivante explique le dossier, la reprise et la lecture sur un document. Puis la galerie passe du résultat plein texte à la palette et d’une vraie page scannée au texte reconnu. La typographie éditoriale fait écho au document visible.
- QuickPad part du fichier à éditer. La vue JSON accompagne l’accroche, puis l’aperçu Markdown ouvre une galerie de huit formats. Le texte source reste le point commun. La composition et les titres sans empattement marquent la différence avec Reader.
- Les accents viennent des vraies icônes et interfaces. Les surfaces du site reprennent les tons neutres et les fontes existants. Sur mobile, une action donne accès à l’image haute définition. La palette affiche ses raccourcis sous forme de touches.
- La navigation est courte et bilingue. Les contenus applicatifs restent disponibles sans JavaScript. Les versions, les URL de téléchargement, la reprise après erreur et les notes suivent le mécanisme de découverte existant.

## Références de présentation

- Nova place la nature de l’outil et le téléchargement près du premier écran, puis montre les capacités dans des vues de l’application. La présentation de QuickPad reprend ce rythme de démonstration. [Panic Nova](https://nova.app/)
- Things présente le geste principal avant les détails, avec une place importante donnée à l’interface. Reader adopte cette progression entre ouvrir le dossier, retrouver un passage et reprendre la lecture. [Things](https://culturedcode.com/things/)
- iA Writer met en scène un vrai texte et un usage observable. QuickPad applique ce principe à un relevé de terrain commun à tous les aperçus. [iA Writer](https://ia.net/writer)
- Raycast illustre des actions concrètes avec une interface centrée sur la commande. La palette Reader rapproche les actions visibles des touches qui les déclenchent. [Raycast](https://www.raycast.com/)

## Inventaire de l’implémentation

L’inventaire regroupe les usages publics et les dépendances qui soutiennent les affirmations de la fiche. Les groupes peuvent recouvrir plusieurs menus et vues.

| Reader | Fonctionnement constaté | Place sur la fiche |
| --- | --- | --- |
| Espaces de travail | Ouverture d’un dossier, exploration hiérarchique, changement d’espace, restauration configurable des onglets et du document, iCloud Drive. | Hero et première section |
| Index et recherche | Recherche PDF, dossier ou espace, index stocké par espace, traitement de l’espace actif en arrière-plan, extraits et ouverture du document ou de la page. | Galerie et protocole |
| Commandes | Ouverture rapide, palette, sélection dans le dossier, commandes d’annotation et d’export, navigation avec `p:`, recherche d’espace avec `//`, sommaire et signets selon le préfixe. | Galerie avec raccourcis |
| Lecture | PDFKit, navigation, zoom, miniatures, sommaire, recherche et inspecteur, reprise de position, onglets par document et mode à document unique. | Hero, lecture et FAQ |
| Annotations | Surligner, souligner, barrer, ajouter un commentaire, inspecter les annotations, enregistrer ou enregistrer une copie, exporter les notes et signets en Markdown via la commande dédiée. | Section annotations |
| OCR | Vision reconnaît la page demandée. Le résultat ouvre une fenêtre séparée avec texte sélectionnable et copie. | Deux états réels dans la galerie |
| Bibliothèque | Activité récente, reprise, documents et espaces favoris, réorganisation par glisser-déposer, dossiers locaux. | Section bibliothèque |
| Réglages | Préférences de lecture, d’espace, de recherche, de restauration et d’apparence. | Thèmes du site et inventaire |

Sources primaires de Reader, [AppDelegate](https://github.com/gobelet69/iridecence-pdf-reader/blob/v2.5.0/Sources/IridescenceCore/AppDelegate.swift), [WorkspaceIndex](https://github.com/gobelet69/iridecence-pdf-reader/blob/v2.5.0/Sources/IridescenceCore/WorkspaceIndex.swift), [OCRService](https://github.com/gobelet69/iridecence-pdf-reader/blob/v2.5.0/Sources/IridescenceCore/OCRService.swift) et [version 2.5.0](https://github.com/gobelet69/iridecence-pdf-reader/releases/tag/v2.5.0).

| QuickPad | Fonctionnement constaté | Place sur la fiche |
| --- | --- | --- |
| Édition AppKit | Onglets, fichiers multiples, couleur syntaxique, numéros de ligne, ligne active, retour à la ligne, zoom de fonte, recherche et remplacement, saut de ligne, glisser-déposer, état et position du curseur. | Galerie Texte et section intégrité |
| Modes d’aperçu | Source, vue scindée et aperçu seul selon le type de fichier. | Galerie |
| Markdown | Rendu WebKit du Markdown implémenté par le parseur, avec tableaux, tâches, citations et blocs de code dans le jeu de capture. | Aperçu initial de la galerie |
| JSON | Arbre avec objets et tableaux, filtre, copie de valeurs et chemins, formatage et erreur de syntaxe côté inspecteur. | Hero et galerie |
| CSV et TSV | Parseur délimité, champs cités et grille AppKit. | Galerie |
| YAML, XML et TOML | Arbres de structure gérés par l’inspecteur. La prise en charge complète de toutes les subtilités de ces standards reste hors du texte public. | Galerie |
| HTML | Aperçu du fichier avec WebKit. | Galerie |
| Persistance | Détection binaire et d’encodage, UTF-8/UTF-16 et encodages hérités, LF/CRLF/CR, écriture atomique, vérification des changements externes avant enregistrement, indicateur de document modifié et copies séparées de récupération de session. | Intégrité et FAQ |
| Intégration Mac | Raccourcis, réglages d’éditeur, apparences, distribution macOS 13+ universelle. | Captures et installation |

Sources primaires de QuickPad, [Language](https://github.com/gobelet69/quickpad/blob/v1.2.2/Sources/QuickPad/Models/Language.swift), [Previews](https://github.com/gobelet69/quickpad/tree/v1.2.2/Sources/QuickPad/Previews), [Document](https://github.com/gobelet69/quickpad/blob/v1.2.2/Sources/QuickPad/Models/Document.swift), [MainWindowController](https://github.com/gobelet69/quickpad/blob/v1.2.2/Sources/QuickPad/Views/MainWindowController.swift) et [version 1.2.2](https://github.com/gobelet69/quickpad/releases/tag/v1.2.2).

## Captures et validation visuelle

Les captures ont été produites en compilant les classes AppKit/PDFKit/WebKit des révisions publiques et en rendant les fenêtres dans un processus de capture isolé. Le poste disposait d’Apple Silicon, mais la VM GUI partagée ne figurait pas dans Tart. Le rendu hors écran a permis d’obtenir les vues réelles dans les deux apparences, sans utiliser les documents utilisateur ni toucher aux exécutables installés. Les deux modes WebKit ont été inspectés après rendu. Une première exécution de Vision a remplacé le presse-papiers par le texte du document fictif via l’option native de copie automatique. Le banc final désactive explicitement la copie automatique.

- Reader utilise des PDF synthétiques avec texte, un sous-dossier de méthodes, une annotation et une page raster reconnue réellement par Vision. Le scénario de recherche renvoie six occurrences dans trois PDF.
- QuickPad utilise une note, un compte rendu Markdown, un relevé CSV, un rapport HTML et des fixtures JSON, YAML, XML et TOML. Les grandes captures web montrent le contenu à sa taille normale. Les fichiers d’origine sont uniquement des fixtures.
- Le contrôle donne douze captures web pleine page après, six tailles ou apparences par fiche, et les états de galerie séparés en anglais clair et français sombre. Les tailles examinées sont 1440, 1024, 768, 375 et 320 px. Les contrôles automatisés parcourent aussi les tailles entre 320 et 2560 px.

| Fiche | Avant, EN clair | Après, EN clair | Après, FR sombre | Après, FR 320 px |
| --- | --- | --- | --- | --- |
| Reader | [Avant](../redesign-evidence/baseline-iridescence-pdf-reader-1440-en-light.png) | [Après](../redesign-evidence/final-iridescence-pdf-reader-1440-en-light.png) | [Sombre](../redesign-evidence/final-iridescence-pdf-reader-1440-fr-dark.png) | [Mobile](../redesign-evidence/final-iridescence-pdf-reader-320-fr-light.png) |
| QuickPad | [Avant](../redesign-evidence/baseline-quickpad-1440-en-light.png) | [Après](../redesign-evidence/final-quickpad-1440-en-light.png) | [Sombre](../redesign-evidence/final-quickpad-1440-fr-dark.png) | [Mobile](../redesign-evidence/final-quickpad-320-fr-light.png) |

Les captures natives optimisées et les comparaisons Playwright sont conservées dans le dépôt. Les captures de revue et les journaux bruts restent dans `redesign-evidence`, à côté du checkout de travail.

## Mesures natives reproduites

Bancs existants exécutés sur Mac M2, 8 Go, à partir des sources publiques. Les temps Reader mesurent les étapes de WorkspaceIndex. Le scénario contient 2 900 petits PDF, deux PDF de 1 000 pages, un fichier corrompu et un deuxième espace. Les temps QuickPad mesurent la construction AppKit, l’ouverture et des opérations synchrones dans l’éditeur avec persistance de récupération. Le fichier Unicode fait 1 536 000 octets. Les résultats présentent le banc hors écran et ne mesurent ni le lancement Finder jusqu’au premier affichage, ni la latence clavier à l’écran. Les temps correspondent à un passage par scénario, sauf la médiane des douze insertions.

| Application | Opération | Résultat |
| --- | --- | ---: |
| Reader | Construction initiale | 1 936 ms |
| Reader | Rechargement depuis le cache | 675 ms |
| Reader | 8 recherches avec résultats | 11 ms |
| Reader | 8 recherches sans résultat | 288 ms |
| Reader | Mise à jour d’un fichier | 701 ms |
| Reader | Aller vers le second espace / retour | 1,8 ms / 686 ms |
| QuickPad | Construction de la fenêtre AppKit dans le banc | 957 ms |
| QuickPad | Ouverture du texte dans l’éditeur | 292 ms |
| QuickPad | Médiane des insertions avec récupération | 545 ms |
| QuickPad | Écritures de récupération à l’ouverture | 1 |

Les relevés bruts comprennent RSS courant et pic, empreinte physique et CPU cumulé. À l’ouverture du texte dans QuickPad, l’empreinte était d’environ 45 Mio et le RSS d’environ 99 Mio. Après les recherches avec résultats et sans résultat, Reader affichait environ 71 Mio d’empreinte et 63 Mio de RSS dans le banc d’indexation. Ces chiffres décrivent les processus de mesure. Le benchmark du site évite toute projection de RAM totale des applications. Le message CoreGraphics sur un PDF non valide est apparu pendant le scénario qui inclut volontairement un document corrompu.

## Performances du site et contrôles

Comparaison du build Astro de référence et du build final dans deux instances locales de Cloudflare Worker. Lighthouse mobile a exécuté un passage par URL avec son profil de limitation par défaut. Chromium a aussi mesuré cinq navigations par URL avec un contexte neuf à 1440 × 1000, en incluant le document HTML et les transferts jusqu’à stabilisation des requêtes. Les images hors écran restent chargées à la demande. Les temps sont propres à ce Mac et à la boucle locale.

| Mesure | Reader avant → après | QuickPad avant → après |
| --- | ---: | ---: |
| Performance Lighthouse mobile | 82 → 100 | 79 → 100 |
| LCP Lighthouse mobile | 3,51 s → 1,23 s (−65 %) | 3,81 s → 1,22 s (−68 %) |
| CLS Lighthouse mobile | 0,122 → 0 | 0,096 → 0 |
| Transfert Lighthouse mobile | 1 467 kB → 226 kB (−85 %) | 1 104 kB → 224 kB (−80 %) |
| TBT Lighthouse mobile | 241 ms → 0 ms | 331 ms → 0 ms |
| Transfert Chromium desktop, médiane | 1 991 kB → 415 kB (−79 %) | 1 104 kB → 324 kB (−71 %) |
| LCP Chromium desktop, médiane | 76 ms → 56 ms | 68 ms → 56 ms |
| Accessibilité, bonnes pratiques et SEO Lighthouse | 100 → 100 sur les trois axes | 100 → 100 sur les trois axes |

Le premier assemblage de la refonte avait augmenté le CLS. Le préchargement sélectif des fontes et la place réservée aux états du téléchargement ont corrigé ce déplacement dans le passage final. Les WebP adaptatifs ont réduit les transferts. La galerie ajoute un script court, sans bibliothèque côté client.

| Vérification | Résultat |
| --- | --- |
| Astro Check et build statique | Aucun diagnostic et 12 pages construites |
| Vitest | 149 tests réussis |
| Playwright desktop et mobile | 101 tests réussis, une répétition de comparaison visuelle ignorée sur mobile par configuration |
| Playwright Worker local | 4 tests réussis, dont les versions publiques et les anciennes routes redirigées |
| Captures de référence | Deux références produit mises à jour et comparaison rejouée sans commande de mise à jour |
| axe WCAG AA | Les douze vues publiques contrôlées dans les deux apparences, parmi les tests Playwright |
| Interactions | Galeries au clavier, thème, persistance de langue, ancres directes, texte disponible sans JavaScript, secours vers GitHub et reprise après erreur |
| Responsive et liens | Aucun débordement constaté de 320 à 2560 px dans la suite. Les liens internes testés aboutissent. |

## Publication et confiance

Reader 2.5.0, macOS 14+ Apple Silicon, et QuickPad 1.2.2, macOS 13+ Apple Silicon/Intel. Les endpoints de production ont retourné leurs DMG publics. Les deux fichiers téléchargés ont passé `shasum -a 256 -c SHA256SUMS.txt`. Les fiches donnent l’installation, la licence MIT, les notes et sommes de contrôle sur GitHub, ainsi que l’état réel de la distribution ad hoc et sans notarisation. Les URL canoniques et alternates EN/FR sont maintenues. Les aperçus sociaux utilisent les captures du produit et les accroches localisées. Les deux pages conservent les données `SoftwareApplication` et leurs entrées au sitemap.

## Changements et reproduction

- `src/components/pages/ProductPage.astro` organise les héros, les démonstrations, les mesures et l’installation. `src/i18n/products.ts` porte la copie des deux fiches.
- `src/components/apps/ProductDemo.astro` ajoute des onglets accessibles avec flèches, Début et Fin, ouverture par ancre et repli HTML complet. `AppScreenshot.astro`, `src/data/product-shots.ts` et `BaseLayout.astro` gèrent les variantes responsives, l’apparence et les liens d’agrandissement.
- `ProductJsonLd.astro` renseigne les aperçus et les liens d’offre et de licence. Les assets sociaux et natifs se trouvent dans `public/apps/*/product`.
- `scripts/product-captures` contient les jeux de capture, les deux bancs de rendu et les exports WebP et sociaux. Les tests de produit, langue, thème et captures Playwright ont été ajustés au rendu.
- La méthode `frontend-design-pro/landing-pages` a été réutilisée pour les parcours et la revue visuelle. Les outils de benchmark existants des deux applications, Chromium, Playwright, axe et Lighthouse complètent la validation. Le projet garde ses dépendances existantes.

Depuis le dépôt web, avec Xcode, Python 3, `cwebp` et Chromium Playwright installés :

```sh
scripts/product-captures/run.sh /chemin/reader /chemin/quickpad /tmp/product-captures
python3 scripts/product-captures/export.py /tmp/product-captures
node scripts/product-captures/social.mjs
```

Le script de capture Swift compile les révisions passées en arguments. Il faut donc sélectionner les tags de distribution avant de recréer les images.

## Limites et affirmations écartées

- Les captures reflètent les interfaces anglaises des applications. Les textes, légendes, attributs alternatifs et commandes du site sont bilingues.
- Le scénario Reader montre la hiérarchie de Field Notes et deux espaces épinglés dans la bibliothèque. Le changement d’espace est confirmé par le banc WorkspaceIndex. Les profils iCloud réels restent hors de la validation de ce site.
- L’OCR produit du texte copiable. Les promesses de couche de texte permanente et d’export TXT direct du panneau ont été écartées après lecture de l’implémentation.
- Les captures du système de fichiers et le contrôle de contraste ont été réalisés avec des données synthétiques. La navigation avec VoiceOver sur un Mac interactif et une campagne Instruments prolongée ne font pas partie des mesures reproduites ici.
- Les limites des parseurs YAML/TOML, la compatibilité exhaustive GFM et l’absence totale de communication réseau ne figurent pas dans les promesses publiques. Les mesures de terrain des Core Web Vitals et les comparatifs concurrents sont également écartés.
