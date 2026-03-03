import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";

const router = createRouter({
  //history 객체와 연동 여부
  history: createWebHistory(import.meta.env.BASE_URL),
  // vue-router 가 사용하는 route (endpoint + service + view or data)정보
  routes: [
    {
      path: "/", // 라우트 경로
      name: "home", // 라우트 이름(선택이지만 권장)
      component: HomeView, // 라우트를 통해서 불러낼 컴포넌트
    },
    {
      path: "/about",
      name: "about",
      // 동적 컴포넌트 호출
      component: () => import("../views/AboutView.vue"),
      // component: () => import("../views/DirectiveBind.vue"),
    },
    {
      path: "/bind",
      name: "directiveBind",
      // 동적 컴포넌트 호출
      component: () => import("../views/DirectiveBind.vue"),
    },
    {
      path: "/model",
      name: "directiveModel",
      // 동적 컴포넌트 호출
      component: () => import("../views/DirectiveModel.vue"),
    },
    {
      path: "/on",
      name: "directiveOn",
      // 동적 컴포넌트 호출
      component: () => import("../views/DirectiveOn.vue"),
    },

    {
      path: "/if",
      name: "directiveIf",
      // 동적 컴포넌트 호출
      component: () => import("../views/DirectiveIf.vue"),
    },

    {
      path: "/for",
      name: "directiveFor",
      // 동적 컴포넌트 호출
      component: () => import("../views/DirectiveFor.vue"),
    },

    {
      path: "/todo",
      name: "toDoDirective",
      // 동적 컴포넌트 호출
      component: () => import("../views/ToDoDirective.vue"),
    },
  ],
});

export default router;
