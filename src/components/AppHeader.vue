<template>
  <header class="header">
    <div class="header__container container">
      <RouterLink to="/" class="header__logo">
        <img src="@/assets/images/header-logo.webp" alt="logotype" />
      </RouterLink>
      <nav class="header__menu">
        <ul class="header__menu-list">
          <li class="header__menu-item">
            <RouterLink class="header__menu-link" to="/products"
              >Shop</RouterLink
            >
          </li>
        </ul>
      </nav>
      <div class="header__divider"></div>
      <ul class="header__actions-list">
        <li class="header__actions-item">
          <button class="header__actions-link">
            <svg width="21" height="21">
              <use xlink:href="@/assets/icons/primary-icons.svg#cart" />
            </svg>
            <span class="header__actions-counter"></span>
          </button>
        </li>
        <li class="header__actions-item">
          <button class="header__actions-link">
            <svg width="22" height="22">
              <use xlink:href="@/assets/icons/primary-icons.svg#user" />
            </svg>
          </button>
        </li>
        <li class="header__actions-item">
          <button class="header__actions-link">
            <svg width="22" height="17">
              <use xlink:href="@/assets/icons/primary-icons.svg#burger" />
            </svg>
          </button>
        </li>
      </ul>
    </div>
  </header>
</template>

<script setup></script>

<style lang="scss">
.header {
  &__container {
    padding-top: 64px;
    padding-bottom: 16px;
    display: flex;
    align-items: center;
    border-bottom: 1px solid $clr-gray;
  }

  &__logo {
    margin-right: auto;
    margin-top: 8px;
    margin-bottom: 5px;
  }

  &__menu {
    &-list {
      display: flex;
      align-items: center;
    }

    &-item {
      &:not(:last-child) {
        margin-right: 64px;
      }
    }

    &-link {
      @include primary-link;
      position: relative;

      &.router-link-active::after {
        content: '';
        position: absolute;
        width: 100%;
        height: 2px;
        background-color: $clr-black;
        left: 0;
        bottom: -28px;
      }
    }
  }

  &__divider {
    height: 17px;
    width: 1px;
    margin-right: 48px;
    margin-left: 48px;
    background-color: $clr-dark-gray;
  }

  &__actions {
    &-link {
      position: relative;
    }

    &-counter {
      position: absolute;
      top: -3px;
      right: -3px;
      border: 1px solid black;
      height: 11px;
      width: 11px;
      align-items: center;
      justify-content: center;
      border-radius: 50%;
      font-size: 7px;
      color: black;
      font-weight: $fw-bold;
      background-color: white;
    }

    &-list {
      display: flex;
      align-items: center;
    }

    &-item {
      &:first-child {
        margin-right: 39px;
      }

      &:last-child {
        display: none;
      }
    }
  }
}

@media (max-width: $bp-mobile) {
  .header {
    &__container {
      border-bottom: none;
      padding-top: 15px;
    }

    &__menu {
      display: none;
    }

    &__divider {
      display: none;
    }

    &__actions {
      &-item {
        &:first-child {
          margin-right: 16px;
        }

        &:nth-child(2) {
          display: none;
        }

        &:last-child {
          display: block;
        }
      }
    }
  }
}
</style>
