import { createRouter, createWebHistory } from 'vue-router';
import Home from '../views/home/index.vue';

const router = createRouter({
  history: createWebHistory('/my-portfolio/'),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home
    },
    {
      // 兜底：小游戏页面已下线，旧书签 / 未知路径统一回到首页
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ]
});

export default router;
