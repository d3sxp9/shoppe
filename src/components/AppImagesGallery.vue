<template>
  <div v-if="props.images" :class="props.className" class="image-gallery">
    <div class="image-gallery__thumbnails">
      <img
        class="image-gallery__thumbnail"
        v-for="(url, index) of galleryState.thumbnails"
        :key="url"
        :src="url"
        alt="product picture"
        @click="handleChangeImage(index)"
      />
    </div>
    <img
      class="image-gallery__title-image"
      :src="galleryState.mainImage"
      alt="product picture"
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  className: String,
  images: Object,
});

const galleryState = ref({
  mainImage: null,
  thumbnails: [],
});

watch(() => props.images, (imagesData) => {
  galleryState.value.mainImage = imagesData.primaryImage;
  galleryState.value.thumbnails = imagesData.secondaryImages;
}, { immediate: true });

function handleChangeImage(index) {
  galleryState.value.mainImage = galleryState.value.thumbnails.splice(
    index,
    1,
    galleryState.value.mainImage,
  )[0];
}
</script>

<style lang="scss">
.image-gallery {
  display: flex;

  &__thumbnails {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-right: 39px;
  }

  &__thumbnail {
    width: 120px;
    height: 120px;
    object-fit: cover;
    object-position: center;
    border-radius: 8px;
    cursor: pointer;
  }

  &__title-image {
    width: 540px;
    height: 600px;
    object-fit: cover;
    object-position: center;
    border-radius: 8px;
  }
}

@media (max-width: $bp-xl) {
  .image-gallery {
    flex-direction: column-reverse;

    &__thumbnails {
      flex-direction: row;
      margin-right: 0;
    }

    &__title-image {
      margin-bottom: 21px;
      height: 540px;
      width: 600px;
    }
  }
}

@media (max-width: $bp-lg) {
  .image-gallery {
    flex-direction: row;

    &__thumbnails {
      flex-direction: column;
      margin-right: 39px;
    }

    &__title-image {
      width: 100%;
      margin-bottom: 0;
    }
  }
}

@media (max-width: $bp-tablet) {
  .image-gallery {
    flex-direction: column-reverse;

    &__thumbnails {
      flex-direction: row;
      margin-right: 0;
    }

    &__title-image {
      margin-bottom: 21px;
      height: 540px;
    }
  }
}

@media (max-width: $bp-mobile) {
  .image-gallery {
    display: block;

    &__thumbnails {
      display: none;
    }

    &__title-image {
      margin-bottom: 0;
      height: 374px;
    }
  }
}
</style>
