import { describe, expect, it } from './test';
import { createElement, installTestDom } from './test-dom';
import { attachDragEvents, attachDragEventsToRow, attachResizeEvents, createWidgetRow, createWidgetRows, createWidgets, normalizeWidgetHeights, updateWidgetData, updateWidgetRows } from './widgets';

describe('Widget dimensions', () => {
  it('restores saved widths and row heights and writes both maps by widget ID', () => {
    installTestDom();
    const component = createElement('div');
    const wrapper = createElement('div');
    component.appendChild(wrapper);
    const widgets = createWidgets(
      ['a', 'b', 'c', 'd'].map(id => createElement('div', { id })),
      [],
      { a: '5', b: '7', c: '6' }
    );
    createWidgetRows(widgets, [['a', 'b'], ['c'], ['d']], { a: 'md', b: 600, c: '400' })
      .forEach(row => wrapper.appendChild(row));

    expect(widgets[0].parentElement.classList.contains('widget-lg'));
    expect(widgets[2].parentElement.classList.contains('widget-md'));
    expect(widgets[0].style.getPropertyValue('--col-span') === '5');
    updateWidgetData(component, wrapper);
    expect(component.getAttribute('data-widget-widths') === '{"a":"5","b":"7","c":"6","d":"4"}');
    expect(component.getAttribute('data-widget-heights') === '{"a":"lg","b":"lg","c":"md","d":"sm"}');
    expect(JSON.stringify(normalizeWidgetHeights({ a: 200, b: '400', c: 'lg' })) === '{"a":"sm","b":"md","c":"lg"}');
  });
});

