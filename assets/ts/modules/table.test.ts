import { describe, expect, it } from './test.ts';
import { createElement, installTestDom } from './test-dom.ts';
import {
  addActionbarSelectionListeners,
  addSelectboxes,
  cleanFilterValues,
  createAppliedFilterButton,
  createFilterActions,
  fixTableCells,
  indexRows,
  profileTableStep,
  setFixedCellsViaHeaders,
  setupPaginationControls,
} from './table.ts';
import { formatData } from './helpers.ts';
import { appendFilterOptions, createFilterDialog, createFilterInput, createFilterOperator, escapeLookerPattern, labelFilterValue } from './table-filter-controls.ts';
import { matchesColumnFilter } from './table-data-columns.ts';

installTestDom();

describe('Shared table controls', () => {
  it('keeps literal commas in a Contains filter through a Looker reload', () => {
    const value = 'Smith, Jane, Jr';
    const pattern = escapeLookerPattern(value);
    expect(pattern === 'Smith^, Jane^, Jr');
    const [filter] = cleanFilterValues([{ type: 'text', operator: 'contains', value: `%${pattern}%` }]);
    expect(filter.value === value);
    expect(matchesColumnFilter('Owner: Smith, Jane, Jr.', filter));
    expect(!matchesColumnFilter('Owner: Smith, John', filter));
    expect(cleanFilterValues([{ value: '[10,20]' }])[0].value === '10,20');
  });

  it('builds labelled filter controls and keeps option values as text', () => {
    const dialog = createFilterDialog('--price-filter');
    expect(dialog.getAttribute('popover') === 'auto');
    expect(dialog.style.getPropertyValue('position-anchor') === '--price-filter');
    const operator = createFilterOperator(['Less than', 'Between']);
    const option = operator.children[0] as HTMLOptionElement;
    expect(option.value === 'less than' && option.textContent === 'Less than');
    const input = createFilterInput('price');
    const label = labelFilterValue('Value', input, 'price');
    expect(input.type === 'number');
    expect(label.hasAttribute('data-filter-label'));
    expect(label.querySelector('.prefix')?.getAttribute('aria-hidden') === 'true');
    const list = document.createElement('datalist');
    appendFilterOptions(list, ['<strong>Example</strong>']);
    expect(list.children[0].textContent === '<strong>Example</strong>');
  });

  it('copies enabled pagination controls and leaves pagination state to the caller', () => {
    const table = createElement('iam-table-data', { dataPageJump: '', dataItemCount: '', dataPage: '2' });
    const pagination = createElement('iam-pagination', { dataPage: '1', dataPerPage: 'true' });
    setupPaginationControls(table, pagination);
    expect(pagination.getAttribute('data-page-jump') === 'true');
    expect(pagination.getAttribute('data-item-count') === 'true');
    expect(pagination.getAttribute('data-per-page') === 'true');
    expect(pagination.getAttribute('data-page') === '1');
  });

  it('handles actionbar bulk selection and detaches listeners on abort', () => {
    const actionbar = createElement('iam-actionbar');
    const abort = new AbortController();
    const calls: string[] = [];
    addActionbarSelectionListeners(actionbar, () => { calls.push('all'); }, () => { calls.push('clear'); }, {
      signal: abort.signal,
    });
    actionbar.dispatchEvent(new CustomEvent('selected', { detail: { selected: '2' } }));
    actionbar.dispatchEvent(new CustomEvent('selected', { detail: { selected: 'all' } }));
    actionbar.dispatchEvent(new Event('none-selected'));
    abort.abort();
    actionbar.dispatchEvent(new CustomEvent('selected', { detail: { selected: 'all' } }));
    actionbar.dispatchEvent(new Event('none-selected'));
    expect(calls.join() === 'all,clear');
  });

  it('provides an update button and adds reset only when supplied', () => {
    const calls: string[] = [];
    const update = (): void => { calls.push('update'); };
    const reset = (): void => { calls.push('reset'); };
    expect(createFilterActions(update).group.children.length === 1);
    const { group, updateButton } = createFilterActions(update, reset);
    const resetButton = group.children[1] as HTMLButtonElement;
    expect(group.classList.contains('btn-group'));
    expect(updateButton.type === 'button' && updateButton.textContent === 'Update');
    expect(resetButton.type === 'button' && resetButton.textContent === 'Reset');
    updateButton.click();
    resetButton.click();
    expect(calls.join() === 'update,reset');
  });
});

describe('Shared applied-filter chip', () => {
  it('uses the existing presentation and an explicit removal button', () => {
    let removed = false;
    const button = createAppliedFilterButton('Property', () => { removed = true; });
    expect(button.getAttribute('part') === 'table-filter');
    expect(button.type === 'button');
    expect(button.classList.contains('tag') && button.classList.contains('wider-colour-3'));
    expect(button.getAttribute('aria-label') === 'Remove filter: Property');
    button.click();
    expect(removed);
  });
});

