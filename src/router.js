import { createRouter, createWebHistory } from 'vue-router';
import MoviePage from '@/HomePage.vue/'; 
import ProfilePage from '@/ProfilePage.vue';
import ReccomendedPage from '@/ReccomendedPage.vue';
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
    path: '/ReccomendedPage',
    name: 'ReccomendedPage',
    component: ReccomendedPage,
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
