<script setup>
import { defineProps } from "vue";
// props info{id:1, content :, complete}
const props = defineProps(["info"]);

const emit = defineEmits(["infoChecked", "delInfo"]);

const todoComppleted = () => {
  emit("infoChecked", props.info.id);
};

const delTodo = () => {
  emit("delInfo", props.info.id);
};
</script>
<template>
  <li
    v-bind:class="{ checked: info.complete }"
    v-on:click="todoComppleted(info.id)"
  >
    {{ info.content }}
    <span v-on:click.stop="delTodo(info.id)" class="close">X</span>
  </li>
</template>
