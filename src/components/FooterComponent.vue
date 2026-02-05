<template>
  <footer class="footer">
    <div class="footer__container container">
      <span class="footer__copyright">
        &copy; 2021 Shelly
      </span>
      <ul class="footer__social">
        <li class="footer__social-item">
          <a class="footer__social-link" href="#">
            <svg class="footer__social-icon" width="19" height="18">
              <use xlink:href="@/assets/icons/social-icons.svg#linkedin" />
            </svg>
          </a>
        </li>
        <li class="footer__social-item">
          <a class="footer__social-link" href="#">
            <svg class="footer__social-icon" width="10" height="18">
              <use xlink:href="@/assets/icons/social-icons.svg#facebook" />
            </svg>
          </a>
        </li>
        <li class="footer__social-item">
          <a class="footer__social-link" href="#">
            <svg class="footer__social-icon" width="18" height="18">
              <use xlink:href="@/assets/icons/social-icons.svg#instagram" />
            </svg>
          </a>
        </li>
        <li class="footer__social-item">
          <a class="footer__social-link" href="#">
            <svg class="footer__social-icon" width="20" height="17">
              <use xlink:href="@/assets/icons/social-icons.svg#twitter" />
            </svg>
          </a>
        </li>
      </ul>
    </div>
  </footer>
</template>

<script setup></script>

<style lang="scss">
.footer {
  &__container {
    padding-top: 55px;
    padding-bottom: 74px;
    border-top: 1px solid $clr-gray;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__copyright {
    @include heading-5;

    &-link {
      color: $clr-dark-gray;
      transition: color 0.2s ease-in-out;

      &:hover {
        color: $clr-black;
      }
    }
  }

  &__social {
    display: flex;
    align-items: center;
    justify-content: end;

    &-item {
      &:not(:last-child) {
        margin-right: 30px;
      }
    }

    &-link {
      display: flex;
      align-items: center;
      justify-content: center;
    }

    &-icon {
      @include external-icon-link;
    }
  }
}

@media (max-width: $bp-mobile) {
  .footer {
    &__container {
      border-top: none;
      padding-top: 22px;
      padding-bottom: 25px;
    }

    &__copyright {
      order: 2;
      @include body-sm;
      color: $clr-dark-gray;
    }

    &__social {
      order: 1;

      &-item {
        &:not(:last-child) {
          margin-right: 16px;
        }
      }

      &-icon {
        height: 12px;
      }

      &-are-you-kidding-me {
        display: block;
      }
    }
  }
}
</style>
