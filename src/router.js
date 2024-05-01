import { createRouter, createWebHistory } from 'vue-router';
import MoviePage from '@/HomePage.vue'; 
import ProfilePage from '@/ProfilePage.vue';
import RecommendedPage from '@/RecommendedPage.vue';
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
    path: '/RecommendedPage',
    name: 'RecommendedPage',
    component: RecommendedPage,
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
