import type { AppDefinition, AppSlug } from './apps';

export type AppEditorial = Pick<AppDefinition,
  'tagline' | 'description' | 'longDescription' | 'compatibility' | 'architecture' |
  'primaryScreenshot' | 'screenshots' | 'features' | 'sections' | 'seo'>;

export const englishAppContent: Record<AppSlug, AppEditorial> = {
  'iridescence-pdf-reader': {
    tagline: 'Read quickly. Stay focused.',
    description: 'A native PDF reader for macOS, designed for fast, fluid, distraction-free reading.',
    longDescription: 'Open one document or an entire workspace, find what you need instantly, and annotate without leaving a distinctly macOS interface.',
    compatibility: 'macOS 14 or later',
    architecture: 'Apple Silicon',
    primaryScreenshot: { src: '/apps/iridescence-pdf-reader/reader-workspace-light.png', alt: 'Iridescence PDF Reader main window with a workspace, document, and inspector.', width: 2360, height: 1440, dark: { src: '/apps/iridescence-pdf-reader/reader-workspace-dark.png', width: 2360, height: 1440 } },
    screenshots: [
      { src: '/apps/iridescence-pdf-reader/reader-workspace-light.png', alt: 'Iridescence PDF Reader workspace with its document list and page thumbnails.', width: 2360, height: 1440, dark: { src: '/apps/iridescence-pdf-reader/reader-workspace-dark.png', width: 2360, height: 1440 }, caption: 'A document, its folder, and its navigation in one window.' },
      { src: '/apps/iridescence-pdf-reader/tabs.png', alt: 'Several PDF documents open in native tabs.', width: 2360, height: 1440, dark: { src: '/apps/iridescence-pdf-reader/tabs-dark.png', width: 2360, height: 1440 }, caption: 'Each tab keeps its position, zoom level, and annotations.' },
      { src: '/apps/iridescence-pdf-reader/annotations.png', alt: 'An annotation and the comments list in the inspector.', width: 2360, height: 1440, dark: { src: '/apps/iridescence-pdf-reader/annotations-dark.png', width: 2360, height: 1440 }, caption: 'Highlights, underlines, strikeouts, and PDFKit comments.' },
      { src: '/apps/iridescence-pdf-reader/search.png', alt: 'Full-text search results in the inspector beside the PDF.', width: 2360, height: 1440, dark: { src: '/apps/iridescence-pdf-reader/search-dark.png', width: 2360, height: 1440 } },
      { src: '/apps/iridescence-pdf-reader/favorites.png', alt: 'Library favourites grid with three PDFs and a pinned workspace.', width: 2360, height: 385, dark: { src: '/apps/iridescence-pdf-reader/favorites-dark.png', width: 2360, height: 385 } },
      { src: '/apps/iridescence-pdf-reader/palette-command.png', alt: 'A command palette inspired by Spotlight.', width: 1240, height: 814, caption: 'Commands, search, files, and pages from the keyboard.' },
      { src: '/apps/iridescence-pdf-reader/ocr-panel.png', alt: 'Text recognized by Apple Vision in the OCR panel.', width: 1080, height: 840, caption: 'Text from a scanned page becomes selectable, copyable, and exportable.' },
      { src: '/apps/iridescence-pdf-reader/settings.png', alt: 'Native Iridescence PDF Reader settings.', width: 1200, height: 800, dark: { src: '/apps/iridescence-pdf-reader/settings-dark.png', width: 1200, height: 800 }, caption: 'Reading, workspaces, and privacy remain configurable.' },
    ],
    features: [
      { title: 'Truly native', description: 'Rust talks directly to AppKit and PDFKit: no Electron and no web layer.' },
      { title: 'Workspaces', description: 'Browse folders, follow iCloud status, and index PDFs in the background.' },
      { title: 'Multiple documents', description: 'Independent tabs retain position, zoom, history, and changes.' },
      { title: 'Active reading', description: 'Outline, thumbnails, search, bookmarks, annotations, and comments stay close.' },
      { title: 'Quick palette', description: 'Open a command, file, search, or page as you would in Spotlight.' },
      { title: 'Apple Vision OCR', description: 'Recognize scanned text locally and export it as TXT.' },
    ],
    sections: [
      { id: 'workspaces', title: 'Your folders become reading spaces', description: 'Open an entire folder, browse its hierarchy, and let macOS download the required iCloud items.', screenshot: '/apps/iridescence-pdf-reader/reader-workspace-light.png' },
      { id: 'reading', title: 'Read, navigate, annotate', description: 'Thumbnails, outline, search, bookmarks, and PDFKit annotations organize the work without covering the document.', screenshot: '/apps/iridescence-pdf-reader/annotations.png' },
      { id: 'command-palette', title: 'Find anything from the keyboard', description: 'The palette combines actions, full-text search, page navigation, recent documents, and workspace files.', screenshot: '/apps/iridescence-pdf-reader/palette-command.png' },
      { id: 'ocr', title: 'Make scanned text accessible', description: 'Apple Vision recognizes a page on demand on your Mac. Copy or save the result without a remote service.', screenshot: '/apps/iridescence-pdf-reader/ocr-panel.png' },
    ],
    seo: { title: 'Iridescence PDF Reader for macOS', description: 'A native macOS PDF reader with workspaces, tabs, annotations, command palette, Apple Vision OCR, and iCloud Drive.', image: '/apps/iridescence-pdf-reader/og.png' },
  },
  'quickpad': {
    tagline: 'Open instantly. Edit without friction.',
    description: 'An ultra-fast native macOS text editor and structured file inspector, built with Swift 6 and AppKit.',
    longDescription: 'Cold-launch in under 100 ms with an ~8 MB memory footprint, stream 100 MB logs without blocking, and inspect Markdown, JSON trees, and RFC 4180 CSV tables side by side.',
    compatibility: 'macOS 13 or later',
    architecture: 'Apple Silicon and Intel',
    primaryScreenshot: { src: '/apps/quickpad/quickpad-main.png', alt: 'QuickPad window with a Markdown document and several tabs.', width: 2480, height: 1220, caption: 'QuickPad 1.2.1', dark: { src: '/apps/quickpad/quickpad-main-dark.png', width: 2480, height: 1220 } },
    screenshots: [
      { src: '/apps/quickpad/quickpad-main.png', alt: 'QuickPad text editor with multiple tabs.', width: 2480, height: 1220, dark: { src: '/apps/quickpad/quickpad-main-dark.png', width: 2480, height: 1220 }, caption: 'An open Markdown document and an unsaved draft.' },
      { src: '/apps/quickpad/quickpad-json.png', alt: 'QuickPad JSON tree inspector with instant filtering and JSON path extraction.', width: 2480, height: 1220, dark: { src: '/apps/quickpad/quickpad-json-dark.png', width: 2480, height: 1220 }, caption: 'Interactive JSON hierarchy with instant filtering and path copying.' },
      { src: '/apps/quickpad/quickpad-markdown.png', alt: 'Markdown source on the left and rendered preview on the right.', width: 2480, height: 1220, dark: { src: '/apps/quickpad/quickpad-markdown-dark.png', width: 2480, height: 1220 } },
      { src: '/apps/quickpad/quickpad-csv.png', alt: 'CSV source and structured table side by side.', width: 2480, height: 1220, dark: { src: '/apps/quickpad/quickpad-csv-dark.png', width: 2480, height: 1220 } },
    ],
    features: [
      { title: 'Sub-100 ms Startup', description: 'Built in pure Swift 6 and AppKit: under 9 MB idle RAM footprint and 0% idle CPU usage.' },
      { title: 'Structured Previews', description: 'Live GFM Markdown preview, interactive JSON tree inspector, and RFC 4180 CSV grid.' },
      { title: '100 MB File Streaming', description: 'Open massive logs and data dumps in under 50 ms without blocking the main thread.' },
      { title: 'Universal Text Integrity', description: 'Automatic UTF-8, UTF-16, and ISO-8859-1 detection, LF/CRLF preservation, and binary guards.' },
      { title: 'Atomic Writes', description: 'Crash-resilient staging writes ensure destination files are never corrupted on save.' },
      { title: '100% Local & Private', description: 'Zero telemetry, zero network requests, and zero background daemons.' },
    ],
    sections: [
      { id: 'speed', title: 'Instant responsiveness at any file size', description: 'QuickPad launches immediately and streams 100 MB files in under 50 milliseconds through its native AppKit text engine.', screenshot: '/apps/quickpad/quickpad-main.png' },
      { id: 'inspectors', title: 'Inspect Markdown, JSON, and CSV side by side', description: 'Switch seamlessly between source, split view, and dedicated inspectors to navigate JSON trees or 100,000-row CSV tables.', screenshot: '/apps/quickpad/quickpad-json.png' },
      { id: 'integrity', title: 'Your files stay intact from the first byte to the last', description: 'Every save uses atomic file replacement while preserving original character encodings and line endings.', screenshot: '/apps/quickpad/quickpad-main.png' },
    ],
    seo: { title: 'QuickPad for macOS', description: 'Ultra-fast native macOS text editor in Swift 6 and AppKit with live Markdown preview, JSON/CSV inspectors, and atomic writes.', image: '/apps/quickpad/og.png' },
  },
};
