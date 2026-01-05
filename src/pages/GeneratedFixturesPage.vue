<script setup lang="ts">
import { onMounted, ref } from "vue";
import {
  fetchLeague,
  generateFixtures,
  normalizeFixtures,
  startSimulation,
  type WeekFixture,
} from "../api/leagueApi";
import PageHeader from "../components/PageHeader.vue";
import FixtureWeekCard from "../components/FixtureWeekCard.vue";
import { router } from "../router.ts";

const fixtures = ref<WeekFixture[]>([]);
const leagueId = ref<string | null>(null);

const loadFixtures = async () => {
  const storedId = localStorage.getItem("league_id");
  if (!storedId) {
    router.push("/");
    return;
  }
  leagueId.value = storedId;
  const league = await fetchLeague(storedId);
  if (league.status === "setup") {
    await generateFixtures(storedId);
    const refreshed = await fetchLeague(storedId);
    fixtures.value = normalizeFixtures(refreshed.matches);
    return;
  }
  fixtures.value = normalizeFixtures(league.matches);
};

const handleStartSimulation = async () => {
  if (!leagueId.value) {
    return;
  }
  await startSimulation(leagueId.value);
  router.push("/simulation");
};

onMounted(loadFixtures);
</script>

<template>
  <div class="page fixtures-page">
    <PageHeader title="Generated Fixtures" />
    <div class="fixture-grid">
      <FixtureWeekCard
        v-for="week in fixtures"
        :key="week.week"
        :week="week.week"
        :matches="week.matches"
      />
    </div>
    <button class="action-button" @click="handleStartSimulation">Start Simulation</button>
  </div>
</template>

<style scoped>
.fixtures-page {
  gap: 32px;
}

.fixture-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 24px;
}
</style>
