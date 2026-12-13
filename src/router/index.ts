import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/home/index.vue';
import { navSections } from '../data/skills';

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (navSections.some(({ id }) => to.hash === '#' + id)) {
      const el = document.getElementById(to.hash.slice(1));
      if (el) return { el, top: document.querySelector('header')?.offsetHeight ?? 0 };
    }
    return { top: 0 };
  },
});
