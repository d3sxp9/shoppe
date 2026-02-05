<script setup>
// const myVar = 'Hello World';
</script>

<template>
  <h1 class="test">Hello World</h1>
</template>

<style lang="scss">
.test {
  @include heading-1;
  & {
    color: $clr-accent;
  }
}
</style>
