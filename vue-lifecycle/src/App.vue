<script setup></script>

<template>
  <h1>You did it!</h1>
  <p>
    Visit <a href="https://vuejs.org/" target="_blank" rel="noopener">vuejs.org</a> to read the
    documentation
    <p><RouterLink to="/watch">watch</RouterLink></p>
    <p><RouterLink to="/lifecycle">lifecycle</RouterLink></p>
    <p><RouterLink to="/parentcom">parentcom</RouterLink></p>
    <p><RouterLink to="/todoList">todoList</RouterLink></p>
    <p><RouterLink to="/slot">slot</RouterLink></p>
    <RouterView/>
  </p>
</template>

<style scoped></style>