describe('Widget drops', () => {
  it('keeps later widgets that still fit in the row when moving overflow', () => {
    installTestDom();
    const component = createElement('div');
    const wrapper = createElement('div');
    const row = createWidgetRow();
    wrapper.appendChild(createWidgetRow());
    wrapper.appendChild(row);
    wrapper.appendChild(createWidgetRow());

    ['8', '5', '4', '3'].forEach((span, index) => {
      row.appendChild(createElement('div', {
        'data-item-id': `widget-${index}`,
        'data-widget-width': span,
      }));
    });

    updateWidgetRows(component, wrapper);
    updateWidgetData(component, wrapper);

    expect(wrapper.children.length === 4);
    expect(wrapper.children[0].children.length === 0 && wrapper.children[3].children.length === 0);
    expect(row.getAttribute('data-column-count') === '12');
    expect(row.nextElementSibling.getAttribute('data-column-count') === '8');
    expect(component.getAttribute('data-widget-rows') === '[["widget-0","widget-2"],["widget-1","widget-3"]]');
  });

  it('fills the destination when the width change is within the configured limit', () => {
    installTestDom();
    const component = createElement('div');
    const wrapper = createElement('div');
    const row = createWidgetRow();
    const sourceRow = createWidgetRow();
    const left = createElement('div', { 'data-item-id': 'left', 'data-widget-width': '5' });
    const right = createElement('div', { 'data-item-id': 'right', 'data-widget-width': '4' });
    const dragged = createElement('div', { 'data-item-id': 'dragged', 'data-widget-width': '4' });
    left.getBoundingClientRect = (): Pick<DOMRect, 'left' | 'right'> => ({ left: 0, right: 100 });
    right.getBoundingClientRect = (): Pick<DOMRect, 'left' | 'right'> => ({ left: 116, right: 216 });
    component.appendChild(wrapper);
    wrapper.appendChild(row);
    wrapper.appendChild(sourceRow);
    row.appendChild(left);
    row.appendChild(right);
    sourceRow.appendChild(dragged);
    attachDragEventsToRow(component, row, wrapper);
    attachDragEventsToRow(component, sourceRow, wrapper);
    attachDragEvents(component, wrapper, [left, right, dragged]);

    let draggedId = '';
    const dragTransfer = {
      effectAllowed: 'none',
      dropEffect: 'none',
      setData(type: string, value: string): void {
        if (type === 'text/plain') draggedId = value;
      },
    };
    const startDrag = (): void => {
      dragged.dispatchEvent(Object.assign(new Event('dragstart'), { dataTransfer: dragTransfer }));
    };
    startDrag();
    expect(draggedId === 'dragged' && dragTransfer.effectAllowed === 'move');
    expect(wrapper.hasAttribute('data-interacting'));
    const enter = new Event('dragenter', { cancelable: true });
    row.dispatchEvent(enter);
    expect(enter.defaultPrevented);
    const over = Object.assign(new Event('dragover', { cancelable: true }), { dataTransfer: dragTransfer });
    row.dispatchEvent(over);
    expect(over.defaultPrevented && dragTransfer.dropEffect === 'move');
    dragged.dispatchEvent(new Event('dragend'));
    expect(!wrapper.hasAttribute('data-interacting'));

    let updates = 0;
    component.addEventListener('update-widget-data', () => {
      updates++;
      updateWidgetData(component, wrapper);
    });
    const dispatchDrop = (target: HTMLElement, clientX: number, dataTransfer?: Pick<DataTransfer, 'getData'>): void => {
      target.dispatchEvent(Object.assign(new Event('drop', { bubbles: true, cancelable: true }), { clientX, dataTransfer }));
    };
    const drop = (target: HTMLElement, clientX: number): void => {
      startDrag();
      dispatchDrop(target, clientX, { getData: () => '' });
      expect(!wrapper.hasAttribute('data-interacting'));
    };

    // A canceled drag or external payload must not move a dashboard widget.
    dispatchDrop(row, 108, { getData: () => 'dragged' });
    expect(sourceRow.firstChild === dragged && updates === 0);

    drop(row, 108);
    expect(row.children[0] === left && row.children[1] === dragged && row.children[2] === right);
    expect(dragged.getAttribute('data-widget-width') === '3' && dragged.style.getPropertyValue('--col-span') === '3');
    expect(JSON.parse(component.getAttribute('data-widget-widths')).dragged === '3');
    expect(updates === 1);

    startDrag();
    dispatchDrop(right, 150);
    expect(row.children[1] === right && row.children[2] === dragged);
    expect(updates === 2);
    expect(!wrapper.hasAttribute('data-interacting'));

    drop(sourceRow, 108);
    expect(sourceRow.firstChild === dragged);
    expect(dragged.getAttribute('data-widget-width') === '3');
    expect(updates === 3);

    right.setAttribute('data-widget-width', '3');
    drop(right, 150);
    expect(row.children[1] === dragged && row.children[2] === right);
    expect(dragged.getAttribute('data-widget-width') === '4' && dragged.style.getPropertyValue('--col-span') === '4');

    drop(sourceRow, 108);
    dragged.setAttribute('data-widget-width', '6');
    drop(right, 150);
    expect(dragged.getAttribute('data-widget-width') === '4');

    drop(sourceRow, 108);
    left.setAttribute('data-widget-width', '4');
    dragged.setAttribute('data-widget-width', '3');
    drop(row, 108);
    expect(dragged.getAttribute('data-widget-width') === '5');

    drop(sourceRow, 108);
    left.setAttribute('data-widget-width', '3');
    dragged.setAttribute('data-widget-width', '3');
    drop(row, 108);
    expect(dragged.getAttribute('data-widget-width') === '6');

    drop(sourceRow, 108);
    dragged.setAttribute('data-widget-width', '3');
    left.setAttribute('data-widget-width', '5');
    right.setAttribute('data-widget-width', '5');
    drop(row, 108);
    expect(dragged.getAttribute('data-widget-width') === '3');
    expect(left.getAttribute('data-widget-width') === '5' && right.getAttribute('data-widget-width') === '5');
  });
});

