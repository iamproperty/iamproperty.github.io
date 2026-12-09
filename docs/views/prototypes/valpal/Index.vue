<script setup lang="ts">
  import { computed, nextTick, onMounted, ref } from 'vue';
  import BarChart from '@/components/BarChart/BarChart.vue';
  import BranchSelector from '@/components/BranchSelector/BranchSelector.vue';
  import Card from '@/components/Card/Card.vue';
  import Nav from '@/components/Nav/Nav.vue';
  import STDNav from '@/components/STDNav/STDNav.vue';
  import oneLogo from './one-logo.png';

  const unavailableSections = ['Campaigns', 'Portal Enquiries', 'Revenue'];
  const getAccessToken = () => null;

  const stages = [
    { label: 'New leads', status: 'New', colour: 'var(--wider-colour-21)' },
    { label: 'Nurturing', status: 'Nurturing', colour: 'var(--wider-colour-5)' },
    { label: 'Engaged', status: 'Engaged', colour: 'var(--wider-colour-22)' },
    { label: 'Call requested', status: 'Call requested', colour: 'var(--wider-colour-20)' },
    { label: 'Appt requested', status: 'Appt requested', colour: 'var(--wider-colour-14)' },
  ] as const;

  type LeadStatus = (typeof stages)[number]['status'];
  type LeadType = 'Sales' | 'Lettings';
  type ContactAction = 'Email' | 'Message' | 'Call';
  type Lead = {
    id: number;
    name: string;
    address: string;
    status: LeadStatus;
    type: LeadType;
    age: string;
    actions: ContactAction[];
    email?: string;
    phone?: string;
  };

  const contactIcons = { Email: 'envelope', Message: 'message', Call: 'phone' };
  const leads = ref<Lead[]>([
    {
      id: 1,
      name: 'Sarah Mitchell',
      address: '3 bed semi, Oakwood Drive',
      status: 'New',
      type: 'Sales',
      age: '0d ago',
      actions: ['Email', 'Message'],
    },
    {
      id: 2,
      name: 'James Thornton',
      address: '3 bed semi, Oakwood Drive',
      status: 'Appt requested',
      type: 'Lettings',
      age: '1d ago',
      actions: ['Email', 'Message'],
    },
    {
      id: 3,
      name: 'Emma Richardson',
      address: '3 bed semi, Oakwood Drive',
      status: 'Nurturing',
      type: 'Sales',
      age: '2d ago',
      actions: ['Call', 'Email'],
    },
    {
      id: 4,
      name: 'David Holmes',
      address: '3 bed semi, Oakwood Drive',
      status: 'Engaged',
      type: 'Sales',
      age: '2d ago',
      actions: ['Call', 'Email', 'Message'],
    },
    {
      id: 5,
      name: 'Priya Shah',
      address: '2 bed flat, Elm Road',
      status: 'Call requested',
      type: 'Lettings',
      age: '3d ago',
      actions: ['Call', 'Email'],
    },
    {
      id: 6,
      name: 'Oliver Green',
      address: '4 bed detached, Park Avenue',
      status: 'Appt requested',
      type: 'Sales',
      age: '4d ago',
      actions: ['Call', 'Email'],
    },
  ]);

  const metrics = [
    { label: 'Leads in', value: 65, change: 14, statuses: [] },
    { label: 'Positive outcomes', value: 8, change: 14, statuses: ['Engaged', 'Appt requested', 'Call requested'] },
    { label: 'Appt requested', value: 6, change: -4, statuses: ['Appt requested'] },
    { label: 'Call requested', value: 8, change: 14, statuses: ['Call requested'] },
  ] as const;

  const channels = [
    { label: 'Email', icon: 'envelope', stats: ['Sent: 1240', 'Opened: 687', 'Replied: 156'], rate: '12.6%' },
    { label: 'SMS', icon: 'message', stats: ['Sent: 856', 'Opened: 780', 'Replied: 203'], rate: '23.7%' },
    { label: 'WhatsApp', icon: 'whatsapp', stats: ['Sent: 634', 'Opened: 589', 'Replied: 267'], rate: '42.1%' },
    { label: 'AI call', icon: 'phone', stats: ['Attempted: 89', 'Answered: 89', 'Conversations: 45'], rate: '50.6%' },
  ];

  const sources = [
    { name: 'Rightmove', sales: 107, lettings: 87 },
    { name: 'Zoopla', sales: 120, lettings: 80 },
    { name: 'ValPal', sales: 100, lettings: 60 },
    { name: 'Referral', sales: 72, lettings: 87 },
    { name: 'Walk-in', sales: 72, lettings: 80 },
    { name: 'Facebook', sales: 100, lettings: 52 },
  ];

  const chartView = ref<'chart' | 'list'>('chart');
  const sourceChart = ref<HTMLElement | null>(null);
  const search = ref('');
  const showAll = ref(false);
  const leadFilter = ref<{ label: string; statuses: readonly LeadStatus[] } | null>(null);
  const recentHeading = ref<HTMLElement | null>(null);
  const addedLeads = ref(0);
  const statusMessage = ref('');
  const dialog = ref<HTMLDialogElement | null>(null);
  const dialogTitle = ref('');
  const dialogText = ref('');
  const addingLead = ref(false);
  const draft = ref({ name: '', address: '', email: '', phone: '', type: 'Sales' as LeadType });

  onMounted(async () => {
    await customElements.whenDefined('iam-barchart');
    // The chart applies its small-data classes before it inserts the table.
    sourceChart.value?.querySelector('.wide-chart')?.classList.remove('chart--fit-content', 'chart--no-scale');
  });

  const visibleLeads = computed(() => {
    const query = search.value.trim().toLowerCase();
    const statuses = leadFilter.value?.statuses;
    const matches = leads.value.filter((lead) => {
      const details = [lead.name, lead.address, lead.email, lead.phone];
      return (
        (!statuses?.length || statuses.includes(lead.status)) &&
        (!query || details.some((detail) => detail?.toLowerCase().includes(query)))
      );
    });
    return showAll.value || query || leadFilter.value ? matches : matches.slice(0, 4);
  });

  function viewLeads(filter: typeof leadFilter.value = null) {
    search.value = '';
    leadFilter.value = filter;
    showAll.value = true;
    recentHeading.value?.focus();
    recentHeading.value?.scrollIntoView({ block: 'start' });
  }

  function toggleLeadList() {
    if (!showAll.value) {
      viewLeads();
      return;
    }

    showAll.value = false;
    leadFilter.value = null;
    search.value = '';
  }

  async function openDialog(title: string, description = '', addLead = false) {
    addingLead.value = addLead;
    dialogTitle.value = title;
    dialogText.value = description;
    await nextTick();
    dialog.value?.showModal();
  }

  function showContact(lead: Lead, action: ContactAction) {
    const detail = action === 'Email' ? lead.email : lead.phone;
    openDialog(action + ' ' + lead.name, detail || 'Contact details are unavailable for this sample lead.');
  }

  function closeNavMenu(event: MouseEvent) {
    if (!(event.target instanceof Element) || !event.target.closest('a, button')) return;
    if (event.target.closest('[slot="secondary"], [slot="account"]')) return;

    event.target.closest('iam-nav > details[open]')?.querySelector<HTMLElement>(':scope > summary')?.click();
    event.target.closest('iam-nav')?.dispatchEvent(new CustomEvent('request-close'));
  }

  function saveLead() {
    const name = draft.value.name.trim();
    const address = draft.value.address.trim();
    if (!name || !address) return;

    addedLeads.value += 1;
    leads.value.unshift({
      ...draft.value,
      id: 6 + addedLeads.value,
      name,
      address,
      status: 'New',
      age: '0d ago',
      actions: ['Email', 'Message', 'Call'],
    });
    draft.value = { name: '', address: '', email: '', phone: '', type: 'Sales' };
    dialog.value?.close();
    viewLeads();
    statusMessage.value = name + ' added to recent leads.';
  }
