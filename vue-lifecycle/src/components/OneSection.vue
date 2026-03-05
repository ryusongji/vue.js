<!-- components/OnceSection.vue -->
<script setup>
import { defineProps, onBeforeMount } from "vue";

const props = defineProps({
  title: {
    type: String,
    require: true,
    validater: (val) => {
      return val != "";
    },
  },
  content: {
    type: [Object, String],
    default: "No Content",
  },
});
const emit = defineEmits(["sendMessage", "callStarPoint"]);

const createRandom = () => {
  let num = Math.floor(Math.random() * 5);
  emit("callStarPoint", props.title, num);
};

onBeforeMount(() => {
  console.log(props.title);
  emit("sendMessage");
});
</script>

<template>
  <section class="box">
    <h3>{{ title }}</h3>
    <p>{{ content }}</p>
    <p>
      <button type="button" v-on:click="createRandom()">임의값 생성</button>
    </p>
  </section>
</template>
<style scoped>
section {
  border: 3px solid green;
  margin: 18px;
}
</style>
