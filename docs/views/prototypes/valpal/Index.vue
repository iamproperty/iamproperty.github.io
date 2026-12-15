<script setup lang="ts">
import { ref, onMounted } from 'vue'

import Dashboard from '@/components/Dashboard/Dashboard.vue'
import Card from '@/components/Card/Card.vue'
import Search from '@/components/Search/Search.vue'

const dashboardElement = ref<HTMLElement | null>(null);
const layout = ref('layout1');

</script>
<template>


  <select v-model="layout" class="mt-2 d-none">
    <option value="layout1">Layout 1</option>
    <option value="layout2">Layout 2</option>
  </select>


  <Dashboard
  id="dashboard"
  class="enable-lg-breakpoint"
  role="main"
  :data-layout="layout"
  >
    <ul class="breadcrumb" slot="title">
      <li><a href="/prototypes/valpal">Lead management</a></li>
    </ul>
    <h1 slot="title">Welcome, James</h1>

    <button slot="button" class="btn btn-primary fa-plus">Add lead</button>
    <Search>
      <label>
        Search
        <input id="search-input" type="text" placeholder="Search..." />
      </label>
    </Search>

    <p slot="title">Here's your rolling 7-day view</p>

    <Card slot="insight">
      Leads in
      <small><i class="fa fa-arrow-up"></i> 14% vs last 7 days</small>
    </Card>
    <Card slot="insight">
      Positive outcomes
      <small><i class="fa fa-arrow-up"></i> 14% vs last 7 days</small>
    </Card>
    <Card slot="insight">
      Appt requested
      <small><i class="fa fa-arrow-down"></i> 4% vs last 7 days</small>
    </Card>
    <Card slot="insight">
      Call requested
      <small><i class="fa fa-arrow-down"></i> 4% vs last 7 days</small>
    </Card>

    <div id="widget1" class="admin-panel col-start-auto col-span-6" slot="widget">
      <h2>Pipeline overview</h2>
      <table>
        <thead>
          <tr>
            <th>Header 1</th>
            <th>Header 2</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
        </tbody>
      </table>

    </div>
    <div id="widget2" class="admin-panel col-start-auto col-span-6" slot="widget">
      <h2>Channel performance</h2>
      <table>
        <thead>
          <tr>
            <th>Header 1</th>
            <th>Header 2</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
        </tbody>
      </table>

    </div>
    <div id="widget3" class="admin-panel col-start-auto col-span-6" slot="widget">
      <h2>Performance by source</h2>
      <table>
        <thead>
          <tr>
            <th>Header 1</th>
            <th>Header 2</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
        </tbody>
      </table>

    </div>
    <div id="widget4" class="admin-panel col-start-auto col-span-6" slot="widget">
      <h2>Recent leads</h2>
      <table>
        <thead>
          <tr>
            <th>Header 1</th>
            <th>Header 2</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Data 1</td>
            <td>Data 2</td>
          </tr>
        </tbody>
      </table>

    </div>


    <h2>Smart leads</h2>
    <table>
      <thead>
        <tr>
          <th>Header 1</th>
          <th>Header 2</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Data 1</td>
          <td>Data 2</td>
        </tr>
      </tbody>
    </table>
  </Dashboard>
</template>
