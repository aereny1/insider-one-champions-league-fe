import { createWebHistory, createRouter } from 'vue-router'

import TournamentTeams from "./pages/TournamentTeams.vue";
import GeneratedFixtures from "./pages/GeneratedFixtures.vue";
import Simulation from "./pages/Simulation.vue";

const routes = [
    { path: '/', component: TournamentTeams },
    { path: '/fixtures', component: GeneratedFixtures },
    { path: '/simulation', component: Simulation },
]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})
