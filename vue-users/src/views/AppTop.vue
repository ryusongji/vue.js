<script setup>
import { useCounterStore } from "@/stores/counter";
import { storeToRefs } from "pinia";
import { RouterLink } from "vue-router";

const store = useCounterStore();
store.count;
store.doubleCount;
store.increment();
const { count, doubleCount } = storeToRefs(store);
const { increment } = storeToRefs(store);
</script>
<template>
  <h1>Top</h1>
  <p>Top</p>
  <h3>총 회원수 : {{ count }}</h3>
  <p><RouterLink to="/member/list">회원관리는 여기서</RouterLink></p>
</template>
