<template>
  <div class="container">
    <header>
      <slot name="header">
        <!-- 폴백 콘텐츠 : 기본값 -->
        <span style="float: right">X</span>
      </slot>
    </header>
    <main>
      <slot></slot>
    </main>
    <footer>
      <slot name="footer"></slot>
    </footer>
  </div>
</template>
