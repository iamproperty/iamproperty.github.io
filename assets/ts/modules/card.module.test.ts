import { describe, expect, it } from './test.ts';
import { createElement, installTestDom } from './test-dom.ts';
import { append } from './test-utils.ts';
import { renderCardTotal, setupCard } from './card.module.ts';

installTestDom();

describe('Card module', () => {
  it('hydrates image, total and empty badge state', () => {
    const card = createElement('iam-card', { dataImage: '/test.jpg', dataTotal: '42' });
    card.shadowRoot = createElement('shadow-root');
    const head = createElement('div', { class: 'card__head' });
    const body = createElement('div', { class: 'card__body' });
    const badges = createElement('div', { class: 'card__badges' });
    append(card.shadowRoot, head, badges, body);

    setupCard(card);

    expect(card.classList.contains('card'));
    expect(head.innerHTML.includes('/test.jpg'));
    expect(body.innerHTML.includes('42'));
    expect(badges.classList.contains('empty'));
  });

  it('renders numeric zero and restores the icon when the total is removed', () => {
    const card = createElement('iam-card', { dataTotal: '0' });
    const body = createElement('div', { class: 'card__body' });
    card.shadowRoot = createElement('shadow-root');
    card.shadowRoot.appendChild(body);
    card.appendChild(createElement('span', { slot: 'total-icon' }));

    setupCard(card, 0);
    expect(body.querySelector('.card__total')?.textContent === '0');

    renderCardTotal(card, null);
    expect(body.querySelector('.card__total')?.textContent === '');
    expect(!body.querySelector('slot'));

    card.removeAttribute('data-total');
    renderCardTotal(card, null);
    expect(body.querySelector('slot[name="total-icon"]'));
  });
});
