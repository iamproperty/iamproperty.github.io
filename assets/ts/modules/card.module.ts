export const cardHTML = `<div class="wrapper">
  <div class="card__head" part="head">
    <slot name="head"></slot>
  </div>
  <div class="card__badges"><slot name="badges"></slot></div>
  <slot name="checkbox" class="activate-prevent-hover"></slot>
  <div class="card__body" part="body">
    <slot></slot>
    <slot name="secondary" part="secondary"></slot>
  </div>
  <div class="card__details" part="details">
    <slot name="details"></slot>
  </div>
  <div class="card__footer" part="footer">
    <slot name="footer"></slot>
  </div>
</div>`;

const getCardPart = <T extends Element>(cardComponent: HTMLElement, selector: string): T | null =>
  cardComponent.shadowRoot?.querySelector<T>(selector) || null;

export const renderCardTotal = (cardComponent: HTMLElement, total: string | number | null): void => {
  const body = getCardPart<HTMLDivElement>(cardComponent, '.card__body');
  if (!body) return;
  const existing = body.querySelector<HTMLDivElement>('.card__total');
  const showTotal = cardComponent.hasAttribute('data-total');
  const showIcon = !showTotal && !!cardComponent.querySelector('[slot="total-icon"]');

  if (!showTotal && !showIcon) {
    existing?.remove();
    return;
  }

  const output = existing || document.createElement('div');
  if (!existing) output.className = 'card__total';
  if (showIcon) {
    if (!output.querySelector('slot[name="total-icon"]')) {
      const slot = document.createElement('slot');
      slot.setAttribute('name', 'total-icon');
      output.textContent = '';
      output.appendChild(slot);
    }
  } else if (typeof total === 'string') {
    // Other card variants still accept display strings.
    output.innerHTML = total;
  } else {
    output.textContent = total === null ? '' : String(total);
  }

  if (!existing) body.appendChild(output);
};

export const setupCard = (
  cardComponent: HTMLElement,
  total: string | number | null = cardComponent.getAttribute('data-total')
): void => {
  cardComponent.classList.add('card');
  const cardHead = getCardPart<HTMLDivElement>(cardComponent, '.card__head');
  const cardBadges = getCardPart<HTMLDivElement>(cardComponent, '.card__badges');

  if (cardComponent.hasAttribute('data-image')) {
    cardHead?.insertAdjacentHTML(
      'beforeend',
      `<img src="${cardComponent.getAttribute('data-image') || ''}" alt="" loading="lazy" part="image" />`
    );
  }

  renderCardTotal(cardComponent, total);

  if (!cardComponent.querySelector('[slot="badges"]')) {
    cardBadges?.classList.add('empty');
  } else {
    cardBadges?.classList.remove('empty');
  }
};
