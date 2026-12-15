type WidgetHeight = 'sm' | 'md' | 'lg';
type WidgetSpanRounding = 'round' | 'floor' | 'ceil';
type SiblingResizePreview = {
  width: number;
  minWidth: string;
  offset: number;
};

const widgetGridColumns = 12;
const minimumWidgetSpan = 3;
const maxDropSpanAdjustment = 8; // Maximum number of columns a widget can gain or lose to fill its destination row.
const widgetSelector = '[data-item-id]';
const defaultWidgetSpan = '4';

// Track the source per dashboard because DataTransfer can arrive empty on drop.
const draggedWidgets = new WeakMap<HTMLElement, HTMLElement>();

const setWidgetColumnSpan = (widget: HTMLElement, span: string | number): void => {
  // CSS uses the custom property for layout. The attribute is read when saving widths.
  const value = String(span);
  widget.style.setProperty('--col-span', value);
  widget.setAttribute('data-widget-width', value);
};

const getWidgetSpan = (widget: Element, fallback = '0'): number =>
  parseInt(widget.getAttribute('data-widget-width') ?? fallback, 10);

const notifyWidgetDataUpdate = (component: HTMLElement): void => {
  // The dashboard resolves row overflow before saving the final layout.
  component.dispatchEvent(new CustomEvent('update-widget-data', { bubbles: true, composed: true }));
};

export const createWidgets = (
  items: HTMLElement[],
  widgetOrder: string[] = [],
  widgetWidths: Record<string, string> = {}
): HTMLElement[] => {
  // Sort the items based on the widget order, if widget id is not in the array it will be placed at the end
  if (widgetOrder.length > 0) {
    items.sort((a, b) => {
      const aIndex = widgetOrder.indexOf(a.getAttribute('id') ?? '');
      const bIndex = widgetOrder.indexOf(b.getAttribute('id') ?? '');
      return (aIndex === -1 ? Number.MAX_SAFE_INTEGER : aIndex) - (bIndex === -1 ? Number.MAX_SAFE_INTEGER : bIndex);
    });
  }

  return items.map((item, index) => {
    const widgetId = item.getAttribute('id') ?? '';
    const slotName = `widget-${index}`;
    const widget = document.createElement('div');
    widget.classList.add('admin-panel', 'widget');
    widget.setAttribute('draggable', 'true');
    widget.setAttribute('data-item-id', widgetId);

    const widgetContentDiv = document.createElement('div');
    widgetContentDiv.classList.add('widget-content', 'admin-panel__content');
    widget.appendChild(widgetContentDiv);
    const widgetSlot = document.createElement('slot');
    widgetSlot.setAttribute('name', slotName);
    widgetContentDiv.appendChild(widgetSlot);

    item.setAttribute('slot', slotName);
    item.className = '';

    // Move the page widget title into the shadow widget
    const title = item.querySelector('h2');
    if (title) {
      widget.insertBefore(title.cloneNode(true), widget.firstChild);
      title.classList.add('d-none');
    }

    setWidgetColumnSpan(widget, widgetWidths[widgetId] ?? defaultWidgetSpan);
    return widget;
  });
};

export const createWidgetRow = (): HTMLElement => {
  const rowElement = document.createElement('div');
  rowElement.classList.add('widget-row', 'sub-grid');
  rowElement.setAttribute('data-column-count', '0');
  return rowElement;
};

const setWidgetRowHeight = (row: Element, height: WidgetHeight): void => {
  row.classList.toggle('widget-md', height === 'md');
  row.classList.toggle('widget-lg', height === 'lg');
};

const getWidgetRowHeight = (row: Element | null): WidgetHeight => {
  if (row?.classList.contains('widget-lg')) return 'lg';
  return row?.classList.contains('widget-md') ? 'md' : 'sm';
};

const normalizeSavedWidgetHeight = (height: string | number | undefined): WidgetHeight => {
  // Older layouts stored pixel heights. Current layouts store the size name.
  if (height === 'lg' || Number(height) === 600) return 'lg';
  if (height === 'md' || Number(height) === 400) return 'md';
  return 'sm';
};

export const normalizeWidgetHeights = (heights: Record<string, string | number>): Record<string, WidgetHeight> =>
  Object.fromEntries(Object.entries(heights).map(([id, height]) => [id, normalizeSavedWidgetHeight(height)]));

