import { createRouter, createWebHistory } from 'vue-router';
import MoviePage from '@/HomePage.vue'; 
import ProfilePage from '@/ProfilePage.vue';
import RecomendedPage from '@/ReccomendedPage.vue';
const routes = [
  {
    path: '/',
    name: 'Profile',
    component: ProfilePage,
  },
  {
    path: '/HomePage',
    name: 'Home',
    component: MoviePage,
  },
  {
    path: '/RecomendedPage',
    name: 'RecomendedPage',
    component: RecomendedPage,
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
