<script setup lang="ts">
import { computed, ref } from "vue";
import PageHeader from "../components/PageHeader.vue";
import TeamsTable from "../components/TeamsTable.vue";
import { createLeague, DEFAULT_TEAMS } from "../api/leagueApi";
import { router } from "../router.ts";

type EditableTeam = {
  id: number;
  name: string;
  power: number;
};

const teams = ref<EditableTeam[]>(
  DEFAULT_TEAMS.map((team, index) => ({
    id: index + 1,
    name: team.name,
    power: team.power,
  })),
);

const canCreateLeague = computed(
  () =>
    teams.value.length >= 2 &&
    teams.value.every(
      (team) =>
        team.name.trim().length > 0 &&
        Number.isFinite(team.power) &&
        team.power >= 0 &&
        team.power <= 100,
    ),
);

const handleGenerateFixtures = async () => {
  if (!canCreateLeague.value) {
    return;
  }
  const payload = teams.value.map((team) => ({
    name: team.name.trim(),
    power: team.power,
  }));
  const response = await createLeague(payload);
  localStorage.setItem("league_id", response.league_id);
  await router.push("/fixtures");
};

const handleRemoveTeam = (id: number) => {
  teams.value = teams.value.filter((team) => team.id !== id);
};

const handleAddTeam = () => {
  const nextId = teams.value.length
    ? Math.max(...teams.value.map((team) => team.id)) + 1
    : 1;
  teams.value.push({ id: nextId, name: "", power: 50 });
};
</script>

<template>
  <div class="page tournament-teams-page">
    <PageHeader title="Tournament Teams" />
    <TeamsTable :teams="teams" @remove="handleRemoveTeam" />
    <div class="teams-actions">
      <button class="action-button secondary-button" @click="handleAddTeam">
        Add Team
      </button>
      <button class="action-button" :disabled="!canCreateLeague" @click="handleGenerateFixtures">
        Generate Fixtures
      </button>
    </div>
    <p v-if="!canCreateLeague" class="error-text">Add at least 2 teams and ensure every team has a name with power between 0 and 100.</p>
  </div>
</template>

<style scoped>
.tournament-teams-page {
  gap: 24px;
}

.teams-actions {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.error-text {
  margin: 0;
  color: var(--danger);
  font-weight: 500;
}
</style>
