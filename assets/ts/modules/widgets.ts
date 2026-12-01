let resizeTimeout: number | undefined = undefined;

export const createWidgets = (items: HTMLElement[], widgetOrder: string[] = [], widgetSizes: Record<string, string> = {}): HTMLElement[] => {

  const widgets: HTMLElement[] = [];

  // Sort the items based on the widget order, if widget id is not in the array it will be placed at the end
  if(widgetOrder.length > 0) {
    items.sort((a, b) => {
      const aIndex = widgetOrder.indexOf(a.getAttribute('id') ?? '');
      const bIndex = widgetOrder.indexOf(b.getAttribute('id') ?? '');
      return (aIndex === -1 ? Number.MAX_SAFE_INTEGER : aIndex) - (bIndex === -1 ? Number.MAX_SAFE_INTEGER : bIndex);
    });
  }

  // Loop through each item and create a corresponding widget and row if necessary
  items.forEach((item,index) => {

    const widgetId = item.getAttribute('id') ?? '';
    // Create the widget which will then be given the controls to re-order and resize within the dashboard
    const widget = document.createElement('div');
    widget.classList.add('admin-panel', 'widget');
    widget.setAttribute('draggable', 'true');
    widget.setAttribute('data-item-id', widgetId);

    // Create a slot for the shadow widget
    const widgetSlot = document.createElement('slot');
    widgetSlot.setAttribute('name', `widget-${index}`);
    widget.appendChild(widgetSlot);

    // Update the pages slot to match the shadow widget slot name
    item.setAttribute('slot', `widget-${index}`);
    item.className = '';

    // Move the page widget title into the shadow widget
    const title = item.querySelector('h2');
    if(title) {
      widget.insertBefore(title.cloneNode(true), widget.firstChild);
      title.classList.add('d-none');
    }

    // Set the widget size based on the provided widgetSizes mapping
    widget.setAttribute('data-widget-size', widgetSizes[widgetId] ?? '4');
    widget.style.setProperty('--col-span', widgetSizes[widgetId] ?? '4');

    widgets.push(widget);
  });

  return widgets;
};

export const createWidgetRow = (): HTMLElement => {
  const rowElement = document.createElement('div');
  rowElement.classList.add('widget-row', 'sub-grid');
  rowElement.setAttribute('data-column-count', '0');
  return rowElement;
};

export const createWidgetRows = (widgets: HTMLElement[], widgetRowsData: string[][] = []): HTMLElement[] => {

  const widgetRows: HTMLElement[] = [];

  // Add a first row for widgets to be moved into
  const firstRow = createWidgetRow();

  widgetRows.push(firstRow);

  // Create initial rows based on the provided widgetRows data
  widgetRowsData.forEach((row) => {
    const presetRow = createWidgetRow();

    row.forEach(widgetId => {
      const widget = widgets.find(w => w.getAttribute('data-item-id') === widgetId);
      if(widget) {
        presetRow.appendChild(widget);
        // Remove the widget from the original widgets array as its been added to a preset row
        widgets.splice(widgets.indexOf(widget), 1);
      }
    });

    widgetRows.push(presetRow);
  });

  // Loop through each item and create a corresponding widget and row if necessary
  widgets.forEach((widget,index) => {

    const widgetSize = parseInt(widget.getAttribute('data-widget-size') ?? '4');
    // Either create a new row or append to an existing row
    let currentWidgetRow = widgetRows[widgetRows.length - 1];

    if (
      !currentWidgetRow ||
      parseInt(currentWidgetRow.getAttribute('data-column-count') ?? '0') + widgetSize > 12 ||
      currentWidgetRow === firstRow ||
      index === 0
    ) {
      const newWidgetRow = createWidgetRow();

      // Push the new row to the array of widget rows
      widgetRows.push(newWidgetRow);
      currentWidgetRow = newWidgetRow;
    }

    // Append to shadow dom
    currentWidgetRow.appendChild(widget);

    // Update the column count
    currentWidgetRow?.setAttribute('data-column-count', (parseInt(currentWidgetRow?.getAttribute('data-column-count') ?? '0') + widgetSize).toString());
  });

  // Add a last row for additional widgets to be moved into if necessary
  const lastRow = createWidgetRow();

  widgetRows.push(lastRow);

  return widgetRows;
};

export const attachDragEventsToRow = (component, widgetRow, wrapper: HTMLElement): void => {
  widgetRow.addEventListener('dragover', event => {
    event.preventDefault();
  });
  widgetRow.addEventListener('drop', event => {
    event.preventDefault();

    const dragId = event.dataTransfer?.getData('text/plain');
    if(dragId !== undefined) {
      const draggedItem = wrapper.querySelector(`[data-item-id="${dragId}"]`);
      if(draggedItem) {
        widgetRow.appendChild(draggedItem);
      }
    }

    component.dispatchEvent(new CustomEvent('update-widget-data', { bubbles: true, composed: true }));
  });
}