export const createWidgetRows = (
  widgets: HTMLElement[],
  widgetRowsData: string[][] = [],
  widgetHeights: Record<string, string | number> = {}
): HTMLElement[] => {
  // Leave an empty drop target above the saved rows.
  const firstRow = createWidgetRow();
  const widgetRows = [firstRow];

  // Restore saved rows first so widgets added since the last save can be placed afterward.
  widgetRowsData.forEach((row) => {
    const presetRow = createWidgetRow();

    row.forEach((widgetId) => {
      const widget = widgets.find((w) => w.getAttribute('data-item-id') === widgetId);
      if (widget) presetRow.appendChild(widget);
    });

    widgetRows.push(presetRow);
  });

  widgets.forEach((widget, index) => {
    if (widget.closest('.widget-row')) return;

    const widgetWidth = getWidgetSpan(widget, defaultWidgetSpan);
    let currentWidgetRow = widgetRows[widgetRows.length - 1];
    let columnCount = parseInt(currentWidgetRow.getAttribute('data-column-count') ?? '0', 10);

    if (currentWidgetRow === firstRow || index === 0 || columnCount + widgetWidth > widgetGridColumns) {
      currentWidgetRow = createWidgetRow();
      widgetRows.push(currentWidgetRow);
      columnCount = 0;
    }

    currentWidgetRow.appendChild(widget);
    currentWidgetRow.setAttribute('data-column-count', String(columnCount + widgetWidth));
  });

  // Restore the tallest saved height when widgets with different heights share a row.
  widgetRows.forEach((row) => {
    const heights = Array.from(row.children, (widget) =>
      normalizeSavedWidgetHeight(widgetHeights[widget.getAttribute('data-item-id') ?? ''])
    );
    setWidgetRowHeight(row, heights.includes('lg') ? 'lg' : heights.includes('md') ? 'md' : 'sm');
  });

  widgetRows.push(createWidgetRow());
  return widgetRows;
};

const clearWidgetDrag = (wrapper: HTMLElement): void => {
  // A successful drop can reparent the source, so both drop and dragend clear the drag state.
  draggedWidgets.delete(wrapper);
  wrapper.removeAttribute('data-interacting');
};

const adjustWidgetSpanForDrop = (widget: HTMLElement, row: HTMLElement): void => {
  if (widget.parentElement === row) return;

  const occupiedColumns = Array.from(row.children).reduce((total, item) => total + getWidgetSpan(item), 0);
  const availableColumns = widgetGridColumns - occupiedColumns;
  const widgetSpan = getWidgetSpan(widget, defaultWidgetSpan);
  const adjustment = Math.abs(availableColumns - widgetSpan);

  // The adjustment has to fill the row and stay within the configured limit.
  if (availableColumns >= minimumWidgetSpan && adjustment > 0 && adjustment <= maxDropSpanAdjustment) {
    setWidgetColumnSpan(widget, availableColumns);
  }
};

export const attachDragEventsToRow = (component: HTMLElement, widgetRow: HTMLElement, wrapper: HTMLElement): void => {
  widgetRow.addEventListener('dragenter', (event) => {
    if (draggedWidgets.has(wrapper)) event.preventDefault();
  });
  widgetRow.addEventListener('dragover', (event) => {
    if (!draggedWidgets.has(wrapper)) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
  });
  widgetRow.addEventListener('drop', (event) => {
    // The row itself is the target in a gap or empty space. Widget drops have their own handler.
    if (event.target !== widgetRow) return;

    const draggedItem = draggedWidgets.get(wrapper);
    if (!draggedItem) return;

    event.preventDefault();
    clearWidgetDrag(wrapper);

    // In right-to-left layouts, the next widget in row order is to the left of the drop.
    const rightToLeft = window.getComputedStyle(widgetRow).direction === 'rtl';
    const nextWidget =
      Array.from(widgetRow.children).find((widget) => {
        if (widget === draggedItem || !widget.hasAttribute('data-item-id')) return false;

        const { left, right } = widget.getBoundingClientRect();
        return rightToLeft ? event.clientX > right : event.clientX < left;
      }) ?? null;

    // A missing next widget puts the drop at the end of the row, including an empty row.
    if (draggedItem.parentElement !== widgetRow || draggedItem.nextElementSibling !== nextWidget) {
      adjustWidgetSpanForDrop(draggedItem, widgetRow);
      widgetRow.insertBefore(draggedItem, nextWidget);
    }

    notifyWidgetDataUpdate(component);
  });
};

