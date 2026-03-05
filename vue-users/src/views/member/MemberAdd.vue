<script setup>
import { RouterLink, useRouter } from "vue-router";
const router = useRouter();

import { reactive } from "vue";
const member = reactive({
  id: "",
  name: "",
  email: "",
  phone: "",
});

import { useMemberStore } from "@/stores/member";
const memberStore = useMemberStore();

// const server = "https://jsonplaceholder.typicode.com";
const addMember = async () => {
  let newId = await memberStore.createMember(member);
  // router.go(-1);
  router.push({ name: "memberDetail", params: { id: newId } });
};
</script>
<template>
  <h1>회원관리</h1>
  <p>
    <RouterLink :to="{ name: 'main' }">Top</RouterLink>
    > <RouterLink :to="{ path: '/member/list' }">회원리스트</RouterLink>
    > 회원 정보 추가
  </p>
  <h3>회원 정보 추가</h3>
  <div>
    <div><span>ID</span><input type="text" v-model="member.id" /></div>
    <div><span>이름</span><input type="text" v-model="member.name" /></div>
    <div><span>이메일</span><input type="email" v-model="member.email" /></div>
    <div><span>연락처</span><input type="text" v-model="member.phone" /></div>
    <button type="button" @click="addMember()">등록</button>
  </div>
</template>
<style>
span {
  font-weight: bold;
}
</style>