export const attachDragEventsToRows = (component, wrapper: HTMLElement, rows: HTMLElement[]): void => {

  rows.forEach(widgetRow => {

    attachDragEventsToRow(component, widgetRow, wrapper);
  });
}

export const attachDragEvents = (component, wrapper: HTMLElement, widgets: HTMLElement[]): void => {

  widgets.forEach((widget, index) => {
    widget.setAttribute('draggable', 'true');

    widget.addEventListener('dragstart', event => {

      event.dataTransfer?.setData('text/plain', widget.getAttribute('data-item-id') ?? '');
    });

    widget.addEventListener('dragover', event => {
      event.preventDefault();
    });

    widget.addEventListener('drop', event => {

      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      console.log('drop onto item');
      const dragId = event.dataTransfer?.getData('text/plain');

      if(dragId !== undefined) {
        const parent = widget.parentNode as HTMLElement | null;
        const draggedItem = wrapper.querySelector(`[data-item-id="${dragId}"]`);
        if(parent) {
          // if the dragged widget is already the sibling of the target widget, do nothing
          if(draggedItem && draggedItem.nextSibling && draggedItem.nextSibling === widget) {

            parent.insertBefore(widget, draggedItem);
          }
          else if(draggedItem && draggedItem !== widget) {

            parent.insertBefore(draggedItem, widget);
          }
        }
      }

      component.dispatchEvent(new CustomEvent('update-widget-data', { bubbles: true, composed: true } ));
    });

  });

};

export const setWidgetSizes = (wrapper: HTMLElement, items: HTMLElement[], activeWidget: HTMLElement | null = null, rounding: 'round' | 'floor' | 'ceil' = 'round'): void => {

  clearTimeout(resizeTimeout);

  if(wrapper.hasAttribute('data-processing')) {
    return;
  }

  // Set to processing to stop concurrent updates
  wrapper.setAttribute('data-processing', 'true');
  const columnWidth = wrapper?.offsetWidth ? wrapper.offsetWidth / 12 : 0;
  const activeRow = activeWidget?.closest('.widget-row') as HTMLElement | null;

  setTimeout(() => {
    wrapper.removeAttribute('data-processing');
  }, 500);

  items.forEach(widget => {
    const width = widget.offsetWidth;
    let col = Math['round'](width / columnWidth);

    if(activeWidget && widget === activeWidget) {
      col = Math[rounding](width / columnWidth);
    }

    if(col < 3) col = 3;
    if(col > 12) col = 12;
    widget.style.setProperty('--col-span', col);
    widget.setAttribute('data-widget-size', col);

    if(activeRow && activeRow.contains(widget)) {
      widget.classList.remove('widget-md');
      widget.classList.remove('widget-lg');
    }


    if(activeWidget && widget === activeWidget) {
      const height = widget.offsetHeight;
      //console.log('Height:', height);

      if(height > 200 && height <= 400) {
        widget.classList.add('widget-md');
      }
      else {
        widget.classList.remove('widget-md');
      }

      if(height > 400) {
        widget.classList.add('widget-lg');
      }
      else  {
        widget.classList.remove('widget-lg');
      }

    }


    // check if widget belongs to an active row and update the row's column count accordingly
    if(activeRow && activeRow.contains(widget)) {

      // Reset all the sizes
      widget.style.width = '';
      widget.style.height = '';
    }

  });


};

export const attachResizeEvents = (component: HTMLElement, wrapper: HTMLElement, items: HTMLElement[]): void => {

  let activeWidget: HTMLElement | null = null;
  let activeRow: HTMLElement | null = null;
  const columnWidth = wrapper?.offsetWidth ? wrapper.offsetWidth / 12 : 0;

  const resizeObserver = new ResizeObserver(entries => {
    for(const entry of entries) {
      if(entry.target instanceof HTMLElement) {

        clearTimeout(resizeTimeout);
        resizeTimeout = window.setTimeout(() => {
          if(!wrapper.hasAttribute('data-processing')) {

            // While working out the width of the widgets, use 'floor' to limit the chance of exceeding the available columns on one row
            setWidgetSizes(wrapper, items, entry.target as HTMLElement, 'round');

            console.log('Widget sizes updated due to resize');
            wrapper.removeAttribute('data-processing');
          }
        }, 1000);
      }
    }
  });


  items.forEach(item => {


    item.addEventListener('mousedown', event => {
      activeWidget = item;
      activeRow = item.closest('.widget-row') as HTMLElement;


      const wrapperWidth = wrapper?.offsetWidth ?? 0;
      const columnWidth = wrapperWidth / 12;

      wrapper?.setAttribute('data-interacting', 'true');
      wrapper?.setAttribute('data-resizing', 'true');


      let accWidgetSize = 0;

      activeRow.querySelectorAll('[data-widget-size]').forEach(innerItem => {
        // check if the inner item is before the active item in the row
        if(innerItem === item) return;
        if(innerItem.compareDocumentPosition(item) & Node.DOCUMENT_POSITION_PRECEDING) return;
        accWidgetSize += parseInt(innerItem.getAttribute('data-widget-size') ?? '0');
      });


      item.style.minWidth = `min(${wrapperWidth}px, ${(3 * columnWidth) - 24 + 'px'})`;
      item.style.maxWidth = `min(${wrapperWidth}px, ${((12 - accWidgetSize) * columnWidth) - 16 + 'px'})`;



      items.forEach((innerItem, index) => {

        if(innerItem !== item) {
          innerItem.removeAttribute('data-resizing');
          innerItem.style.width = innerItem.offsetWidth + 'px';
        }
      });

      item.setAttribute('data-resizing', 'true');

    });


    //resizeObserver.observe(item);
  });


  component.addEventListener('mouseup', event => {

    setWidgetSizes(wrapper, items, activeWidget as HTMLElement, 'round');

    // Clear the data attributes used as flags for interaction and resizing
    setTimeout(() => {
      wrapper?.removeAttribute('data-interacting');
      wrapper?.removeAttribute('data-resizing');
      items.forEach(item => item.removeAttribute('data-resizing'));
      activeWidget = null;
      activeRow = null;

      component.dispatchEvent(new CustomEvent('update-widget-data', { bubbles: true, composed: true } ));
    }, 10);
  });



};

