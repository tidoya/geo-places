import { createRouter, createWebHistory } from 'vue-router';

export const routes = [
  {
    path: '/',
    component: () => import('../layouts/DefaultLayout.vue'),
    children: [
      {
        path: '',
        redirect: '/about',
      },
      {
        path: 'about',
        name: 'about',
        component: () => import('../pages/AboutView.vue'),
      },
      {
        path: 'map',
        name: 'map',
        component: () => import('../pages/HomeView.vue'),
      },
      {
        path: 'customer',
        name: 'customer',
        component: () => import('../pages/customer/CustomerView.vue'),
      },
      {
        path: 'courier',
        name: 'courier',
        component: () => import('../pages/courier/CourierView.vue'),
      },
      {
        path: 'dispatcher',
        name: 'dispatcher',
        component: () => import('../pages/dispatcher/DispatcherView.vue'),
      },
    ],
  },
];

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
