<!-- views/DirectiveIf -->
<script setup>
import { ref } from "vue";
const score = ref(80);
const getRandomValue = () => {
  score.value = Math.floor(Math.random() * 60) + 40;
};
const point = ref(100);
const checked = ref(false);
</script>
<template>
  <button v-on:click="getRandomValue()">Random</button>
  <p>{{ score }}</p>
  <p v-if="score >= 90">A학점</p>
  <p v-else-if="score >= 80">B학점</p>
  <p v-else-if="score >= 70">C학점</p>
  <p v-else-if="score >= 60">D학점</p>
  <p v-else>F학점</p>

  <hr />

  <input type="text" v-model="point" />
  <p name="VVIP" v-if="point >= 300">점수 {{ point }} 는 우수고객입니다</p>
  <p name="SVIP" v-else-if="point >= 200">점수 {{ point }} 는 일반고객입니다</p>
  <p name="VIP" v-else>점수 {{ point }} 는 신규고객입니다</p>

  <hr />
  <label> <input type="checkbox" v-model="checked" />동의합니다 </label>
  <p v-if="checked">동의했습니다. 다음단계로</p>
  <p v-show="checked">다음단계로 진행하시면됩니다</p>
</template>