export const attachDragEventsToRows = (component: HTMLElement, wrapper: HTMLElement, rows: HTMLElement[]): void => {
  rows.forEach((row) => attachDragEventsToRow(component, row, wrapper));
};

export const attachDragEvents = (component: HTMLElement, wrapper: HTMLElement, widgets: HTMLElement[]): void => {
  widgets.forEach((widget) => {
    widget.setAttribute('draggable', 'true');

    widget.addEventListener('dragstart', (event) => {
      // A native drag started by slotted content can bubble through the widget.
      if (event.target !== widget || event.defaultPrevented) return;

      draggedWidgets.set(wrapper, widget);
      wrapper.setAttribute('data-interacting', 'true');
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', widget.getAttribute('data-item-id') ?? '');
      }
    });

    widget.addEventListener('dragend', () => {
      if (draggedWidgets.get(wrapper) === widget) clearWidgetDrag(wrapper);
    });

    widget.addEventListener('drop', (event) => {
      const draggedItem = draggedWidgets.get(wrapper);
      const row = widget.parentElement;
      if (!draggedItem || !row) return;

      event.preventDefault();
      event.stopPropagation();
      clearWidgetDrag(wrapper);

      // Dropping on the next widget swaps the pair.
      if (draggedItem.nextElementSibling === widget) {
        row.insertBefore(widget, draggedItem);
      } else if (draggedItem !== widget) {
        adjustWidgetSpanForDrop(draggedItem, row);
        row.insertBefore(draggedItem, widget);
      }

      component.dispatchEvent(new CustomEvent('update-widget-data', { bubbles: true, composed: true }));
    });
  });
};

const getWidgetColumnSpan = (width: number, columnWidth: number, rounding: WidgetSpanRounding = 'round'): number =>
  Math.min(widgetGridColumns, Math.max(minimumWidgetSpan, Math[rounding](width / columnWidth)));

const insertWidgetRowAfter = (component: HTMLElement, wrapper: HTMLElement, row: Element): HTMLElement => {
  const newRow = createWidgetRow();
  wrapper.insertBefore(newRow, row.nextSibling);
  attachDragEventsToRow(component, newRow, wrapper);
  return newRow;
};

export const setWidgetWidths = (
  wrapper: HTMLElement,
  items: HTMLElement[],
  activeWidget: HTMLElement | null = null,
  rounding: WidgetSpanRounding = 'round',
  getWidth: (widget: HTMLElement) => number = (widget) => widget.offsetWidth
): void => {
  const columnWidth = (wrapper?.offsetWidth || 0) / widgetGridColumns;
  const activeRow = activeWidget?.closest('.widget-row') as HTMLElement | null;

  // Measure all widths before changing spans, since each change can reflow the grid.
  const spans = items.map((widget) =>
    getWidgetColumnSpan(getWidth(widget), columnWidth, widget === activeWidget ? rounding : 'round')
  );
  items.forEach((widget, index) => {
    setWidgetColumnSpan(widget, spans[index]);

    if (activeRow?.contains(widget)) widget.style.width = '';
  });
};

