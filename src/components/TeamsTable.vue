<script setup lang="ts">
defineProps<{
  teams: Array<{
    id: number;
    name: string;
  }>;
}>();
</script>

<template>
  <table class="table">
    <thead class="table-header">
    <tr>
      <th class="cell">Team Name</th>
    </tr>
    </thead>
    <tbody class="table-body">
    <tr v-for="team in teams" :key="team.id">
      <td class="cell">{{ team.name }}</td>
    </tr>
    </tbody>
  </table>
</template>

<style scoped>
.table {
  width: 100%;
  border-collapse: collapse;
  border: 1px solid #ddd;
}

.table-header {
  background-color: #002d21;
}

.table-body {
  background-color: #032f2e;
}

.table-header .cell {
  border-bottom: 2px solid #ddd;
}

.table-header  .cell , .table-body .cell {
  padding: 12px;
  text-align: left;
  border-bottom: 1px solid #ddd;
}
</style>
