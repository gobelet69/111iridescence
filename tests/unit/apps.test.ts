import { describe, expect, it } from 'vitest';
import { apps, getApp, getApps } from '../../src/data/apps';

describe('macOS app catalog', () => {
  it('keeps a unique, deliberate product order', () => {
    expect(apps.map((app) => app.slug)).toEqual([
      'iridescence-pdf-reader',
      'quickpad',
    ]);
    expect(new Set(apps.map((app) => app.slug)).size).toBe(2);
  });

  it('shares product facts while localizing every editorial field', () => {
    const english = getApp('quickpad', 'en');
    const french = getApp('quickpad', 'fr');

    expect(english.repository).toBe(french.repository);
    expect(english.icon).toBe(french.icon);
    expect(english.tagline).toBe('Open instantly. Edit without friction.');
    expect(french.tagline).toBe('Ouvrez instantanément. Éditez sans friction.');
    expect(getApps('en')).toHaveLength(getApps('fr').length);
    expect(getApps('en').every((app) => app.description && app.features.every((feature) => feature.description))).toBe(true);
  });

  it('describes PDF Reader from its verified repository contract', () => {
    const app = getApp('iridescence-pdf-reader');

    expect(app).toMatchObject({
      name: 'Iridescence PDF Reader',
      repository: 'gobelet69/iridecence-pdf-reader',
      compatibility: 'macOS 14 ou version ultérieure',
      architecture: 'Apple Silicon',
      publicationStatus: 'available',
      releasePolicy: {
        acceptedAssets: ['dmg', 'macos-zip'],
      },
    });
    expect(app.screenshots.map((image) => image.src)).toEqual(expect.arrayContaining([
      '/apps/iridescence-pdf-reader/reader-workspace-light.png',
      '/apps/iridescence-pdf-reader/annotations.png',
      '/apps/iridescence-pdf-reader/palette-command.png',
      '/apps/iridescence-pdf-reader/ocr-panel.png',
    ]));
    expect(app.sections.map((section) => section.id)).toEqual(expect.arrayContaining([
      'workspaces',
      'reading',
      'command-palette',
      'ocr',
    ]));
  });

  it('describes QuickPad as a native Swift 6 and AppKit text editor', () => {
    const app = getApp('quickpad');

    expect(app).toMatchObject({
      name: 'QuickPad',
      repository: 'gobelet69/quickpad',
      compatibility: 'macOS 13 ou version ultérieure',
      architecture: 'Apple Silicon et Intel',
      publicationStatus: 'available',
      releasePolicy: {
        acceptedAssets: ['universal-dmg', 'dmg'],
      },
    });
    expect(app.features.map((feature) => feature.title)).toEqual(expect.arrayContaining([
      'Démarrage sous 100 ms',
      'Aperçus structurés',
      'Écriture atomique',
    ]));
  });

  it('rejects an unknown product instead of silently returning another app', () => {
    expect(() => getApp('unknown-app')).toThrow('Unknown app slug: unknown-app');
  });
});
