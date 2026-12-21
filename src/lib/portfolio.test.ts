import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CASE_STUDIES,
  CRAFT_PILLARS,
  DECK_CARDS,
  EXPERIENCE_ROWS,
  ROUTE_LIST,
  SITE,
} from '../data/portfolio';

describe('portfolio content hygiene and assets', () => {
  const serialized = JSON.stringify({
    SITE,
    ROUTE_LIST,
    CASE_STUDIES,
    CRAFT_PILLARS,
    EXPERIENCE_ROWS,
  });

  it('contains zero middots or double slashes in copy', () => {
    expect(serialized).not.toContain('·');
    // Ignore URLs https:// when checking for decorative double-slash tokens
    const withoutUrls = serialized.replace(/https?:\/\//g, '');
    expect(withoutUrls).not.toContain('//');
  });

  it('does not expose private employer names', () => {
    expect(serialized).not.toMatch(/Prefeitura/i);
    expect(serialized).not.toMatch(/Bom Jardim/i);
    expect(serialized).not.toMatch(/Cultura Inglesa/i);
    expect(serialized).not.toMatch(/Wynncraft/i);
  });

  it('has 5 deck cards and valid referenced public images', () => {
    expect(DECK_CARDS).toHaveLength(5);

    const publicDir = path.resolve(process.cwd(), 'public');
    expect(fs.existsSync(path.join(publicDir, SITE.portraitUrl.slice(1)))).toBe(true);
    const resumePath = path.join(publicDir, SITE.resumeUrl.slice(1));
    expect(fs.existsSync(resumePath)).toBe(true);
    expect(fs.statSync(resumePath).size).toBeGreaterThan(1000);

    for (const study of Object.values(CASE_STUDIES)) {
      for (const sheet of study.sheets) {
        if (sheet.src) {
          expect(fs.existsSync(path.join(publicDir, sheet.src.slice(1)))).toBe(true);
        }
      }
    }
  });
});