</script>

<template>

  <nav>
    <Nav
      class="nav--md-compressed"
      role="navigation"
      aria-label="ValPal"
      data-account-btn-title="My account"
      @click="closeNavMenu"
    >

      <a href="/" class="brand brand--property" slot="logo">
        <svg>
          <title>iam key</title>
          <use xlink:href="/svg/logo.svg#logo-property"></use>
        </svg>
      </a>

      <BranchSelector slot="secondary">
        <label><input type="checkbox" name="valpal-branch" value="gosforth" checked /> Gosforth Agent &amp; Co</label>
      </BranchSelector>
      <STDNav slot="secondary" data-mode="mock" :get-access-token="getAccessToken" />

      <a href="#valpal-dashboard" aria-current="page">Dashboard</a>
      <details>
        <summary>Lead Engagement</summary>
        <div>
          <details>
            <summary>Lead pipeline</summary>
            <div>
              <a href="#pipeline-heading">Pipeline overview</a>
              <a href="#leads-heading" @click.prevent="viewLeads()">Recent leads</a>
              <a href="#leads-heading" @click.prevent="viewLeads(metrics[2])">Appointment requests</a>
            </div>
          </details>
          <details>
            <summary>Performance</summary>
            <div>
              <a href="#channel-heading">Channel performance</a>
              <a href="#source-heading">Performance by source</a>
            </div>
          </details>
        </div>
      </details>
      <a href="#leads-heading" @click.prevent="viewLeads()">Leads</a>
      <a href="#leads-heading" @click.prevent="viewLeads(metrics[3])">Callbacks</a>
      <a
        v-for="item in unavailableSections"
        :key="item"
        href="#valpal-dashboard"
        @click.prevent="openDialog(item, 'This section is outside the ValPal dashboard prototype.')"
        >{{ item }}</a
      >
      <a href="#source-heading">Analytics</a>
      <div class="nav-actions" slot="actions">
        <button
          type="button"
          class="btn btn-action icon-button"
          aria-label="Calendar"
          @click="openDialog('Calendar', 'No appointments are scheduled in this prototype.')"
        >
          <i class="fa-solid fa-calendar" aria-hidden="true"></i>
        </button>
        <button
          type="button"
          class="btn btn-action icon-button"
          aria-label="Notifications"
          @click="openDialog('Notifications', 'You have no new notifications.')"
        >
          <i class="fa-solid fa-bell" aria-hidden="true"></i>
        </button>
      </div>
      <div class="nav-account" slot="account">
        <strong>Tom</strong>
        <p>Gosforth Agent &amp; Co</p>
      </div>
    </Nav>
  </nav>

  <main class="valpal-main" aria-label="ValPal dashboard">

    <p class="eyebrow">Lead management</p>
    <div class="dashboard-heading">
      <h1>Welcome, Tom</h1>
      <button type="button" class="btn btn-primary" @click="openDialog('Add lead', '', true)">
        <i class="fa-solid fa-plus" aria-hidden="true"></i> Add lead
      </button>
    </div>

    <form class="lead-search" role="search" @submit.prevent="recentHeading?.focus()">
      <label class="visually-hidden" for="valpal-search">Search leads</label>
      <i class="fa-regular fa-magnifying-glass" aria-hidden="true"></i>
      <input
        id="valpal-search"
        v-model="search"
        type="search"
        placeholder="Search lead name, email, phone, postcode..."
        @input="leadFilter = null"
      />
    </form>

    <section aria-labelledby="valpal-metrics">
      <h2 id="valpal-metrics" class="summary-label">Here's your rolling 7-day view</h2>
      <div class="metrics">
        <Card v-for="metric in metrics" :key="metric.label" class="metric-card">
          <button class="metric-button" type="button" @click="viewLeads(metric)">
            <strong class="metric-value">{{ metric.value + (metric.label === 'Leads in' ? addedLeads : 0) }}</strong>
            <span>
              {{ metric.label }}
              <small class="metric-trend">
                <i
                  class="fa-solid"
                  :class="metric.change > 0 ? 'fa-circle-arrow-up trend-up' : 'fa-circle-arrow-down trend-down'"
                  :aria-label="metric.change > 0 ? 'Up' : 'Down'"
                  role="img"
                ></i>
                {{ Math.abs(metric.change) }}% vs last 7 days
              </small>
            </span>
            <i class="fa-regular fa-chevron-right" aria-hidden="true"></i>
          </button>
        </Card>
      </div>
    </section>

    <div class="overview-panels">
      <section class="admin-panel" aria-labelledby="pipeline-heading">
        <div class="admin-panel__heading">
          <h2 id="pipeline-heading"><i class="fa-light fa-filter-list" aria-hidden="true"></i> Pipeline overview</h2>
        </div>
        <ul class="dashboard-list pipeline-list">
          <li v-for="stage in stages" :key="stage.status">
            <label :for="'pipeline-' + stage.status.replaceAll(' ', '-')">{{ stage.label }}</label>
            <div class="pipeline-value">
              <progress
                :id="'pipeline-' + stage.status.replaceAll(' ', '-')"
                :value="70 + (stage.status === 'New' ? addedLeads : 0)"
                :max="Math.max(100, 70 + addedLeads)"
                :style="{ '--stage-colour': stage.colour }"
              ></progress>
              <span>{{ 70 + (stage.status === 'New' ? addedLeads : 0) }}</span>
              <button
                type="button"
                class="icon-button"
                :aria-label="'About ' + stage.label"
                @click="openDialog(stage.label, 'Leads currently at this stage of the pipeline.')"
              >
                <i class="fa-solid fa-circle-question" aria-hidden="true"></i>
              </button>
            </div>
          </li>
        </ul>
      </section>

      <section class="admin-panel" aria-labelledby="channel-heading">
        <div class="admin-panel__heading">
          <h2 id="channel-heading">
            <i class="fa-light fa-circle-check" aria-hidden="true"></i> Channel performance
          </h2>
        </div>
        <ul class="dashboard-list channel-list">
          <li v-for="channel in channels" :key="channel.label">
            <span class="channel-icon" aria-hidden="true"
              ><i :class="[channel.icon === 'whatsapp' ? 'fa-brands' : 'fa-regular', 'fa-' + channel.icon]"></i
            ></span>
            <span>
              {{ channel.label }}
              <small class="channel-stats"
                ><span v-for="stat in channel.stats" :key="stat">{{ stat }}</span></small
              >
            </span>
            <span class="channel-rate">{{ channel.rate }}</span>
          </li>
        </ul>
      </section>
    </div>

    <section class="admin-panel" aria-labelledby="source-heading">
      <div class="admin-panel__heading">
        <h2 id="source-heading"><i class="fa-light fa-circle-check" aria-hidden="true"></i> Performance by source</h2>
      </div>
      <div class="source-toolbar">
        <p>Sales vs Lettings breakdown across lead sources</p>
        <div class="source-controls" role="group" aria-label="Performance view">
          <button
            class="btn btn-secondary btn-sm"
            type="button"
            :aria-pressed="chartView === 'chart'"
            @click="chartView = 'chart'"
          >
            <i class="fa-solid fa-chart-simple" aria-hidden="true"></i> Bar chart
          </button>
          <button
            class="btn btn-secondary btn-sm"
            type="button"
            :aria-pressed="chartView === 'list'"
            @click="chartView = 'list'"
          >
            <i class="fa-solid fa-list" aria-hidden="true"></i> List
          </button>
        </div>
      </div>
      <div v-show="chartView === 'chart'" ref="sourceChart" class="source-chart">
        <BarChart
          v-for="layout in ['wide-chart', 'compact-chart']"
          :key="layout"
          :class="[layout, { 'chart--horizontal': layout === 'compact-chart' }]"
          data-max="120"
          data-yaxis="0,20,40,60,80,100,120"
        >
          <table aria-label="Sales and lettings leads by source">
            <thead>
              <tr>
                <th scope="col">Source</th>
                <th scope="col">Sales</th>
                <th scope="col">Lettings</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="source in sources" :key="source.name">
                <td>{{ source.name }}</td>
                <td>{{ source.sales }}</td>
                <td>{{ source.lettings }}</td>
              </tr>
            </tbody>
          </table>
        </BarChart>
      </div>
      <table v-if="chartView === 'list'" class="source-table" aria-label="Sales and lettings leads by source">
        <thead>
          <tr>
            <th scope="col">Source</th>
            <th scope="col">Sales</th>
            <th scope="col">Lettings</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="source in sources" :key="source.name">
            <th scope="row">{{ source.name }}</th>
            <td>{{ source.sales }}</td>
            <td>{{ source.lettings }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section class="admin-panel" aria-labelledby="leads-heading">
      <div class="admin-panel__heading">
        <h2 id="leads-heading" ref="recentHeading" tabindex="-1">
          <i class="fa-light fa-circle-check" aria-hidden="true"></i> Recent leads
        </h2>
        <button
          class="btn btn-action"
          type="button"
          :aria-expanded="showAll"
          aria-controls="valpal-leads"
          @click="toggleLeadList"
        >
          {{ showAll ? 'Show recent' : 'View all' }}
        </button>
      </div>
      <div v-if="leadFilter" class="lead-filter">
        <span>{{ leadFilter.label }}</span>
        <button class="btn btn-action" type="button" @click="leadFilter = null">Clear filter</button>
      </div>
      <p class="visually-hidden" role="status">{{ statusMessage }}</p>
      <ul v-if="visibleLeads.length" id="valpal-leads" class="dashboard-list recent-leads">
        <li v-for="lead in visibleLeads" :key="lead.id">
          <div>
            <div class="lead-labels">
              <span>{{ lead.name }}</span>
              <span class="badge lead-badge" :class="'status-' + lead.status.toLowerCase().replaceAll(' ', '-')">{{
                lead.status
              }}</span>
              <span class="badge lead-badge" :class="lead.type.toLowerCase()">{{ lead.type }}</span>
            </div>
            <small class="lead-address">{{ lead.address }}</small>
          </div>
          <div class="lead-meta">
            <small>{{ lead.age }}</small>
            <div class="lead-actions">
              <button
                v-for="action in lead.actions"
                :key="action"
                class="icon-button"
                type="button"
                :aria-label="action + ' ' + lead.name"
                @click="showContact(lead, action)"
              >
                <i class="fa-regular" :class="'fa-' + contactIcons[action]" aria-hidden="true"></i>
              </button>
            </div>
          </div>
        </li>
      </ul>
      <p v-else id="valpal-leads">No leads match your search.</p>
    </section>

  </main>

  <dialog ref="dialog" class="valpal-dialog" aria-labelledby="valpal-dialog-title">
    <h2 id="valpal-dialog-title">{{ dialogTitle }}</h2>
    <form v-if="addingLead" class="lead-form" @submit.prevent="saveLead">
      <label>Name <input v-model="draft.name" required autofocus /></label>
      <label>Property address or postcode <input v-model="draft.address" required /></label>
      <label>Email <input v-model="draft.email" type="email" /></label>
      <label>Phone <input v-model="draft.phone" type="tel" /></label>
      <label
        >Lead type
        <select v-model="draft.type">
          <option>Sales</option>
          <option>Lettings</option>
        </select></label
      >
      <div class="dialog-actions">
        <button class="btn btn-secondary" type="button" @click="dialog?.close()">Cancel</button>
        <button class="btn btn-primary" type="submit">Add lead</button>
      </div>
    </form>
    <form v-else method="dialog">
      <p>{{ dialogText }}</p>
      <button class="btn btn-secondary">Close</button>
    </form>
  </dialog>
</template>