describe('Optional table diagnostics', () => {
  it('preserves return values and thrown errors when profiling is enabled', () => {
    const target = window as Window & {
      __iamInsightsProfile?: boolean;
      __iamInsightsTableProfile?: Array<{ stage: string; elapsedMs: number }>;
    };
    const enabled = target.__iamInsightsProfile;
    const previous = target.__iamInsightsTableProfile;
    try {
      target.__iamInsightsProfile = false;
      target.__iamInsightsTableProfile = [];
      expect(profileTableStep('disabled', () => 42) === 42);
      expect(target.__iamInsightsTableProfile.length === 0);
      target.__iamInsightsProfile = true;
      expect(profileTableStep('result', () => 42) === 42);
      const failure = new Error('Expected test failure');
      let caught: unknown;
      try {
        profileTableStep('failure', () => { throw failure; });
      } catch (error) {
        caught = error;
      }
      expect(caught === failure);
      expect(target.__iamInsightsTableProfile.map((entry) => entry.stage).join() === 'result,failure');
      expect(target.__iamInsightsTableProfile.every((entry) => entry.elapsedMs >= 0));
    } finally {
      target.__iamInsightsProfile = enabled;
      target.__iamInsightsTableProfile = previous;
    }
  });
});

describe('Table fixed columns', () => {
  it('measures before writing, preserves row offsets and skips unchanged resize writes', () => {
    const table = createElement('table');
    const rows = [createElement('tr'), createElement('tr')];
    const cells = rows.map((row) => {
      table.appendChild(row);
      return [0, 1, 2, 3].map((index) => {
        const cell = createElement('td', { class: index === 0 || index === 2 ? 'td--fixed' : '' });
        row.appendChild(cell);
        return cell;
      });
    });
    let width = 40;
    let writes = 0;
    const operations: string[] = [];
    cells.flat().forEach((cell) => {
      Object.defineProperty(cell, 'offsetWidth', {
        get: (): number => {
          operations.push('read');
          return cell.parentNode === rows[0] ? width : width + 10;
        },
      });
      const setProperty = cell.style.setProperty.bind(cell.style);
      cell.style.setProperty = (name, value): void => {
        operations.push('write');
        writes++;
        setProperty(name, value);
      };
    });
    const originalObserver = globalThis.ResizeObserver;
    let resize: () => void = (): void => {};
    globalThis.ResizeObserver = class {
      constructor(callback) { resize = callback; }
      observe(): void {}
    } as typeof ResizeObserver;
    try {
      setFixedCellsViaHeaders(table);
      expect(operations.lastIndexOf('read') < operations.indexOf('write'));
      expect(cells[0].map((cell) => cell.style.getPropertyValue('--left-offset')).join() === '0px,40px,40px,80px');
      expect(cells[1].map((cell) => cell.style.getPropertyValue('--left-offset')).join() === '0px,50px,50px,100px');
      expect(cells[1][3].dataset.previousColWidths === '100');
      const initialWrites = writes;
      resize();
      expect(writes === initialWrites);
      width = 60;
      operations.length = 0;
      resize();
      expect(operations.lastIndexOf('read') < operations.indexOf('write'));
      expect(cells[0][3].style.getPropertyValue('--left-offset') === '120px');
      expect(cells[1][3].style.getPropertyValue('--left-offset') === '140px');
    } finally {
      globalThis.ResizeObserver = originalObserver;
    }
  });
});


