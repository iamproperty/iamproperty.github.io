import { JSDOM } from 'jsdom';
import { describe, expect, it } from './test.ts';

const globals = ['window', 'document', 'HTMLElement', 'customElements', 'Event', 'CustomEvent', 'MouseEvent'];

const withDom = async (run: (dom: JSDOM) => Promise<void>): Promise<void> => {
  const dom = new JSDOM('<!doctype html><html><body></body></html>');
  const originals = globals.map((key) => Object.getOwnPropertyDescriptor(globalThis, key));
  globals.forEach((key) =>
    Object.defineProperty(globalThis, key, { value: dom.window[key], configurable: true, writable: true })
  );

  try {
    await run(dom);
  } finally {
    globals.forEach((key, index) => {
      if (originals[index]) Object.defineProperty(globalThis, key, originals[index]);
      else delete globalThis[key];
    });
  }
};

describe('Modal backdrop', () => {
  it('closes from the backdrop, but not from a keyboard click on its content', async () => {
    await withDom(async (dom) => {
      const { default: iamModal } = await import('../components/modal/modal.component.ts');
      dom.window.customElements.define('iam-modal', iamModal);
      dom.window.document.body.innerHTML = '<iam-modal id="example"><button type="button">Content</button></iam-modal>';

      const modal = dom.window.document.querySelector('iam-modal');
      const dialog = modal.shadowRoot.querySelector('dialog');
      dialog.close = (): void => dialog.removeAttribute('open');
      dialog.getBoundingClientRect = (): DOMRect => new dom.window.DOMRect(100, 100, 400, 300);
      dialog.setAttribute('open', '');

      // Enter and Space click a button at 0,0
      const click = (): Event => new dom.window.MouseEvent('click', { bubbles: true, composed: true });

      modal.querySelector('button').dispatchEvent(click());
      expect(dialog.hasAttribute('open') === true);

      dialog.dispatchEvent(click());
      expect(dialog.hasAttribute('open') === false);
    });
  });
});
