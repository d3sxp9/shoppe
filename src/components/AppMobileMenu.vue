<template>
  <div :class="className" class="mobile-menu">
    <nav class="mobile-menu__links">
      <ul class="mobile-menu__links-list">
        <li class="mobile-menu__links-item" @click="$emit('close-menu')">
          <RouterLink to="/"> Home </RouterLink>
        </li>
        <li class="mobile-menu__links-item" @click="$emit('close-menu')">
          <RouterLink to="/products"> Shop </RouterLink>
        </li>
      </ul>
    </nav>
    <div class="mobile-menu__actions">
      <ul class="mobile-menu__actions-list">
        <li class="mobile-menu__actions-item" @click="$emit('close-menu')">
          <RouterLink to="/">
            <svg width="22" height="22">
              <use xlink:href="@/assets/icons/primary-icons.svg#user" />
            </svg>
            <span> My account </span>
          </RouterLink>
        </li>
        <li class="mobile-menu__actions-item" @click="$emit('close-menu')">
          <button>
            <svg width="20" height="20">
              <use xlink:href="@/assets/icons/primary-icons.svg#logout" />
            </svg>
            <span> Logout </span>
          </button>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue';
import { RouterLink } from 'vue-router';

defineProps({ className: String });
defineEmits(['close-menu']);

onMounted(() => {
  document.body.style.overflow = 'hidden';
});

onUnmounted(() => {
  document.body.style.overflow = 'auto';
});
</script>

<style lang="scss">
.mobile-menu {
  background-color: $clr-white;
  box-sizing: border-box;
  padding: 7px 16px;

  &__links {
    padding-bottom: 40px;
    border-bottom: 1px solid $clr-gray;
    margin-bottom: 24px;
  }

  &__actions,
  &__links {
    &-item {
      @include heading-3;
      & {
        font-size: 20px;
      }
      &:not(:last-child) {
        margin-bottom: 23px;
      }
    }
  }

  &__actions {
    &-item {
      a,
      button {
        display: flex;
        align-items: center;
        justify-content: start;

        svg {
          margin-right: 10px;
        }
      }
    }
  }
}
</style>
