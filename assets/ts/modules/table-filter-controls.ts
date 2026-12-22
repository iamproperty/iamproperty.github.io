// Looker advanced expressions use unescaped commas to separate alternatives.
export const escapeLookerPattern = (value: string): string => value.replace(/[,^]/g, '^$&');

export const unescapeLookerPattern = (value: string): string => value.replace(/\^([,^])/g, '$1');

export const filterOperators = (type = 'text'): string[] => {
  if (type === 'select') return ['equals', 'does not equal'];
  if (type === 'date') return ['equals', 'does not equal', 'before', 'after', 'between'];
  if (type === 'number' || type === 'price') return ['equals', 'does not equal', 'less than', 'greater than', 'between'];
  return ['contains', 'does not contain', 'equals', 'does not equal', 'begins with', 'ends with'];
};

export const createFilterDialog = (anchor: string): HTMLDialogElement => {
  const dialog = document.createElement('dialog');
  dialog.className = 'dialog--inline-filter';
  dialog.setAttribute('popover', 'auto');
  dialog.style.setProperty('position-anchor', anchor);
  return dialog;
};

const filterLabel = (text: string): HTMLLabelElement => {
  const label = document.createElement('label');
  label.className = 'mb-0';
  const caption = document.createElement('span');
  caption.className = 'visually-hidden';
  caption.textContent = text;
  label.appendChild(caption);
  return label;
};

export const createFilterOperator = (operators: string[]): HTMLSelectElement => {
  const select = document.createElement('select');
  select.className = 'mt-0 select--minimal';
  select.setAttribute('data-operator', '');
  for (const operator of operators) {
    const option = document.createElement('option');
    option.value = operator.toLowerCase();
    option.textContent = operator;
    select.appendChild(option);
  }
  return select;
};

export const labelFilterOperator = (select: HTMLSelectElement): HTMLLabelElement => {
  const label = filterLabel('Operator');
  label.classList.add('text-heading', 'w-100');
  label.appendChild(select);
  return label;
};

export const createFilterInput = (type: string): HTMLInputElement => {
  const input = document.createElement('input');
  input.type = type === 'price' ? 'number' : type;
  input.autocomplete = 'off';
  return input;
};

export const labelFilterValue = (
  text: string,
  control: HTMLInputElement | HTMLSelectElement,
  type: string,
  wrapped = true
): HTMLLabelElement => {
  const label = filterLabel(text);
  if (!wrapped) {
    label.appendChild(control);
    return label;
  }
  label.setAttribute('data-filter-label', '');
  const wrapper = document.createElement('span');
  const icon = (className: string): HTMLSpanElement => {
    const span = document.createElement('span');
    span.className = className;
    span.setAttribute('aria-hidden', 'true');
    return span;
  };
  if (type === 'price') wrapper.appendChild(icon('prefix fa-regular fa-sterling-sign'));
  wrapper.appendChild(control);
  if (type === 'date') {
    wrapper.appendChild(icon('suffix fa-regular fa-calendar-days'));
  }
  else if (!['select', 'number', 'price'].includes(type)) wrapper.appendChild(icon('suffix fa-solid fa-magnifying-glass'));
  label.appendChild(wrapper);
  return label;
};

export const appendFilterOptions = (
  list: HTMLSelectElement | HTMLDataListElement,
  values: string[],
  emptyLabel?: string
): void => {
  for (const value of values) {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = value === '' ? (emptyLabel ?? '') : value;
    list.appendChild(option);
  }
};
