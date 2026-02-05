<template>
  <SliderComponent 
    :slides-data="slidesData"
    :is-slides-loading="isSlidesLoading"
  />
</template>

<script setup>
import SliderComponent from '../components/SliderComponent.vue';
import { useSlidesData } from '../composables/useSlidesData';

const { slidesData, isSlidesLoading } = useSlidesData();

</script>

<style lang="scss">

</style>
