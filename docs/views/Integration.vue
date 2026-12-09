<script setup>
  import Tabs from '@/components/Tabs/Tabs.vue';
  import { computed, useSlots } from 'vue';

  const componentAttributeFiles = import.meta.glob('../../assets/ts/components/*/*.attributes.ts', { eager: true });
  const slots = useSlots();
  const props = defineProps({
    component: String,
    componentName: String,
    attributes: Array,
    heading: String,
  });
  const component = computed(() => props.component?.replace(/([a-z\d])([A-Z])/g, '$1-$2').toLowerCase());
  const componentReference = computed(() => {
    const name = component.value;
    return componentAttributeFiles[`../../assets/ts/components/${name}/${name}.attributes.ts`];
  });
  const exportPrefix = computed(() => component.value?.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase()));
  const attributeReference = computed(
    () => props.attributes ?? componentReference.value?.[`${exportPrefix.value}Attributes`] ?? []
  );
  const parts = computed(() => componentReference.value?.[`${exportPrefix.value}Parts`] ?? []);
  const attributes = computed(() => attributeReference.value.filter((attribute) => attribute.name !== 'class'));
  const classOptions = computed(
    () => attributeReference.value.find((attribute) => attribute.name === 'class')?.classes ?? []
  );
  const watchedAttributes = computed(() => attributes.value.filter((attribute) => attribute.onChange));

  const showInstall =
    slots['install'] || slots['web-component'] || slots['vue-component'] || slots['html-element'] ? true : false;
  const showLayout = slots['slots'] ? true : false;
  const showModify = computed(() => Boolean(slots['attr'] || attributes.value.length));
  const showClasses = computed(() => Boolean(classOptions.value.length || slots['classes']));
  const showParts = computed(() => Boolean(parts.value.length || slots['parts']));
  const showStyle = computed(() => Boolean(showClasses.value || showParts.value || slots['vars']));
  const showExtend = computed(() =>
    Boolean(
      slots['dispatched-events'] ||
      slots['event-listeners'] ||
      slots['watched-attrs'] ||
      slots['observers'] ||
      watchedAttributes.value.length
    )
  );
  const showTest = true;
  const showTrack = slots['data-layer'] ? true : false;
</script>

