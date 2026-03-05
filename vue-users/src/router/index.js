import { createRouter, createWebHistory } from "vue-router";
import AppTop from "@/views/AppTop.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "main",
      component: AppTop,
    },
    {
      path: "/member/list",
      name: "memberList",
      component: () => import("../views/member/MemberList.vue"), // 동적호출, 요청을 안하면 안읽음
    },
    // params : 경로에 데이터를 포함해서 전달
    // name : 경로에 데이터를 붙여서 전달(QueryString)
    {
      path: "/member/detail/:id", // params 방식
      name: "memberDetail",
      component: () => import("@/views/member/MemberDetail.vue"), // 동적호출, 요청을 안하면 안읽음
    },
    {
      path: "/member/add",
      name: "memberAdd",
      component: () => import("@/views/member/MemberAdd.vue"), // 동적호출, 요청을 안하면 안읽음
    },
  ],
});

export default router;
