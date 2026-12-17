<script setup>
  defineProps({
    events: { type: Array, required: true },
    dataLayer: Boolean,
  });
</script>

<template>
  <table>
    <thead>
      <tr>
        <th scope="col">Event</th>
        <th scope="col">When it fires</th>
        <th scope="col">{{ dataLayer ? 'Data' : 'Details' }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="event in events" :key="event.name">
        <th scope="row">
          <code>{{ event.name }}</code>
        </th>
        <td>{{ event.description || '-' }}</td>
        <td>{{ (dataLayer ? event.trackingDetail : event.detail) || '-' }}</td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
  th[scope='row'] {
    white-space: nowrap;
  }
</style>
