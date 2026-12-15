import { JSDOM } from 'jsdom';
import { it, expect } from './test.ts';

it('keeps menu, account and search controls working after reconnecting the same nav', async () => {
  const dom = new JSDOM('<body></body>', { url: 'https://one.iamproperty.com' });
  const globals = ['window', 'document', 'HTMLElement'];
  const originals = globals.map((key) => Object.getOwnPropertyDescriptor(globalThis, key));
  for (const key of globals) Object.defineProperty(globalThis, key, { value: dom.window[key], configurable: true, writable: true });
  dom.window.matchMedia = (() => ({ matches: true, addEventListener(): void {} })) as typeof window.matchMedia;
  try {
    const { default: Nav } = await import('../components/nav/nav.component.ts');
    dom.window.customElements.define('iam-nav', Nav);
    for (const withAccount of [true, false]) {
      const nav = document.createElement('iam-nav');
      nav.innerHTML = '<a slot="search">Search</a>' + (withAccount ? '<a slot="account" href="/logout">Logout</a>' : '');
      document.body.append(nav);
      for (let connection = 0; connection < 3; connection++) {
        const menuButton = nav.shadowRoot.querySelector('#btn-menu') as HTMLElement;
        menuButton.click();
        expect(nav.shadowRoot.querySelector('.menu').classList.contains('open'));
        menuButton.click();
        expect(!nav.shadowRoot.querySelector('.menu').classList.contains('open'));
        if (withAccount) {
          const account = nav.shadowRoot.querySelector('#btn-menu-account') as HTMLElement;
          account.click();
          expect(nav.shadowRoot.querySelector('.nav--menu').classList.contains('open'));
          account.click();
          expect(!nav.shadowRoot.querySelector('.nav--menu').classList.contains('open'));
        }
        expect(nav.shadowRoot.querySelectorAll('#search-dialog').length === 1);
        (nav.shadowRoot.querySelector('#search-button') as HTMLElement).click();
        expect(nav.shadowRoot.querySelector('#search-dialog').hasAttribute('open'));
        (nav.shadowRoot.querySelector('#search-close') as HTMLElement).click();
        expect(!nav.shadowRoot.querySelector('#search-dialog').hasAttribute('open'));
        nav.remove();
        document.body.append(nav);
      }
      nav.remove();
    }
  } finally {
    dom.window.close();
    globals.forEach((key, index) => {
      if (originals[index]) Object.defineProperty(globalThis, key, originals[index]);
      else delete globalThis[key];
    });
  }
});
