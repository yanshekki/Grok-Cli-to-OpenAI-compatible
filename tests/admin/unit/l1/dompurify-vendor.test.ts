/**
 * Vendored DOMPurify 3.5.1 pin + Admin call-site.
 *
 * happy-dom 15 cannot host DOMPurify's sanitizer (returns unsanitized HTML).
 * Behavioral checks for 3.5.1 (html profile + SAFE_FOR_TEMPLATES reparse,
 * plus 3.5.1 notes that Admin does not use: WHOLE_DOCUMENT / RETURN_DOM /
 * IN_PLACE / DOM-node roots) were run once under jsdom against this vendored
 * file; CI asserts the pin and that Admin still sanitizes string input with
 * USE_PROFILES.html.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = process.cwd();

describe('vendored DOMPurify 3.5.1', () => {
  it('official minified 3.5.1 header and version comment', () => {
    const min = readFileSync(
      path.join(root, 'public/admin/vendor/purify.min.js'),
      'utf8',
    );
    expect(min.startsWith('/*! @license DOMPurify 3.5.1 |')).toBe(true);
    expect(min).toContain('github.com/cure53/DOMPurify/blob/3.5.1/LICENSE');
    expect(min).not.toContain('DOMPurify 3.5.0');
    expect(min).not.toContain('DOMPurify 3.4.');

    const html = readFileSync(path.join(root, 'public/admin/index.html'), 'utf8');
    expect(html).toContain('dompurify@3.5.1');
    expect(html).toContain('/admin/vendor/purify.min.js');
  });

  it('Admin chat markdown uses string input + html profile, not SAFE_FOR_TEMPLATES / IN_PLACE / WHOLE_DOCUMENT / RETURN_DOM', () => {
    const deps = readFileSync(
      path.join(root, 'admin/src/pages/chat/deps.ts'),
      'utf8',
    );
    expect(deps).toContain('purify.sanitize(html, {');
    expect(deps).toContain('USE_PROFILES: { html: true }');
    expect(deps).toContain("ADD_ATTR: ['target', 'rel']");
    expect(deps).toContain('sanitize: (h: string, o?: object) => string');
    expect(deps).not.toContain('SAFE_FOR_TEMPLATES');
    expect(deps).not.toContain('IN_PLACE');
    expect(deps).not.toContain('WHOLE_DOCUMENT');
    expect(deps).not.toContain('RETURN_DOM');
    expect(deps).not.toContain('RETURN_DOM_FRAGMENT');
    expect(deps).not.toContain('CUSTOM_ELEMENT_HANDLING');
  });
});
