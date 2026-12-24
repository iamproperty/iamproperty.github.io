import { describe, expect, it } from './test.ts';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { openBrowser } from '../../../local_modules/visual-snapshot-browser.cjs';

describe('Visual snapshot browser', () => {
  it('reports browser startup errors and releases the profile', async () => {
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'snapshot-browser-test-'));
    const previous = process.env.CHROME_BIN;
    process.env.CHROME_BIN = process.execPath;
    try {
      let message = '';
      try {
        await openBrowser(profile);
      } catch (error) {
        message = error.message;
      }
      expect(message.includes('Chrome exited with code'));
      expect(message.includes('Chrome stderr:'));
    } finally {
      if (previous === undefined) delete process.env.CHROME_BIN;
      else process.env.CHROME_BIN = previous;
      fs.rmSync(profile, { recursive: true, force: true });
    }
  });
});