export const attachResizeEvents = (component: HTMLElement, wrapper: HTMLElement, widgets: HTMLElement[]): void => {
  let activeWidget: HTMLElement | null = null;
  let overflowRow: HTMLElement | null = null;
  let startGap = 0;
  let startMaxWidth = '';
  let startWidth = '';
  let startHeight = '';
  let rowWidgets: HTMLElement[] = [];
  let followingWidgets: HTMLElement[] = [];
  const siblingPreviews = new Map<HTMLElement, SiblingResizePreview>();
  const settleAnimations: Animation[] = [];

  // Use the original sibling widths for column rounding, even when the preview narrows them.
  const getResizeWidth = (widget: HTMLElement): number => siblingPreviews.get(widget)?.width ?? widget.offsetWidth;

  const placeResizeWidgets = (row: Element, overflowing: Set<HTMLElement>): void => {
    if (overflowing.size && !overflowRow) {
      overflowRow = insertWidgetRowAfter(component, wrapper, row);
    }

    // Walk backwards so the insertion point is available in either row when a widget moves.
    const nextWidget = new Map<Element, HTMLElement>();
    for (let index = rowWidgets.length - 1; index >= 0; index--) {
      const widget = rowWidgets[index];
      const destination = overflowing.has(widget) && overflowRow ? overflowRow : row;
      if (widget.parentElement !== destination) destination.insertBefore(widget, nextWidget.get(destination) ?? null);
      nextWidget.set(destination, widget);
    }

    if (overflowRow && !overflowing.size) {
      overflowRow.remove();
      overflowRow = null;
    }
  };

  const updateResizePreview = (): void => {
    const row = activeWidget?.closest<HTMLElement>('.widget-row');
    if (!activeWidget || !row) return;

    // The browser sets the active widget's height. Its row shares that height during the drag.
    row.style.setProperty('--widget-row-preview-height', `${activeWidget.offsetHeight}px`);
    const columnWidth = wrapper.offsetWidth / widgetGridColumns;
    const spans = rowWidgets.map((widget) => getWidgetColumnSpan(getResizeWidth(widget), columnWidth));
    const overflowing = new Set<HTMLElement>();
    let occupiedColumns = 0;
    // Mark the widgets that exceed the row's column budget. Keep the active resize handle in place.
    rowWidgets.forEach((widget, index) => {
      const span = spans[index];
      const overflows = occupiedColumns + span > widgetGridColumns;
      widget.classList.toggle('widget-overflow', overflows);
      if (!overflows) occupiedColumns += span;
      if (overflows && widget !== activeWidget) overflowing.add(widget);
    });

    placeResizeWidgets(row, overflowing);
    const rowRight = row.getBoundingClientRect().right;
    // Keep the original gap from the active widget and narrow siblings that reach the row edge.
    let nextLeft = activeWidget.getBoundingClientRect().right + startGap;
    // Read every sibling's position before applying widths that could shift its neighbours.
    const previews = followingWidgets.map((widget) => {
      const preview = siblingPreviews.get(widget);
      if (!preview) return;
      if (widget.parentElement !== row) return { widget, preview, shift: 0, width: preview.width };

      // Subtract our previous translation to account for the grid's own movement.
      const left = widget.getBoundingClientRect().left - preview.offset;
      const shift = nextLeft - left;
      const width = Math.min(preview.width, Math.max(0, rowRight - nextLeft));
      nextLeft += width + startGap;
      return { widget, preview, shift, width };
    });
    previews.forEach((entry) => {
      if (!entry) return;
      const { widget, preview, shift, width } = entry;
      widget.style.transform = shift ? `translateX(${shift}px)` : '';
      widget.style.minWidth = width < preview.width ? '0' : preview.minWidth;
      widget.style.width = `${width}px`;
      preview.offset = shift;
    });
  };

  const resizeObserver = new ResizeObserver((entries) => {
    if (activeWidget && entries.some((entry) => entry.target === activeWidget)) updateResizePreview();
  });

  const clearResize = (): void => {
    window.removeEventListener('mouseup', finishResize, { capture: true });

    wrapper.removeAttribute('data-resizing');
    if (activeWidget) {
      activeWidget.closest<HTMLElement>('.widget-row')?.style.setProperty('--widget-row-preview-height', '');
      activeWidget.removeAttribute('data-resizing');
      activeWidget.style.maxWidth = startMaxWidth;
    }
    activeWidget = null;
    overflowRow = null;
    rowWidgets.forEach((widget) => widget.classList.remove('widget-overflow'));
    followingWidgets.forEach((widget) => {
      widget.style.transform = '';
      const preview = siblingPreviews.get(widget);
      if (preview) widget.style.minWidth = preview.minWidth;
    });
    siblingPreviews.clear();
  };

  const cancelResize = (): void => {
    const row = activeWidget?.closest('.widget-row');
    if (row && overflowRow) placeResizeWidgets(row, new Set());
    siblingPreviews.forEach((_preview, widget) => {
      widget.style.width = '';
    });
    clearResize();
  };

  const finishResize = (event: MouseEvent): void => {
    if (event.button !== 0 || !activeWidget) return;

    wrapper.removeAttribute('data-interacting');
    // A regular click leaves the native resize dimensions alone.
    if (activeWidget.style.width === startWidth && activeWidget.style.height === startHeight) {
      cancelResize();
      return;
    }

    const resizingWidget = activeWidget;
    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const positions = animate ? widgets.map((widget) => widget.getBoundingClientRect()) : [];
    const siblingsInRow = animate
      ? new Set(followingWidgets.filter((widget) => widget.parentElement === resizingWidget.parentElement))
      : new Set<HTMLElement>();

    // Catch the final pointer movement if mouseup arrives before ResizeObserver runs.
    updateResizePreview();
    const activeRow = activeWidget.closest('.widget-row');
    const height = activeWidget.offsetHeight;
    if (activeRow) setWidgetRowHeight(activeRow, height > 500 ? 'lg' : height > 300 ? 'md' : 'sm');
    setWidgetWidths(wrapper, rowWidgets, activeWidget, 'round', getResizeWidth);
    rowWidgets.forEach((widget) => {
      widget.classList.remove('widget-md', 'widget-lg');
      widget.style.height = '';
      if (widget.parentElement === overflowRow) widget.style.width = '';
    });
    clearResize();
    notifyWidgetDataUpdate(component);

    if (!animate) return;

    // Animate from the preview positions to the committed grid positions to soften the snap.
    const finalPositions = widgets.map((widget) => widget.getBoundingClientRect());
    const activeIndex = widgets.indexOf(resizingWidget);
    const rightEdgeOffset = positions[activeIndex].right - finalPositions[activeIndex].right;
    widgets.forEach((widget, index) => {
      const stayedInRow = siblingsInRow.has(widget) && widget.parentElement === resizingWidget.parentElement;
      // Let siblings in the same row snap with the active widget's right edge.
      const x = positions[index].left - finalPositions[index].left - (stayedInRow ? rightEdgeOffset : 0);
      if (!x) return;

      settleAnimations.push(
        widget.animate([{ transform: `translate(${x}px, 0px)` }, { transform: 'none' }], {
          duration: 20,
          easing: 'ease-out',
          fill: 'backwards',
        })
      );
    });
  };

  widgets.forEach((widget) => {
    widget.addEventListener('mousedown', (event) => {
      // Slotted content bubbles through the widget wrapper. Start resizing on direct presses.
      if (event.button !== 0 || event.composedPath()[0] !== widget || activeWidget) return;

      const row = widget.closest('.widget-row');
      if (!row) return;

      settleAnimations.splice(0).forEach((animation) => animation.cancel());
      activeWidget = widget;
      startMaxWidth = widget.style.maxWidth;
      startWidth = widget.style.width;
      startHeight = widget.style.height;
      rowWidgets = Array.from(row.querySelectorAll<HTMLElement>('.widget'));
      followingWidgets = rowWidgets.slice(rowWidgets.indexOf(widget) + 1);
      const startRight = widget.getBoundingClientRect().right;
      startGap = followingWidgets.length ? followingWidgets[0].getBoundingClientRect().left - startRight : 0;
      rowWidgets.forEach((sibling) => {
        if (sibling !== widget) {
          siblingPreviews.set(sibling, { width: sibling.offsetWidth, minWidth: sibling.style.minWidth, offset: 0 });
        }
      });

      // Let the handle grow past the current grid area, up to the row edge.
      const availableWidth = row.getBoundingClientRect().right - widget.getBoundingClientRect().left;
      if (availableWidth > 0) widget.style.maxWidth = `${availableWidth}px`;

      wrapper.setAttribute('data-interacting', 'true');
      wrapper.setAttribute('data-resizing', 'true');
      siblingPreviews.forEach((preview, sibling) => {
        sibling.style.width = `${preview.width}px`;
      });
      widget.setAttribute('data-resizing', 'true');
      // Capture release anywhere in the window, including outside the dashboard.
      window.addEventListener('mouseup', finishResize, { capture: true });
    });

    widget.addEventListener('dblclick', (event) => {
      if (event.button !== 0 || activeWidget) return;

      const path = event.composedPath();
      // The cloned heading belongs to the wrapper. Slotted headings keep their light DOM parent.
      const clickedHeading = path.some(
        (node) => node instanceof HTMLElement && node.tagName === 'H2' && node.parentElement === widget
      );
      if (path[0] !== widget && !clickedHeading) return;

      const row = widget.closest('.widget-row');
      if (!row) return;

      const widgetsInRow = Array.from(row.children).filter(
        (child): child is HTMLElement => child instanceof HTMLElement && child.classList.contains('widget')
      );
      const span = widgetGridColumns / widgetsInRow.length;
      if (!Number.isInteger(span) || span < minimumWidgetSpan) return;

      const currentSpans = widgetsInRow.map((rowWidget) => Number(rowWidget.getAttribute('data-widget-width')));
      const smaller = Math.min(...currentSpans);
      const larger = Math.max(...currentSpans);
      const useFourEightSplit =
        widgetsInRow.length === 2 && (smaller === 3 || smaller === 4) && (larger === 5 || larger === 6 || larger === 7);

      // Preserve the existing 4/4 and 4/8 layouts.
      if (widgetsInRow.length === 2 && smaller === 4 && (larger === 4 || larger === 8)) return;

      widgetsInRow.forEach((rowWidget, index) => {
        const nextSpan = useFourEightSplit ? (currentSpans[index] === smaller ? 4 : 8) : span;
        setWidgetColumnSpan(rowWidget, nextSpan);
        rowWidget.style.width = '';
      });
      notifyWidgetDataUpdate(component);
    });

    widget.addEventListener('dragstart', () => {
      if (activeWidget !== widget) return;

      // Restore the original row when the gesture becomes a reorder drag.
      cancelResize();
    });

    resizeObserver.observe(widget);
  });
};

