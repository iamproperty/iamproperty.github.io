import { createWidgets, createWidgetRows, attachDragEvents, attachDragEventsToRows, attachResizeEvents, updateWidgetData, updateWidgetRows } from '../../modules/widgets';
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
    const widgetOrder = JSON.parse(this.getAttribute('data-widget-order') || '[]');
    const widgetSizes = JSON.parse(this.getAttribute('data-widget-sizes') || '{}');
    const widgetRowsData = JSON.parse(this.getAttribute('data-widget-rows') || '[]');
    const widgets = createWidgets(slottedItems, widgetOrder, widgetSizes);
    const widgetRows = createWidgetRows(widgets, widgetRowsData);

    widgetWrapper.innerHTML = '';

    widgetRows.forEach(row => widgetWrapper.appendChild(row));

    attachDragEventsToRows(this, widgetWrapper, widgetRows);
    attachDragEvents(this, widgetWrapper, widgets);

    this.addEventListener('update-widget-data', () => {
      console.log('Update widget data event received');
      updateWidgetData(this, widgetWrapper);
      updateWidgetRows(this, widgetWrapper);
    });
    attachResizeEvents(this, widgetWrapper, widgets);

    // #endregion widgets
  }

  static get observedAttributes(): Array<string> {
    return ['data-widget-order', 'data-widget-sizes', 'data-widget-rows'];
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
          window.localStorage.setItem(`widget-order-${this.getAttribute('id')}`, JSON.stringify(JSON.parse(newVal ?? '[]')));

        break;
      }
      case 'data-widget-sizes': {

        window.dispatchEvent(new CustomEvent('widget-sizes-changed', {
          detail: {
            sizes: JSON.parse(newVal ?? '[]')
          }
        }));

        if(this.hasAttribute('id'))
          window.localStorage.setItem(`widget-sizes-${this.getAttribute('id')}`, JSON.stringify(JSON.parse(newVal ?? '[]')));

        break;
      }
      case 'data-widget-rows': {

        window.dispatchEvent(new CustomEvent('widget-rows-changed', {
          detail: {
            rows: JSON.parse(newVal ?? '[]')
          }
        }));

        if(this.hasAttribute('id'))
          window.localStorage.setItem(`widget-rows-${this.getAttribute('id')}`, JSON.stringify(JSON.parse(newVal ?? '[]')));

        break;
      }
    }
  }
}

export default iamDashboard;
