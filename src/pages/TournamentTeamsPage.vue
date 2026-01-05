<script setup lang="ts">
import PageHeader from "../components/PageHeader.vue";
import TeamsTable from "../components/TeamsTable.vue";
import {ref} from "vue";
import {router} from "../router.ts";

const teams = ref([
  {id: 1, name: "Liverpool",},
  {id: 2, name: "Manchester City",},
  {id: 3, name: "Chelsea",},
  {id: 3, name: "Arsenal",},
]);

function handleGenerateFixtures() {
  router.push('/generated-fixtures');
}
</script>

<template>
  <div class="tournament-teams-page">
    <PageHeader title="Tournament Teams"/>
    <TeamsTable :teams="teams"/>
    <button class="action-button" @click="handleGenerateFixtures">Generate Fixtures</button>
  </div>
</template>

<style scoped>
.tournament-teams-page {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  gap: 32px;

  h1 {
    margin-bottom: 0;
  }
}
</style>
