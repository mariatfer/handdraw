<script setup lang="ts"></script>
<template>
  <div class="layout">
    <header class="layout__header">
      <h1 class="layout__title">HandDraw</h1>
    </header>

    <main class="layout__main">
      <slot />
    </main>
  </div>
</template>

<style lang="scss" scoped>
.layout {
  @include flex(column, flex-start, $gap: 2rem);
  min-height: 100dvh;
  padding: 0 var(--s-padding);

  @include responsive() {
    padding: 0 var(--s-padding-mobile);
  }
  &__header {
    @include flex();
    width: 100%;
    padding: 3rem 0 0 0;
  }

  &__title {
    letter-spacing: 0.125rem;
    will-change: text-shadow;
    animation: glitch 8s infinite;
  }

  &__main {
    width: 100%;
    flex: 1;
    position: relative;
    margin: 0 0 4rem 0;
  }
}

@keyframes glitch {
  0% {
    text-shadow: none;
  }
  2% {
    text-shadow: 0.0625rem 0 var(--c-red), -0.0625rem 0 var(--c-primary);
  }
  4% {
    text-shadow: -0.0625rem 0 var(--c-red), 0.0625rem 0 var(--c-primary);
  }
  6% {
    text-shadow: 0.0625rem 0 var(--c-red), -0.0625rem 0 var(--c-primary);
  }
  8% {
    text-shadow: -0.0625rem 0 var(--c-red), 0.0625rem 0 var(--c-primary);
  }
  100% {
    text-shadow: none;
  }
}
</style>
