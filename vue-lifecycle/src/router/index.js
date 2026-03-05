import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/watch",
      name: "watchTest",
      component: () => import("../views/WatchTest.vue"),
    },
    {
      path: "/lifecycle",
      name: "lifecycle",
      component: () => import("../views/LifecycleHook.vue"),
    },
    {
      path: "/parentcom",
      name: "parentcom",
      component: () => import("../views/ParentComponentApp.vue"),
    },
    {
      path: "/todoList",
      name: "todoList",
      component: () => import("../views/TodoList.vue"),
    },
    {
      path: "/slot",
      name: "slot",
      component: () => import("../views/CommonSlot.vue"),
    },
  ],
});

export default router;