export const updateWidgetRows = (component: HTMLElement, wrapper: HTMLElement): void => {
  wrapper.querySelectorAll('.widget-row').forEach((row) => {
    const widgets = Array.from(row.querySelectorAll(widgetSelector));
    if (!widgets.length) {
      row.remove();
      return;
    }

    const columnCount = widgets.reduce((total, widget) => total + getWidgetSpan(widget), 0);
    if (columnCount > widgetGridColumns) {
      const overflowRow = insertWidgetRowAfter(component, wrapper, row);
      let occupiedColumns = 0;
      let overflowColumns = 0;

      // A later, narrower widget can stay in this row even if an earlier one overflowed.
      widgets.forEach((widget) => {
        const span = getWidgetSpan(widget);
        if (occupiedColumns + span > widgetGridColumns) {
          overflowRow.appendChild(widget);
          overflowColumns += span;
        } else {
          occupiedColumns += span;
        }
      });

      row.setAttribute('data-column-count', String(occupiedColumns));
      overflowRow.setAttribute('data-column-count', String(overflowColumns));
    } else {
      row.setAttribute('data-column-count', String(columnCount));
    }
  });

  // Keep empty drop targets at both ends of the dashboard.
  const firstRow = createWidgetRow();
  const lastRow = createWidgetRow();
  wrapper.insertBefore(firstRow, wrapper.firstChild);
  wrapper.appendChild(lastRow);
  attachDragEventsToRows(component, wrapper, [firstRow, lastRow]);
};

