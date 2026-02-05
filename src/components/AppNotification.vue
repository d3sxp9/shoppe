<template>
  <div :class="className" class="notification">
    <svg class="notification__icon" width="20" height="20">
      <use xlink:href="@/assets/icons/primary-icons.svg#notification-success" />
    </svg>
    <span class="notification__text">
      {{ notificationData.text }}
    </span>
    <RouterLink class="notification__link" to="/">
      View cart
    </RouterLink>
  </div>
</template>

<script setup>
import { RouterLink } from 'vue-router';

const { notificationData, className } = defineProps({
  notificationData: Object,
  className: String,
});
</script>

<style lang="scss">
.notification {
  background-color: $clr-light-gray;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: start;
  box-sizing: border-box;
  padding: 24px 24px 24px 39px;
  border-top: 2px solid $clr-success;

  &__icon {
    margin-right: 16px;
  }

  &__text {
    @include heading-5;
  }

  &__link {
    @include body-lg;
    & {
      color: $clr-accent;
      margin-left: auto;
      text-transform: uppercase;
    }
  }
}
</style>
