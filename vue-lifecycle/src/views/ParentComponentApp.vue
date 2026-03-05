<script setup>
import OneSection from "@/components/OneSection.vue";
import { ref, reactive } from "vue";
const postList = reactive([
  { name: "김민교", massage: "hello" },
  { name: "김이교", massage: "hello1" },
  { name: "김삼교", massage: "hello2" },
  { name: "김사교", massage: "hello3" },
]);

const startName = ref("");
const starPoint = ref(0);
const printInfo = (name, point) => {
  startName.value = name;
  starPoint.value = point;
};
</script>
<template>
  <h1>멀티컴포넌트</h1>
  <section>
    <h2>컴포넌트 1</h2>
    <!-- <OneSection title="홍길동" content="반갑습니다" /> -->
    <OneSection v-on:sendMessage="console.log('자식이벤트처리')" />
  </section>
  <section>
    <h2>별점</h2>
    <p>{{ startName }}/ {{ starPoint }}</p>
  </section>
  <section>
    <h2>컴포넌트여러개</h2>
    <OneSection
      v-for="post in postList"
      v-bind:title="post.name"
      v-bind:content="post.massage"
      v-on:callStarPoint="printInfo"
    />
  </section>
</template>

<style>
section {
  border: 3px dotted brown;
  margin: 10px;
}
</style>
