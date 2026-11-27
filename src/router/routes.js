const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('../pages/LoginPage.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', redirect: { name: 'dashboard' } },
      { path: 'dashboard', name: 'dashboard', component: () => import('../pages/DashboardPage.vue') },
      { path: 'tasks', name: 'tasks', component: () => import('../pages/TaskListPage.vue') },
      {
        path: 'tasks/new',
        name: 'task-new',
        component: () => import('../pages/TaskFormPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'tasks/:id/edit',
        name: 'task-edit',
        component: () => import('../pages/TaskFormPage.vue'),
        meta: { requiresAuth: true },
      },
      {
        path: 'profile',
        name: 'profile',
        component: () => import('../pages/ProfilePage.vue'),
        meta: { requiresAuth: true },
      },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('../pages/ErrorNotFound.vue'),
  },
]

export default routes