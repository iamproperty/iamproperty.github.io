import { createWidgets, createWidgetRows, attachDragEvents, attachDragEventsToRows, attachResizeEvents, normalizeWidgetHeights, updateWidgetData, updateWidgetRows } from '../../modules/widgets';

class iamDashboard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });

    const assetLocation = document.body.hasAttribute('data-assets-location')
      ? document.body.getAttribute('data-assets-location')
      : '/assets';

    const loadCSS = `@import "${assetLocation}/css/components/dashboard.component.css";`;
    const template = document.createElement('template');
    template.innerHTML = /* HTML */`
    <style>
    ${loadCSS}
    </style>
    <div class="container wrapper sub-grid" part="wrapper">
      <slot name="title"></slot>
      <slot name="button"></slot>
      <slot name="search"></slot>
      <div id="insight-wrapper">
        <slot name="insight"></slot>
      </div>
      <div class="widget-wrapper">
        <!-- Initial widget row template, will be dynamically updated and split into multiple rows by JavaScript -->
        <div id="startup-widget-row" class="widget-row sub-grid">
          <slot name="widget"></slot>
        </div>
      </div>
      <slot></slot>
    </div>
    `;
    this.shadowRoot.appendChild(template.content.cloneNode(true));
  }

  private loadWidgetSetting<T extends object>(
    name: string,
    fallback: T,
    aliases: string[] = [],
    normalize?: (value: T) => T
  ): T {
    const id = this.getAttribute('id');
    const names = [name, ...aliases];
    const storageKey = id === null ? null : `#${id}-${name}`;
    const storedKeys = storageKey ? [storageKey, ...names.map(key => `${key}-${id}`)] : [];
    const candidates = storedKeys.map(key => ({
      raw: window.localStorage.getItem(key),
      legacy: key !== storageKey,
    }));
    names.forEach(key => candidates.push({ raw: this.getAttribute(`data-${key}`), legacy: false }));

    for (const { raw, legacy } of candidates) {
      if (raw === null) continue;

      let value: T;
      try {
        value = JSON.parse(raw);
      } catch {
        continue;
      }
      if (!value || typeof value !== 'object' || Array.isArray(value) !== Array.isArray(fallback)) continue;
      // Older dashboard startup code could save an empty width map before finding the saved layout.
      if (name === 'widget-widths' && Object.keys(value).length === 0) continue;

      const setting = normalize ? normalize(value) : value;
      if (legacy && storageKey) window.localStorage.setItem(storageKey, JSON.stringify(setting));
      return setting;
    }

    return fallback;
  }

  connectedCallback(): void {

    // #region fix carousel slot
    const slot = this.shadowRoot.querySelector("slot[name='insight']");
    const elements = slot.assignedElements({ flatten: true });

    elements.forEach((el) => {
      el.removeAttribute('slot');
      slot?.insertAdjacentElement('afterend', el);
    });
    slot.remove();

    const insightWrapper = this.shadowRoot.querySelector("div#insight-wrapper");

    if (insightWrapper) {

      const carousel = document.createElement('iam-carousel');
      carousel.setAttribute('data-smcols', '2');
      carousel.setAttribute('data-mdcols', '4');
      carousel.setAttribute('data-lgcols', '4');
      while (insightWrapper.firstChild) {
        carousel.appendChild(insightWrapper.firstChild);
      }
      insightWrapper.appendChild(carousel);
    }
    // #endregion




    // #region widgets
    const slottedItems = Array.from(this.querySelectorAll('[slot="widget"]')) as HTMLElement[];

    let errorCount = 0;
    slottedItems.forEach((el, index) => {
      if(!el.hasAttribute('id')) {

        console.error(`Widget at index ${index} is missing id attribute: `, el);
        errorCount++;
      }
    });
    if (errorCount > 0) {
      console.error(`Total widgets missing id attribute: ${errorCount}`);
      return;
    }

    console.log('All widgets have valid id attributes');
    const widgetWrapper = this.shadowRoot.querySelector('.widget-wrapper') as HTMLElement;

    const widgetOrder = this.loadWidgetSetting<string[]>('widget-order', []);
    const widgetWidths = this.loadWidgetSetting<Record<string, string>>('widget-widths', {}, ['widget-sizes']);
    const widgetHeights = this.loadWidgetSetting<Record<string, string | number>>('widget-heights', {}, [], normalizeWidgetHeights);
    const widgetRowsData = this.loadWidgetSetting<string[][]>('widget-rows', []);

    const widgets = createWidgets(slottedItems, widgetOrder, widgetWidths);
    const widgetRows = createWidgetRows(widgets, widgetRowsData, widgetHeights);

    widgetWrapper.innerHTML = '';

    widgetRows.forEach(row => widgetWrapper.appendChild(row));

    attachDragEventsToRows(this, widgetWrapper, widgetRows);
    attachDragEvents(this, widgetWrapper, widgets);

    this.addEventListener('update-widget-data', () => {

      updateWidgetRows(this, widgetWrapper);
      updateWidgetData(this, widgetWrapper);
    });
    attachResizeEvents(this, widgetWrapper, widgets);

    // #endregion widgets
  }

  static get observedAttributes(): Array<string> {
    return ['data-widget-order', 'data-widget-widths', 'data-widget-heights', 'data-widget-rows'];
  }

  attributeChangedCallback(attrName, oldVal, newVal): void {

    if(!newVal || newVal === oldVal) return;

    switch (attrName) {
      case 'data-widget-order': {

        window.dispatchEvent(new CustomEvent('widget-order-changed', {
          detail: {
            order: JSON.parse(newVal ?? '[]')
          }
        }));

        if(this.hasAttribute('id'))
          window.localStorage.setItem(`#${this.getAttribute('id')}-widget-order`, JSON.stringify(JSON.parse(newVal ?? '[]')));

        break;
      }
      case 'data-widget-widths':
      case 'data-widget-heights': {
        const dimension = attrName === 'data-widget-widths' ? 'widths' : 'heights';
        const parsedValues = JSON.parse(newVal);
        const values = dimension === 'heights' ? normalizeWidgetHeights(parsedValues ?? {}) : parsedValues;
        window.dispatchEvent(new CustomEvent(`widget-${dimension}-changed`, {
          detail: { [dimension]: values }
        }));

        if(this.hasAttribute('id'))
          window.localStorage.setItem(`#${this.getAttribute('id')}-widget-${dimension}`, JSON.stringify(values));

        break;
      }
      case 'data-widget-rows': {

        window.dispatchEvent(new CustomEvent('widget-rows-changed', {
          detail: {
            rows: JSON.parse(newVal ?? '[]')
          }
        }));

        if(this.hasAttribute('id'))
          window.localStorage.setItem(`#${this.getAttribute('id')}-widget-rows`, JSON.stringify(JSON.parse(newVal ?? '[]')));

        break;
      }
    }
  }
}

export default iamDashboard;
