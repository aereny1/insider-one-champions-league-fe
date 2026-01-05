import { createWebHistory, createRouter } from 'vue-router'

import TournamentTeamsPage from "./pages/TournamentTeamsPage.vue";
import GeneratedFixturesPage from "./pages/GeneratedFixturesPage.vue";
import SimulationPage from "./pages/SimulationPage.vue";

const routes = [
    { path: '/', component: TournamentTeamsPage },
    { path: '/fixtures', component: GeneratedFixturesPage },
    { path: '/simulation', component: SimulationPage },
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})