export const updateWidgetRows = (component: HTMLElement, wrapper: HTMLElement): void => {

  // Fix the widget rows by removing empty rows and ensuring at least two rows exist
  wrapper.querySelectorAll('.widget-row').forEach(row => {

    const columnCount = Array.from(row.querySelectorAll('[data-item-id]')).reduce((acc, el) => acc + parseInt(el.getAttribute('data-widget-size') ?? '0'), 0);
    row.setAttribute('data-column-count', columnCount.toString());

    if(columnCount > 12) {
      row.setAttribute('data-column-count', '0');

      // Create a new widget row to accommodate overflow widgets
      const newWidgetRow = createWidgetRow();

      if(row.nextSibling) {
        wrapper.insertBefore(newWidgetRow, row.nextSibling);
      } else {
        wrapper.appendChild(newWidgetRow);
      }
      attachDragEventsToRow(component, newWidgetRow, wrapper);

      let currentColumnCount = 0;
      let newWidgetRowColumnCount = 0;
      row.querySelectorAll('[data-item-id]').forEach(el => {
        const widgetSize = parseInt(el.getAttribute('data-widget-size') ?? '0');

        if(currentColumnCount + widgetSize > 12){
          newWidgetRow.appendChild(el);
          newWidgetRowColumnCount += widgetSize;
          newWidgetRow.setAttribute('data-column-count', newWidgetRowColumnCount.toString());
        }
        else {
          currentColumnCount += widgetSize;
          row.setAttribute('data-column-count', currentColumnCount.toString());
        }
      });
    }

    /*
    row.querySelectorAll('[data-item-id]').forEach(el => {

      const widgetSize = parseInt(el.getAttribute('data-widget-size') ?? '0');


      if(!currentWidgetRow)
        currentWidgetRow = row;


      if (
        parseInt(currentWidgetRow.getAttribute('data-column-count') ?? '0') + widgetSize > 12
      ) {


        // Push the new row to the array of widget rows


        newWidgetRow.appendChild(el);

        attachDragEventsToRow(component, newWidgetRow, wrapper);
        currentWidgetRow = newWidgetRow;
      }

    });
*/
    const itemIds = Array.from(row.querySelectorAll('[data-item-id]')).map(el => el.getAttribute('data-item-id'));
    if(itemIds.length === 0) {
      row.remove();
    }
  });

  const firstRow = createWidgetRow();
  wrapper.insertBefore(firstRow, wrapper.firstChild);
  attachDragEventsToRow(component, firstRow, wrapper);

  const secondRow = createWidgetRow();
  wrapper.appendChild(secondRow);
  attachDragEventsToRow(component, secondRow, wrapper);

};

export const updateWidgetData = (component: HTMLElement, wrapper: HTMLElement): void => {

  const widgetOrder = Array.from(wrapper.querySelectorAll('[data-item-id]')).map(el => el.getAttribute('data-item-id'));
  component.setAttribute('data-widget-order', JSON.stringify(widgetOrder));

  const widgetSizes = Array.from(wrapper.querySelectorAll('[data-item-id]')).reduce((acc, el) => {
    const id = el.getAttribute('data-item-id');
    if(id) {
      acc[id] = el.getAttribute('data-widget-size');
    }
    return acc;
  }, {} as Record<string, string>);
  component.setAttribute('data-widget-sizes', JSON.stringify(widgetSizes));

  const widgetRows = Array.from(wrapper.querySelectorAll('.widget-row')).filter(row => {
    const itemIds = Array.from(row.querySelectorAll('[data-item-id]')).map(el => el.getAttribute('data-item-id'));
    return itemIds.length > 0;
  }).map(row => {
    const itemIds = Array.from(row.querySelectorAll('[data-item-id]')).map(el => el.getAttribute('data-item-id'));
    return [...itemIds];
  });
  component.setAttribute('data-widget-rows', JSON.stringify(widgetRows));
};