export const updateWidgetData = (component: HTMLElement, wrapper: HTMLElement): void => {
  const widgets = Array.from(wrapper.querySelectorAll(widgetSelector));
  const widgetOrder = widgets.map((widget) => widget.getAttribute('data-item-id'));
  component.setAttribute('data-widget-order', JSON.stringify(widgetOrder));

  const widths: [string, string][] = [];
  const heights: [string, WidgetHeight][] = [];
  widgets.forEach((widget) => {
    const id = widget.getAttribute('data-item-id');
    if (!id) return;

    widths.push([id, widget.getAttribute('data-widget-width') ?? defaultWidgetSpan]);
    heights.push([id, getWidgetRowHeight(widget.closest('.widget-row'))]);
  });
  component.setAttribute('data-widget-widths', JSON.stringify(Object.fromEntries(widths)));
  component.setAttribute('data-widget-heights', JSON.stringify(Object.fromEntries(heights)));

  // Empty rows are drop targets and are recreated when the dashboard loads.
  const widgetRows = Array.from(wrapper.querySelectorAll('.widget-row'), (row) =>
    Array.from(row.querySelectorAll(widgetSelector), (widget) => widget.getAttribute('data-item-id'))
  ).filter((row) => row.length > 0);
  component.setAttribute('data-widget-rows', JSON.stringify(widgetRows));
};

export const loadWidgetSetting = <T extends object>(
    component: HTMLElement,
    name: string,
    fallback: T,
    aliases: string[] = [],
    normalize?: (value: T) => T
  ): T => {
    const id = component.getAttribute('id');
    const names = [name, ...aliases];
    const storageKey = id === null ? null : `#${id}-${name}`;
    const storedKeys = storageKey ? [storageKey, ...names.map(key => `${key}-${id}`)] : [];
    const candidates = storedKeys.map(key => ({
      raw: window.localStorage.getItem(key),
      legacy: key !== storageKey,
    }));
    names.forEach(key => candidates.push({ raw: component.getAttribute(`data-${key}`), legacy: false }));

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
  };
