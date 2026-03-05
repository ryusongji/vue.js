<script setup>
import { RouterLink, useRouter } from "vue-router";
import { onBeforeMount } from "vue";
const router = useRouter();
const goToDetail = (memberId) => {
  router.push({ name: "memberDetail", params: { id: memberId } });
  // router.push({
  //   name: "memberDetail",
  //   params: { id: memberId },
  //   query: { keyword: "hello" },
  // });
};
import { useCounterStore } from "@/stores/counter";
const counterStore = useCounterStore();

import { useMemberStore } from "@/stores/member";
import { storeToRefs } from "pinia";
const memberStore = useMemberStore();
const { members } = storeToRefs(memberStore);
const { fineMemberList } = memberStore;
// 전체 회원들

// const server = "https://jsonplaceholder.typicode.com";

//Lifecycle Hook중에서 가장 먼저 실행
onBeforeMount(() => {
  fineMemberList();
});
</script>
<template>
  <h1>회원관리</h1>
  <p><RouterLink v-bind:to="{ name: 'main' }">Top</RouterLink> > 회원리스트</p>
  <h3>회원 리스트</h3>
  <p>
    신규등록은 <RouterLink :to="{ path: '/member/add' }">여기</RouterLink>를
    클릭
  </p>
  <ul>
    <li v-for="info in members" v-on:click="goToDetail(info.id)">
      ID가 {{ info.id }}인 {{ info.name }}님
    </li>
  </ul>
</template>
