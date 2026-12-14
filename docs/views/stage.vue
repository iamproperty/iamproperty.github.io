<script setup>
  import { computed, onBeforeUnmount, ref, watch } from 'vue';
  import { isNavigationFailure, NavigationFailureType, useRoute, useRouter } from 'vue-router';
  import Multiselect from '@/components/Multiselect/Multiselect.vue';
  import Notification from '@/components/Notification/Notification.vue';
  import colourUtilities from '../../assets/sass/utilities/colours.scss?raw';

  const route = useRoute();
  const router = useRouter();
  // Watch every query parameter so each change refreshes the preview.
  const queryString = computed(() => route.fullPath.slice(route.path.length).split('#', 1)[0]);
  // Accept both the bundle name (card) and the custom element tag (iam-card).
  const componentName = computed(() =>
    typeof route.query.component === 'string' ? route.query.component.trim().toLowerCase().replace(/^iam-/, '') : ''
  );
  // Vite indexes the built bundles so the stage can import only the selected component.
  const bundles = import.meta.glob('../../assets/js/components/*/*.component.min.js');
  const examples = import.meta.glob('../../assets/ts/components/*/*.example.html', {
    query: '?raw',
    import: 'default',
  });
  const references = import.meta.glob('../../assets/ts/components/*/*.attributes.ts');
  const imageFields = {
    'data-image': imageField(
      import.meta.glob('../../public/example-images/*.{avif,gif,jpeg,jpg,png,svg,webp}', {
        query: '?url',
        import: 'default',
        eager: true,
      }),
      '/example-images',
      'No image'
    ),
    'data-illustration': imageField(
      import.meta.glob('../../public/img/illustrations/**/*.{avif,gif,jpeg,jpg,png,svg,webp}', {
        query: '?url',
        import: 'default',
        eager: true,
      }),
      '/img/illustrations',
      'No illustration'
    ),
  };
  const preview = ref(null);
  const stageElement = ref(null);
  const missingExampleMessage = 'No HTML example found for this component.';
  const message = ref('');
  const configuration = ref(null);
  const configMinimised = ref(false);
  const resetCount = ref(0);
  const form = computed(() => (configuration.value?.name === componentName.value ? configuration.value : null));
  const formAttributes = computed(() => form.value?.attributes.filter(({ name }) => name !== 'class') ?? []);
  const classes = computed(() => form.value?.attributes.find((attribute) => attribute.name === 'class')?.classes ?? []);
  // The utility map generates the same colour classes used by the preview.
  const colourClasses = Array.from(
    colourUtilities.matchAll(/['"]([a-z\d-]+)['"]\s*:\s*var\(\s*--colour-\1\s*\)/g),
    ([, name]) => `colour-${name}`
  );
  const classOptions = computed(() => {
    const options = new Map(
      classes.value.filter(({ name }) => !name.includes('*')).map((option) => [option.name, option])
    );
    const colourPattern = classes.value.find(({ name }) => name === 'colour-*');
    if (colourPattern) {
      for (const name of colourClasses) {
        if (!options.has(name)) options.set(name, { ...colourPattern, name });
      }
    }
    return [...options.values()];
  });
  const classPatterns = computed(() => classes.value.filter(({ name }) => name.includes('*') && name !== 'colour-*'));
  const selectedClasses = computed(() => (form.value ? (fieldValue('class') ?? '').split(/\s+/).filter(Boolean) : []));
  let queryUpdateTimer;
  let liveTarget;
  let loadedComponent;

  onBeforeUnmount(() => clearTimeout(queryUpdateTimer));

  function imageField(files, publicDirectory, emptyLabel) {
    const urls = new Set();
    const folders = new Map();
    const paths = Object.keys(files).sort((a, b) => a.localeCompare(b));
    for (const path of paths) {
      const relative = path.slice(`../../public${publicDirectory}/`.length).split('/');
      const url = `${publicDirectory}/${relative.map(encodeURIComponent).join('/')}`;
      const name = relative.pop();
      const folder = relative.join('/');
      urls.add(url);
      if (!folders.has(folder)) folders.set(folder, []);
      folders.get(folder).push({ name, url });
    }
    const rootImages = folders.get('') ?? [];
    folders.delete('');
    return { emptyLabel, urls, rootImages, folders };
  }

  function hasUnlistedImage(name) {
    const value = fieldValue(name);
    return value && !imageFields[name].urls.has(value);
  }

  function componentBundle(name) {
    // The original chart is still in source but has no published bundle.
    if (name === 'chart') return () => import('../../assets/ts/components/chart/chart.component');
    return bundles[`../../assets/js/components/${name}/${name}.component.min.js`];
  }

  async function registerExampleComponents(template) {
    const names = new Set();
    for (const element of template.content.querySelectorAll('*')) {
      if (element.localName.startsWith('iam-')) names.add(element.localName.slice(4));
    }
    // Table components also use pagination inside their shadow roots.
    if (Array.from(names).some((name) => ['table', 'table-basic', 'table-advanced', 'table-ajax', 'table-data'].includes(name))) {
      names.add('pagination');
    }
    await Promise.all(Array.from(names, async (name) => {
      const tag = `iam-${name}`;
      const load = componentBundle(name);
      if (!load || customElements.get(tag)) return;
      const bundle = await load();
      if (!customElements.get(tag)) customElements.define(tag, bundle.default);
    }));
  }

  watch(stageElement, (element) => {
    for (const table of element?.querySelectorAll('iam-table-data') ?? []) {
      const records = table.querySelector('script[type="application/json"][data-example-records]');
      if (records) table.setData(JSON.parse(records.textContent));
    }
  }, { flush: 'post' });

  function storageKey(name) {
    return `iam-stage:${name}`;
  }

  function savedConfiguration(name) {
    try {
      return localStorage.getItem(storageKey(name));
    } catch {
      return null;
    }
  }

  function readValues(raw, attributes) {
    if (typeof raw !== 'string') return {};

    try {
      const parsed = JSON.parse(raw);
      const values = {};
      for (const { name, type } of attributes) {
        if (!parsed || !Object.hasOwn(parsed, name)) continue;
        const value = parsed[name];
        if (value === null || (typeof value === 'string' && (type !== 'Presence' || value === '')))
          values[name] = value;
      }
      return values;
    } catch {
      return {};
    }
  }

  function configurationLocation(values) {
    // Keep an empty config explicit so opening the link does not restore saved settings.
    const config = JSON.stringify(values, (_key, value) => (value === null ? undefined : value));
    return { path: route.path, query: { ...route.query, config }, hash: route.hash };
  }

  function attributeLabel(name) {
    return name
      .replace(/^data-/, '')
      .replace(/-/g, ' ')
      .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
  }

  function fieldValue(name) {
    const { values, defaults } = form.value;
    const value = values[name];
    return value === undefined ? defaults[name] : value;
  }

  function setField(name, value) {
    form.value.values[name] = value;
    clearTimeout(queryUpdateTimer);
    // Wait for a pause in typing before replacing the URL and remounting the preview.
    queryUpdateTimer = setTimeout(async () => {
      if (!form.value) return;
      const location = configurationLocation(form.value.values);
      const target = router.resolve(location);
      liveTarget = target;
      try {
        await router.replace(location);
      } finally {
        if (liveTarget === target) liveTarget = undefined;
      }
    }, 250);
  }

  function limitColourClasses(value) {
    const names = value.split(/\s+/).filter(Boolean);
    const isColour = (name) => name.startsWith('colour-');
    const lastColour = names.findLastIndex(isColour);
    if (names.findIndex(isColour) === lastColour) return value;
    return names.filter((name, index) => index === lastColour || !isColour(name)).join(' ');
  }

  function updateClassSelection(event) {
    const documented = new Set(classOptions.value.map(({ name }) => name));
    const checkedInputs = event.currentTarget.querySelectorAll('input[type="checkbox"]:checked');
    const checked = new Set(Array.from(checkedInputs, (input) => input.value));
    const current = selectedClasses.value;
    const classes = current.filter((name) => !documented.has(name) || checked.has(name));
    for (const name of current) checked.delete(name);
    const value = limitColourClasses([...classes, ...checked].join(' ')) || null;
    if (value !== fieldValue('class')) setField('class', value);

    // Let the multiselect finish handling the current selection before moving the old colour back.
    for (const input of checkedInputs) {
      if (selectedClasses.value.includes(input.value)) continue;
      input.checked = false;
      queueMicrotask(() => {
        if (input.isConnected && !input.checked) input.dispatchEvent(new Event('change', { bubbles: true }));
      });
    }
  }

  function saveConfiguration() {
    const { name, values } = form.value;
    try {
      localStorage.setItem(storageKey(name), JSON.stringify(values));
    } catch {
      // The URL still retains the configuration if browser storage is unavailable.
    }
  }

  async function resetConfiguration() {
    clearTimeout(queryUpdateTimer);
    liveTarget = undefined;
    const { name, attributes } = form.value;
    const values = readValues(savedConfiguration(name), attributes);
    const failure = await router.replace(configurationLocation(values));
    // The URL may already match while an edit is waiting to be applied.
    if (isNavigationFailure(failure, NavigationFailureType.duplicated)) resetCount.value++;
  }

  async function clearConfiguration() {
    clearTimeout(queryUpdateTimer);
    liveTarget = undefined;
    try {
      localStorage.removeItem(storageKey(form.value.name));
    } catch {
      message.value = 'Could not clear saved settings.';
      return;
    }

    const query = { ...route.query };
    delete query.config;
    const failure = await router.replace({ path: route.path, query, hash: route.hash });
    if (!failure || isNavigationFailure(failure, NavigationFailureType.duplicated)) window.location.reload();
  }

  function previewValue(name, value) {
    if (name === 'data-url' || name === 'data-url-2') {
      // Data sources can supply HTML that the component inserts into the page.
      const url = new URL(value, window.location.href);
      if (url.origin !== window.location.origin || !['http:', 'https:'].includes(url.protocol)) {
        throw new Error('Use a data URL from this site in the preview.');
      }
    }
    if (/^\s*(?:javascript|vbscript|data):|&(?:#|[a-z][a-z\d]*;)/i.test(value.replace(/[\t\n\r]/g, ''))) {
      throw new Error('Use plain text or a web URL in the preview fields.');
    }

    // Some components interpolate attribute values into their own HTML templates.
    return value.replace(/[<>"'`]/g, (character) => `&#${character.charCodeAt(0)};`);
  }

  watch(
    [queryString, resetCount],
    async ([currentQuery, currentReset], _previous, onCleanup) => {
      const name = componentName.value;
      // Keep the form mounted during its own URL updates so typing can continue.
      const keepDraft = route.fullPath === liveTarget?.fullPath && form.value?.name === name;
      if (!keepDraft) clearTimeout(queryUpdateTimer);
      if (!name) {
        preview.value = null;
        message.value = 'Choose a component with the URL, for example /stage?component=card.';
        return;
      }

      if (!componentBundle(name)) {
        preview.value = null;
        message.value = 'Component not found.';
        return;
      }

      // Ignore a pending import if the selection changes or the stage unmounts.
      let active = true;
      onCleanup(() => {
        active = false;
      });

      try {
        // Read and parse the example once for the selected component. Its preview can then be replaced in one render.
        if (loadedComponent?.name !== name) {
          preview.value = null;
          message.value = 'Loading component...';
          const tag = `iam-${name}`;
          const loadExample = examples[`../../assets/ts/components/${name}/${name}.example.html`];
          const loadReference = references[`../../assets/ts/components/${name}/${name}.attributes.ts`];
          const [html, reference] = await Promise.all([
            loadExample?.(),
            loadReference?.(),
          ]);
          if (!active) return;

          const exportPrefix = name.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
          const componentAttributes = reference?.[`${exportPrefix}Attributes`] ?? [];
          const hasExample = Boolean(html?.trim());
          const template = document.createElement('template');
          template.innerHTML = hasExample ? html : '';
          const options = new Map();
          for (const element of template.content.querySelectorAll('[data-option][data-option-tag]')) {
            const name = element.dataset.option;
            const label = element.dataset.optionTag;
            if (!name || !label || componentAttributes.some((attribute) => attribute.name === name)) continue;
            if (element.dataset.optionType === 'text') {
              options.set(name, { name, label, type: 'String', defaultValue: element.textContent.trim() });
            } else {
              options.set(name, { name, label, type: 'Presence' });
            }
          }
          const attributes = [...componentAttributes, ...options.values()];
          const elements = template.content.querySelectorAll(tag);
          for (const element of elements) {
            const value = element.getAttribute('class');
            if (value) element.setAttribute('class', limitColourClasses(value));
          }
          const defaults = Object.fromEntries(componentAttributes.map(({ name }) => [name, elements[0]?.getAttribute(name)]));

          if (hasExample) await registerExampleComponents(template);
          if (!active) return;
          loadedComponent = { name, tag, attributes, options, template: hasExample ? template : null, defaults };
        }

        const { tag, attributes, options, template, defaults } = loadedComponent;
        // A shared configuration takes precedence over settings saved on this device.
        const useSaved = route.query.config === undefined;
        const values = readValues(useSaved ? savedConfiguration(name) : route.query.config, attributes);
        const originalClass = values.class;
        if (typeof originalClass === 'string') values.class = limitColourClasses(originalClass);
        if ((useSaved && Object.keys(values).length) || values.class !== originalClass) {
          await router.replace(configurationLocation(values));
          if (!active) return;
        }

        const renderKey = `${currentReset}:${currentQuery}`;
        if (!keepDraft) configuration.value = { name, attributes, values, defaults, pickerKey: renderKey };
        if (!template) {
          preview.value = null;
          message.value = missingExampleMessage;
          return;
        }

        // Apply the settings to the example before its custom elements are created.
        const markup = template.cloneNode(true);
        for (const element of markup.content.querySelectorAll('[data-option]')) {
          const name = element.dataset.option;
          const option = options.get(name);
          if (!option) continue;
          if (option.type === 'Presence') {
            if (values[name] !== '') element.remove();
          } else {
            const text = values[name]?.trim();
            if (text) element.textContent = text;
            else element.remove();
          }
        }
        const elements = markup.content.querySelectorAll(tag);
        for (const [attribute, value] of Object.entries(values)) {
          if (options.has(attribute)) continue;
          let attributeValue;
          try {
            attributeValue = value === null ? null : previewValue(attribute, value);
          } catch (error) {
            message.value = error.message;
            return;
          }
          for (const element of elements) {
            if (attributeValue === null) element.removeAttribute(attribute);
            else element.setAttribute(attribute, attributeValue);
          }
        }

        message.value = '';
        preview.value = { key: renderKey, html: markup.innerHTML };
      } catch {
        if (active) message.value = 'Could not load the component.';
      }
    },
    { immediate: true }
  );
</script>
<template>

<div class="wrapper">

  <div v-if="preview" ref="stageElement" :key="preview.key" class="stage" v-html="preview.html"></div>
  <div v-else class="stage">
    <Notification v-if="message === missingExampleMessage" data-status="danger" role="alert">
      {{ message }}
    </Notification>
    <p v-else role="status">{{ message }}</p>
  </div>
  <p v-if="preview && message" role="status">{{ message }}</p>

  <div v-if="formAttributes.length || classes.length" class="config">
    <div class="d-flex justify-content-end" :class="{ 'mb-2': !configMinimised }">
      <button
        type="button"
        class="btn btn-action border-0 m-0"
        aria-controls="stage-config-form"
        :aria-expanded="!configMinimised"
        @click="configMinimised = !configMinimised"
      >
        {{ configMinimised ? 'Expand config' : 'Minimise config' }}
        <i :class="configMinimised ? 'fa-regular fa-square-plus me-0' : 'fa-regular fa-square-minus me-0'"></i>
      </button>
    </div>
    <form v-show="!configMinimised" id="stage-config-form" @submit.prevent="saveConfiguration">

      <div v-if="classes.length" class="mb-3">
        <Multiselect
          v-if="classOptions.length"
          :key="form.pickerKey"
          placeholder="Select classes"
          @change.capture="updateClassSelection"
          @clear="updateClassSelection"
        >
          <span slot="label">Classes</span>
          <label v-for="option in classOptions" :key="option.name" class="tag" :title="option.description">
            <input type="checkbox" :value="option.name" :checked="selectedClasses.includes(option.name)" />
            {{ option.name }}
          </label>
        </Multiselect>
        <small v-for="option in classPatterns" :key="option.name" class="d-block">
          <code>{{ option.name }}</code> {{ option.description }}
        </small>
      </div>

      <div v-for="attribute in formAttributes" :key="attribute.name">
        <label :for="`stage-config-${attribute.name}`"
          >{{ attribute.label ?? attributeLabel(attribute.name) }}
          <input
            v-if="attribute.type === 'Presence'"
            :id="`stage-config-${attribute.name}`"
            type="checkbox"
            :checked="fieldValue(attribute.name) != null"
            :aria-describedby="attribute.description ? `stage-config-${attribute.name}-help` : undefined"
            @change="setField(attribute.name, $event.target.checked ? '' : null)"
          />
          <select
            v-else-if="attribute.type === 'Image URL' && imageFields[attribute.name]"
            :id="`stage-config-${attribute.name}`"
            :value="fieldValue(attribute.name) ?? ''"
            :aria-describedby="attribute.description ? `stage-config-${attribute.name}-help` : undefined"
            @change="setField(attribute.name, $event.target.value || null)"
          >
            <option value="">{{ imageFields[attribute.name].emptyLabel }}</option>
            <option
              v-if="hasUnlistedImage(attribute.name)"
              :value="fieldValue(attribute.name)"
              disabled
            >
              {{ fieldValue(attribute.name).split(/[?#]/, 1)[0].split('/').at(-1) }}
            </option>
            <option v-for="image in imageFields[attribute.name].rootImages" :key="image.url" :value="image.url">
              {{ image.name }}
            </option>
            <optgroup v-for="[folder, images] in imageFields[attribute.name].folders" :key="folder" :label="folder">
              <option v-for="image in images" :key="image.url" :value="image.url">{{ image.name }}</option>
            </optgroup>
          </select>
          <input
            v-else
            :id="`stage-config-${attribute.name}`"
            :type="attribute.type === 'Number' ? 'number' : 'text'"
            class="form-control"
            :value="fieldValue(attribute.name) ?? ''"
            :placeholder="attribute.defaultValue"
            :aria-describedby="attribute.description ? `stage-config-${attribute.name}-help` : undefined"
            @input="setField(attribute.name, $event.target.value || null)"
          />
          <span v-if="attribute.description" :id="`stage-config-${attribute.name}-help`" class="d-block hint">
            {{ attribute.description }}
          </span></label
        >
      </div>


      <div class="btn__group">
        <button type="submit" class="btn btn-primary">Save</button>
        <button type="button" class="btn btn-secondary" @click="resetConfiguration">Reset</button>
        <button type="button" class="btn btn-tertiary" @click="clearConfiguration">Clear config</button>
      </div>
    </form>
  </div>
</div>
</template>
<style scoped lang="scss">

  .wrapper {
    display: grid;
    grid-column: full-width;
    grid-template-columns: subgrid;
    min-height: 100vh;
  }
  .stage {
    padding-top: 1rem;
    display: grid;
    grid-template-columns: subgrid;
  }
  .config {
    grid-column: full-width;
    padding: 1rem;
    position: sticky;
    top: 100%;
    left: 0;
    bottom: 0;
    background: var(--colour-light);
    outline: 1px solid var(--colour-border);
    max-height: 100vh;
    overflow-y: auto;


    form {
      display: flex;

      flex-wrap: wrap;
      gap: 1rem;

      > * {

        width: auto;
        min-width: 20rem;
        max-width: 30rem;

        label {
          margin-bottom: 0;
        }
      }

      > .btn__group {
        width: 100%;
        max-width: 100%;
        padding-top: 0;
      }


    }
  }

iam-multiselect::part(dropdown){
  max-height: 10rem;
}
</style>
