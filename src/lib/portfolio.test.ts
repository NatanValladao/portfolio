import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CASE_STUDIES,
  DECK_CARDS,
  PORTFOLIO_BY_LOCALE,
  SITE,
} from '../data/portfolio';

describe('portfolio content hygiene and assets', () => {
  const serializedEn = JSON.stringify(PORTFOLIO_BY_LOCALE.en);
  const serializedPt = JSON.stringify(PORTFOLIO_BY_LOCALE.pt);

  it('contains zero middots or double slashes in EN and PT copy', () => {
    for (const serialized of [serializedEn, serializedPt]) {
      expect(serialized).not.toContain('·');
      // Ignore URLs https:// when checking for decorative double-slash tokens
      const withoutUrls = serialized.replace(/https?:\/\//g, '');
      expect(withoutUrls).not.toContain('//');
    }
  });

  it('does not expose private employer names in EN or PT copy', () => {
    for (const serialized of [serializedEn, serializedPt]) {
      expect(serialized).not.toMatch(/Prefeitura/i);
      expect(serialized).not.toMatch(/Bom Jardim/i);
      expect(serialized).not.toMatch(/Cultura Inglesa/i);
      expect(serialized).not.toMatch(/Wynncraft/i);
    }
  });

  it('keeps EN resume on /resume.pdf and PT resume on /curriculo.pdf', () => {
    expect(SITE.resumeUrl).toBe('/resume.pdf');
    expect(PORTFOLIO_BY_LOCALE.en.site.resumeUrl).toBe('/resume.pdf');
    expect(PORTFOLIO_BY_LOCALE.pt.site.resumeUrl).toBe('/curriculo.pdf');
  });

  it('has 5 deck cards and valid referenced public images and resumes', () => {
    expect(DECK_CARDS).toHaveLength(5);
    expect(PORTFOLIO_BY_LOCALE.pt.deckCards).toHaveLength(5);

    const publicDir = path.resolve(process.cwd(), 'public');
    expect(fs.existsSync(path.join(publicDir, SITE.portraitUrl.slice(1)))).toBe(true);

    for (const localeContent of Object.values(PORTFOLIO_BY_LOCALE)) {
      const resumePath = path.join(publicDir, localeContent.site.resumeUrl.slice(1));
      expect(fs.existsSync(resumePath)).toBe(true);
      expect(fs.statSync(resumePath).size).toBeGreaterThan(1000);
    }

    for (const study of Object.values(CASE_STUDIES)) {
      for (const sheet of study.sheets) {
        if (sheet.src) {
          expect(fs.existsSync(path.join(publicDir, sheet.src.slice(1)))).toBe(true);
        }
      }
    }
  });
});
