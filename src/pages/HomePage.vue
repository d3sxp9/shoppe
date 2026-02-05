<template>
  <AppSlider 
    :slides-data="slidesData"
    :is-slides-loading="isSlidesLoading"
  />
  <AppLatest 
    :catalog-data="catalogData?.slice(0, 6)"
    :is-catalog-loading="isCatalogLoading"
  />
</template>

<script setup>
import AppSlider from '../components/AppSlider.vue';
import AppLatest from '../components/AppLatest.vue';
import { useSlidesData } from '../composables/useSlidesData';
import { useCatalogData } from '../composables/useCatalogData';

const { slidesData, isSlidesLoading } = useSlidesData();
const { catalogData, isCatalogLoading } = useCatalogData();
</script>

<style lang="scss">

</style>
