<script setup lang="ts">
type EditableTeam = {
  id: number;
  name: string;
  power: number;
};

defineProps<{
  teams: EditableTeam[];
}>();

const emit = defineEmits<{
  (event: "remove", id: number): void;
}>();
</script>

<template>
  <table class="data-table editable-table">
    <thead>
      <tr>
        <th>Team Name</th>
        <th>Power</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="team in teams" :key="team.id">
        <td>
          <input v-model="team.name" class="table-input" type="text" placeholder="Team name" />
        </td>
        <td>
          <input
            v-model.number="team.power"
            class="table-input table-input--number"
            type="number"
            min="0"
            max="100"
          />
        </td>
        <td class="action-cell">
          <button class="action-button danger-button" @click="emit('remove', team.id)">
            Remove
          </button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<style scoped>
.editable-table th:last-child,
.editable-table td:last-child {
  text-align: right;
  width: 140px;
}

.table-input {
  width: 100%;
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid var(--background-alt);
  font-family: inherit;
  font-size: 0.95rem;
}

.table-input--number {
  max-width: 120px;
}

.action-cell {
  text-align: right;
}
</style>
