<!-- views/WatchTest.vue -->

<script setup>
import { ref, computed, watch } from "vue";

const forviddenInput = ref("바보,멍청이");
const memoContent = ref("");
// 알림메세지
const message = ref("");
// 비활성화제어
const isBlocked = ref(false);
// 목표 : 본문 내용에 금지어를 사용했는지 확인 후 경고 메세지 출력

// 문자열로 입력된 금지어를 구분 => 배열로 변환 : computed 사용
const forviddenWords = computed(() => {
  return forviddenInput.value.split(",");
});

// 본문 내용 감시 => watch 사용
watch(memoContent, (newValue, oldValue) => {
  for (let i = 0; i < forviddenWords.value.length; i++) {
    let word = forviddenWords.value[i];
    if (newValue.includes(word)) {
      message.value = `경고 :${word}는 금지어입니다. 입력이 차단됩니다.`;
      isBlocked.value = true;
    }
  }
});

const resetAll = () => {
  memoContent.value = "";
  message.value = "";
  isBlocked.value = false;
};
</script>
<template>
  <h3>콘텐츠 보안 적용</h3>
  <div>
    <input
      type="text"
      placeholder="금지어 쉼표로 구분"
      v-model="forviddenInput"
    />
    <div>
      <textarea
        placeholder="내용을 입력하세요"
        cols="50"
        rows="10"
        v-model="memoContent"
        v-bind:disabled="isBlocked"
      ></textarea>
    </div>
    <p style="color: red; font-weight: bold" v-if="message != ''">
      {{ message }}
    </p>
    <button type="button" v-show="isBlocked" v-on:click="resetAll()">
      시스템 초기화
    </button>
  </div>
</template>