describe('Table cell formatting', () => {
  it('renders plain formatted values without assigning HTML and retains their original values', () => {
    const table = createElement('table');
    const head = createElement('thead');
    const headings = createElement('tr');
    const body = createElement('tbody');
    const row = createElement('tr');
    const values = [
      { format: 'date', value: '29/02/2024' },
      { format: 'datetime', value: '2026-11-17T13:45:00Z' },
      { format: 'price', value: '£1,200.50' },
      { format: 'number', value: '1,234.50' },
      { format: 'number', value: '0' },
      { format: 'capitalise', value: 'pending' },
    ];
    const cells = values.map(({ format, value }) => {
      headings.appendChild(createElement('th', { dataFormat: format }, format));
      const cell = createElement('td', {}, value);
      Object.defineProperty(cell, 'innerHTML', {
        set(): void { throw new Error('Plain formatted values must not be parsed as HTML'); },
      });
      row.appendChild(cell);
      return cell;
    });
    head.appendChild(headings);
    body.appendChild(row);
    table.appendChild(head);
    table.appendChild(body);
    fixTableCells(table);
    values.forEach(({ format, value }, index) => {
      expect(cells[index].textContent === formatData(format, value));
      expect(cells[index].getAttribute('data-original-value') === value);
      expect(cells[index].getAttribute('data-format') === format);
    });
  });

  it('reads each header once and preserves labels, formats, classes and statuses', () => {
    const table = createElement('table');
    const thead = createElement('thead');
    const headRow = createElement('tr');
    const heading = createElement('th', { dataTdClass: 'status-cell', dataFormat: 'capitalise', class: 'd-none' });
    const label = createElement('span', { class: 'th__content' }, 'Status');
    heading.appendChild(label);
    headRow.appendChild(heading);
    thead.appendChild(headRow);
    table.appendChild(thead);
    const tbody = createElement('tbody');
    table.appendChild(tbody);
    const cells = ['pending', 'complete', 'other'].map((value) => {
      const row = createElement('tr');
      const cell = createElement('td', {}, value);
      row.appendChild(cell);
      // A surplus cell must remain untouched when it has no matching heading.
      row.appendChild(createElement('td', {}, 'Unconfigured'));
      tbody.appendChild(row);
      return cell;
    });
    let headerReads = 0;
    const querySelector = heading.querySelector.bind(heading);
    heading.querySelector = (selector): ReturnType<typeof querySelector> => {
      headerReads++;
      return querySelector(selector);
    };
    fixTableCells(table);
    expect(headerReads === 1);
    cells.forEach((cell, index) => {
      expect(cell.getAttribute('data-label') === 'Status');
      expect(cell.classList.contains('status-cell') && cell.classList.contains('d-none'));
      expect(cell.getAttribute('data-format') === 'capitalise');
      expect(cell.getAttribute('data-original-value') === ['pending', 'complete', 'other'][index]);
      expect(cell.textContent === ['Pending', 'Complete', 'Other'][index]);
      expect(!cell.nextElementSibling.hasAttribute('data-label'));
    });
    expect(cells[0].getAttribute('data-content') === 'pending');
    expect(cells[1].getAttribute('data-content') === 'complete');
    expect(!cells[2].hasAttribute('data-content'));
  });
});


describe('Table row selection setup', () => {
  it('preserves selection placement, initial state, labels and existing controls', () => {
    const component = createElement('iam-table-advanced', { dataSelectall: '' });
    const table = createElement('table');
    const thead = createElement('thead');
    const heading = createElement('tr');
    const expandHeading = createElement('th', { class: 'expand-button-heading' });
    heading.appendChild(expandHeading);
    thead.appendChild(heading);
    table.appendChild(thead);
    const tbody = createElement('tbody');
    table.appendChild(tbody);
    const rows = [createElement('tr', { dataSelected: '' }), createElement('tr'), createElement('tr')];
    const expand = createElement('td', { class: 'td--expand' });
    rows[0].appendChild(expand);
    const existing = createElement('td', { class: 'selectrow' });
    rows[2].appendChild(existing);
    rows.forEach((row) => {
      row.appendChild(createElement('td', {}, 'Property'));
      tbody.appendChild(row);
    });
    addSelectboxes(component, table);
    const selected = rows[0].querySelector('.selectrow');
    const unselected = rows[1].querySelector('.selectrow');
    expect(expandHeading.nextElementSibling.classList.contains('selectrow-heading'));
    expect(expand.nextElementSibling === selected);
    expect(rows[1].firstChild === unselected);
    expect(selected.querySelector('input').hasAttribute('checked'));
    expect(!unselected.querySelector('input').hasAttribute('checked'));
    const ids = [selected, unselected].map((cell) => {
      const input = cell.querySelector('input');
      expect(input.getAttribute('type') === 'checkbox' && input.getAttribute('name') === 'row');
      expect(cell.querySelector('label').getAttribute('for') === input.getAttribute('id'));
      expect(cell.querySelector('span').textContent === 'Select row');
      return input.getAttribute('id');
    });
    expect(ids[0] !== ids[1]);
    expect(rows.map((row) => row.getAttribute('data-index')).join() === '1,2,3');
    addSelectboxes(component, table);
    expect(heading.querySelectorAll('.selectrow-heading').length === 1);
    expect(rows.every((row) => row.querySelectorAll('.selectrow').length === 1));
    expect(rows[0].querySelector('.selectrow') === selected);
    expect(rows[2].querySelector('.selectrow') === existing);
  });

  it('preserves original row indices when indexing or adding selection controls after reordering', () => {
    const component = createElement('iam-table-advanced', { dataSelectall: '' });
    const table = createElement('table');
    const body = createElement('tbody');
    const original = createElement('tr', { dataIndex: '41' });
    const next = createElement('tr');
    [original, next].forEach((row) => { row.appendChild(createElement('td', {}, 'Property')); body.appendChild(row); });
    table.appendChild(body);
    indexRows(table);
    addSelectboxes(component, table);
    body.appendChild(original);
    indexRows(table);
    addSelectboxes(component, table);
    expect(original.getAttribute('data-index') === '41');
    expect(next.getAttribute('data-index') === '2');
    expect(original.querySelectorAll('.selectrow').length === 1 && next.querySelectorAll('.selectrow').length === 1);
  });

  it('leaves tables without data-selectall untouched', () => {
    const component = createElement('iam-table-advanced');
    const table = createElement('table');
    const before = table.outerHTML;
    addSelectboxes(component, table);
    expect(table.outerHTML === before);
  });
});