describe('Widget resizing', () => {
  it('applies the 4/8 split to eligible pairs and equal widths to other rows', () => {
    installTestDom();
    const component = createElement('div');
    const wrapper = createElement('div');
    component.appendChild(wrapper);
    wrapper.offsetWidth = 1200;
    const startingSpans = [[5, 3], [5, 4, 3], [3, 3, 3, 3], [4], [3, 6], [4, 5], [6, 4], [7, 3], [8, 3]];
    const rows = startingSpans.map((spans, rowIndex) => {
      const row = createWidgetRow();
      wrapper.appendChild(row);
      return spans.map((span, index) => {
        const widget = createElement('div', {
          class: 'widget',
          'data-item-id': `widget-${rowIndex}-${index}`,
          'data-widget-width': String(span),
        });
        widget.offsetWidth = span * 100;
        row.appendChild(widget);
        return widget;
      });
    });
    let updates = 0;
    component.addEventListener('update-widget-data', () => {
      updates++;
      updateWidgetData(component, wrapper);
    });
    attachResizeEvents(component, wrapper, rows.flat());

    const widget = rows[0][0];
    const slot = createElement('slot');
    const content = createElement('section');
    const slottedHeading = createElement('h2');
    content.appendChild(slottedHeading);
    widget.appendChild(slot);
    widget.dispatchEvent(Object.assign(new Event('dblclick'), {
      button: 0,
      composedPath: (): EventTarget[] => [slottedHeading, content, slot, widget],
    }));
    expect(updates === 0);

    for (let click = 0; click < 2; click++) {
      widget.dispatchEvent(Object.assign(new Event('mousedown'), { button: 0 }));
      window.dispatchEvent(Object.assign(new Event('mouseup'), { button: 0 }));
    }
    expect(updates === 0 && widget.getAttribute('data-widget-width') === '5');

    const expectedSpans = [[8, 4], [4, 4, 4], [3, 3, 3, 3], [12], [4, 8], [4, 8], [8, 4], [8, 4], [6, 6]];
    const heading = createElement('h2');
    const headingLabel = createElement('span');
    heading.appendChild(headingLabel);
    widget.insertBefore(heading, slot);
    rows.forEach((widgets, index) => {
      const doubleClick = Object.assign(new Event('dblclick'), { button: 0 });
      if (index === 0) {
        doubleClick.composedPath = (): EventTarget[] => [headingLabel, heading, widget];
      }
      widgets[0].dispatchEvent(doubleClick);
      expect(widgets.every((item, widgetIndex) => item.getAttribute('data-widget-width') === String(expectedSpans[index][widgetIndex])));
      expect(widgets.every((item, widgetIndex) => item.style.getPropertyValue('--col-span') === String(expectedSpans[index][widgetIndex])));
      expect(updates === index + 1);
      if (index === 0) expect(rows[1][0].getAttribute('data-widget-width') === '5');
    });
    expect(JSON.parse(component.getAttribute('data-widget-widths'))['widget-0-1'] === '4');
  });

  it('keeps the gap steady through grid reflow and preserves overflow on release', () => {
    installTestDom();
    const originalObserver = globalThis.ResizeObserver;
    const originalMatchMedia = window.matchMedia;
    let notifyResize: ResizeObserverCallback;
    globalThis.ResizeObserver = class {
      constructor(callback: ResizeObserverCallback) {
        notifyResize = callback;
      }
      observe(): void {}
    } as unknown as typeof ResizeObserver;
    window.matchMedia = (): MediaQueryList => ({ matches: false }) as MediaQueryList;

    try {
      const component = createElement('div');
      const wrapper = createElement('div');
      const row = createWidgetRow();
      const active = createElement('div', { class: 'widget', 'data-item-id': 'active' });
      const sibling = createElement('div', { class: 'widget', 'data-item-id': 'sibling' });
      wrapper.offsetWidth = 1200;
      row.getBoundingClientRect = (): Pick<DOMRect, 'right'> => ({ right: 1200 });
      active.offsetWidth = 500;
      sibling.offsetWidth = 400;
      component.appendChild(wrapper);
      wrapper.appendChild(row);
      row.appendChild(active);
      row.appendChild(sibling);

      let layoutUpdated = false;
      let siblingLeft = 516;
      let keyframes: Keyframe[] = [];
      component.addEventListener('update-widget-data', () => {
        layoutUpdated = true;
        siblingLeft = 416;
        updateWidgetRows(component, wrapper);
        updateWidgetData(component, wrapper);
      });
      active.getBoundingClientRect = (): Pick<DOMRect, 'left' | 'right' | 'top'> => ({
        left: 0,
        right: layoutUpdated && !active.hasAttribute('data-resizing') ? 400 : active.offsetWidth,
        top: 0,
      });
      sibling.getBoundingClientRect = (): Pick<DOMRect, 'left' | 'top'> => ({
        left: (sibling.parentElement === row ? siblingLeft : 0) + (parseFloat((sibling.style.transform ?? '').slice(11)) || 0),
        top: 0,
      });
      sibling.animate = (frames: Keyframe[]): Pick<Animation, 'cancel'> => {
        keyframes = frames;
        return { cancel(): void {} };
      };

      attachResizeEvents(component, wrapper, [active, sibling]);
      const slot = createElement('slot');
      const content = createElement('button');
      active.appendChild(slot);
      active.dispatchEvent(Object.assign(new Event('mousedown'), {
        button: 0,
        composedPath: (): EventTarget[] => [content, slot, active],
      }));
      expect(!wrapper.hasAttribute('data-resizing') && !active.hasAttribute('data-resizing'));

      active.dispatchEvent(Object.assign(new Event('mousedown'), { button: 0 }));
      expect(!active.style.width && sibling.style.width === '400px');
      active.offsetWidth = 370;
      active.style.width = '370px';
      active.offsetHeight = 330;
      const entries = [{ target: sibling }, { target: active }] as ResizeObserverEntry[];
      notifyResize(entries, null);
      expect(sibling.style.transform === 'translateX(-130px)');
      expect(row.style.getPropertyValue('--widget-row-preview-height') === '330px');

      active.offsetWidth = 510;
      siblingLeft = 546;
      notifyResize(entries, null);
      expect(sibling.style.transform === 'translateX(-20px)' && sibling.style.width === '400px');
      expect(sibling.getBoundingClientRect().left - active.getBoundingClientRect().right === 16);

      active.offsetWidth = 900;
      notifyResize(entries, null);
      expect(sibling.classList.contains('widget-overflow'));
      const previewRow = sibling.parentElement;
      expect(previewRow !== row && previewRow === row.nextSibling && !layoutUpdated);
      expect(!previewRow.style.getPropertyValue('--widget-row-preview-height'));
      expect(active.parentElement === row);
      expect(!active.classList.contains('widget-overflow'));

      active.offsetWidth = 370;
      notifyResize(entries, null);
      expect(!sibling.classList.contains('widget-overflow'));
      expect(sibling.parentElement === row && !previewRow.parentElement);
      expect(row.children[0] === active && row.children[1] === sibling);

      window.dispatchEvent(Object.assign(new Event('mouseup'), { button: 0 }));
      expect(active.getAttribute('data-widget-width') === '4');
      expect(row.classList.contains('widget-md'));
      expect(component.getAttribute('data-widget-heights') === '{"active":"md","sibling":"md"}');
      expect(!row.style.getPropertyValue('--widget-row-preview-height'));
      expect(sibling.style.transform === '' && sibling.style.width === '');
      expect(keyframes.length === 0);
      expect(sibling.getBoundingClientRect().left - active.getBoundingClientRect().right === 16);

      active.offsetWidth = 400;
      active.dispatchEvent(Object.assign(new Event('mousedown'), { button: 0 }));
      active.offsetWidth = 840;
      active.offsetHeight = 510;
      notifyResize(entries, null);
      expect(sibling.parentElement === row && sibling.style.width === '344px');
      expect(!sibling.classList.contains('widget-overflow'));

      // Mouseup can arrive before the observer sees the final width.
      sibling.offsetWidth = 344;
      active.offsetWidth = 900;
      active.style.width = '900px';
      window.dispatchEvent(Object.assign(new Event('mouseup'), { button: 0 }));
      expect(!sibling.classList.contains('widget-overflow'));
      expect(sibling.parentElement !== row && sibling.parentElement === row.nextSibling);
      expect(row.classList.contains('widget-lg') && !row.classList.contains('widget-md'));
      expect(!sibling.parentElement.classList.contains('widget-lg'));
      expect(sibling.style.width === '');
      expect(sibling.getAttribute('data-widget-width') === '4');
      expect(component.getAttribute('data-widget-rows') === '[["active"],["sibling"]]');
      expect(component.getAttribute('data-widget-heights') === '{"active":"lg","sibling":"sm"}');
      expect(keyframes[0]?.transform === 'translate(856px, 0px)');
      expect(keyframes[1]?.transform === 'none');
    } finally {
      globalThis.ResizeObserver = originalObserver;
      window.matchMedia = originalMatchMedia;
    }
  });
});