<template>
  <h2 class="pb-0 pt-5">{{ heading || 'Integration' }}</h2>
  <Tabs class="container">
    <details v-if="slots['details']">
      <summary><h3>Details</h3></summary>
      <slot name="details"></slot>
    </details>
    <details v-if="showInstall">
      <summary><h3>Install</h3></summary>

      <slot name="install"></slot>

      <h4 v-if="slots['web-component']">Web component</h4>

      <strong class="label" v-if="slots['web-component']">Add the below to your initialise script</strong>
      <pre
        class="mb-5"
        v-if="slots['web-component']"
      ><code>import('../node_modules/@iamproperty/components/assets/js/components/{{ component }}/{{ component }}.component.min').then(module => { // Might need to update the path

  if (!window.customElements.get(`iam-{{ component }}`))
    window.customElements.define(`iam-{{ component }}`, module.default);

}).catch((err) => {
  console.log(err.message);
});</code></pre>

      <strong class="label" v-if="slots['web-component'] || slots['vue-component']"
        >Add the below HTML code to where you want the component to live.</strong
      >

      <slot name="web-component"></slot>

      <h4 v-if="slots['vue-component']" class="pt-2">Vue component</h4>
      <slot name="vue-component"></slot>

      <slot name="html-element"></slot>
    </details>
    <details v-if="showLayout">
      <summary><h3>Layout</h3></summary>

      <h4 v-if="slots['slots']">Slots</h4>
      <slot name="slots"></slot>
    </details>
    <details v-if="slots['data']">
      <summary><h3>Data</h3></summary>

      <slot name="data"></slot>
    </details>
    <details v-if="showModify">
      <summary><h3>Modify</h3></summary>

      <h4>Attributes</h4>
      <template v-if="attributes.length">
        <p v-if="attributes.some((attribute) => !attribute.description)">
          Entries without notes were detected in the component source. Their defaults and usage may need confirmation.
        </p>
        <table>
          <thead>
            <tr>
              <th scope="col">Attribute</th>
              <th scope="col">Default</th>
              <th scope="col">Type</th>
              <th scope="col">Required</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="attribute in attributes" :key="attribute.name">
              <th scope="row">
                <code>{{ attribute.name }}</code>
              </th>
              <td>{{ attribute.defaultValue ?? '-' }}</td>
              <td>{{ attribute.type }}</td>
              <td>{{ attribute.required == null ? '-' : attribute.required ? 'Yes' : 'No' }}</td>
              <td>{{ attribute.description || '-' }}</td>
            </tr>
          </tbody>
        </table>
      </template>
      <details v-if="attributes.length && slots['attr']">
        <summary>Additional attribute guidance</summary>
        <slot name="attr"></slot>
      </details>
      <slot v-else name="attr"></slot>
    </details>
    <details v-if="showStyle">
      <summary><h3>Style</h3></summary>

      <template v-if="showClasses">
        <h4>Classes</h4>
        <table v-if="classOptions.length">
          <thead>
            <tr>
              <th scope="col">Class</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="classOption in classOptions" :key="classOption.name">
              <th scope="row">
                <code>{{ classOption.name }}</code>
              </th>
              <td>{{ classOption.description || '-' }}</td>
            </tr>
          </tbody>
        </table>
        <details v-if="classOptions.length && slots['classes']">
          <summary>Additional class guidance</summary>
          <slot name="classes"></slot>
        </details>
        <slot v-else name="classes"></slot>
        <small class="d-block -pb-5">Classes should be added directly to the component.</small>
      </template>

      <template v-if="showParts">
        <h4>Parts</h4>
        <table v-if="parts.length">
          <thead>
            <tr>
              <th scope="col">Part</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="part in parts" :key="part.name">
              <th scope="row">
                <code>{{ part.name }}</code>
              </th>
              <td>{{ part.description || '-' }}</td>
            </tr>
          </tbody>
        </table>
        <details v-if="parts.length && slots['parts']">
          <summary>Additional part guidance</summary>
          <slot name="parts"></slot>
        </details>
        <slot v-else name="parts"></slot>
        <small class="d-block pb-5">
          Style an exposed part with a selector such as <code>iam-card::part(body)</code>.
        </small>
      </template>

      <h4 v-if="slots['vars']">Notable CSS Variables</h4>

      <slot name="vars"></slot>
      <small v-if="slots['vars']" class="d-block pb-5"
        >There are more CSS Variables used within the component and can be found when inspecting the shadow dom. The
        above are the more notable ones that may effect the styling of the component in a more complicated way.</small
      >
    </details>
    <details v-if="showExtend">
      <summary><h3>Extend</h3></summary>
      <h4 v-if="slots['dispatched-events']">Dispatched events</h4>
      <slot name="dispatched-events"></slot>

      <small v-if="slots['dispatched-events']" class="d-block pb-5"
        >For the page to extend this event it needs to create an event listener on the component, see below:
        <br /><br /><code
          >cardComponent.addEventListener('dispatched-event-name', function(event){ ...do something });</code
        ></small
      >

      <h4 v-if="slots['event-listeners']">Event Listeners</h4>
      <slot name="event-listeners"></slot>

      <small v-if="slots['event-listeners']" class="d-block pb-5"
        >Events can also be dispatched onto the component and listened for using an event listener created inside of the
        component JavaScript, see below: <br /><br /><code
          >cardComponent.addEventListener('event-name', function(event){ ...do something });</code
        ></small
      >

      <template v-if="slots['watched-attrs'] || watchedAttributes.length">
        <h4>Watched Attributes</h4>
        <table v-if="watchedAttributes.length">
          <thead>
            <tr>
              <th scope="col">Attribute</th>
              <th scope="col">Type</th>
              <th scope="col">Notes</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="attribute in watchedAttributes" :key="attribute.name">
              <th scope="row">
                <code>{{ attribute.name }}</code>
              </th>
              <td>{{ attribute.type }}</td>
              <td>{{ attribute.onChange }}</td>
            </tr>
          </tbody>
        </table>
        <details v-if="watchedAttributes.length && slots['watched-attrs']">
          <summary>Additional guidance for watched attributes</summary>
          <slot name="watched-attrs"></slot>
        </details>
        <slot v-else name="watched-attrs"></slot>
      </template>

      <h4 v-if="slots['observers']">Mutation observers</h4>
      <slot name="observers"></slot>
    </details>
    <details v-if="showTest">
      <summary><h3>Test</h3></summary>

      <h4>Acceptance criteria</h4>
      <ul class="mb-4">
        <li>The component should work as detailed on this page.</li>
        <li>The component should meet the relevant NFRs detailed in the <a href="/launch">launch list page</a>.</li>
        <li>
          The component should work as described on all browsers and devices which we support at the full level. See the
          <a href="/browser-support">browser support page</a> for details.
        </li>
      </ul>

      <h5 v-if="slots['criteria']" class="lead pb-2">Component Acceptance criteria</h5>
      <slot name="criteria"></slot>

      <h4 v-if="slots['keyboard']">Keyboard commands</h4>
      <slot name="keyboard"></slot>
    </details>
    <!--
    <details v-if="showTrack">
      <summary><h3>Track</h3></summary>

      <h4 v-if="slots['data-layer']">DataLayer events</h4>

      <span class="h6">Global Events</span>
      <table v-if="slots['data-layer']">
        <thead>
          <tr>
            <th>Event</th>
            <th>Dispatched</th>
            <th>Details</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>customElementRegistered</th>
            <td>When component is registered (Usually on page load)</td>
            <td>{ "event": "customElementRegistered", "element": "{{ props.componentName }}" }</td>
          </tr>
          <tr>
            <th>customElementAdded</th>
            <td>When component is added to the page</td>
            <td>{ "event": "customElementAdded", "element": "{{ props.componentName }}" }</td>
          </tr>
        </tbody>
      </table>
      <span class="h6">Component Events</span>
      <slot name="data-layer"></slot>

      <small v-if="slots['dispatched-events']" class="d-block pb-5"
        >Data layer events are pushed to a basic JavaScript object that can be picked up by seperate JavaScript which is
        usually a 3rd party like Google Analytics.</small
      >
    </details>
    -->
    <details v-if="slots['examples']">
      <summary>Examples</summary>
      <h3>Examples</h3>
      <slot name="examples"></slot>
    </details>
  </Tabs>
</template>

<style scoped>
  tr > th:first-child,
  :slotted(table) tr > th:first-child {
    white-space: nowrap;
  }
</style>
