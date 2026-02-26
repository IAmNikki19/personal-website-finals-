import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/homeView.vue';
import SkillsView from '../views/skillsView.vue';

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/skills', name: 'skills', component: SkillsView }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;