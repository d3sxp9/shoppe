<template>
  <aside :class="className" class="filters">
    <form class="filters__form">
      <label class="filters__search">
        <input type="text" placeholder="Search..." />
        <button type="submit">
          <svg width="19" height="19">
            <use xlink:href="@/assets/icons/primary-icons.svg#search" />
          </svg>
        </button>
      </label>
      <select class="filters__sort">
        <option value="" disabled selected style="display: none">
          Sort By
        </option>
        <option value="newest">Newest</option>
        <option value="rating">Rating</option>
        <option value="price">Price</option>
      </select>
      <div class="filters__params">
        <div class="filters__param">
          <label for="on-sale-chkbx">On sale</label>
          <input type="checkbox" id="on-sale-chkbx" />
        </div>
        <div class="filters__param">
          <label for="in-stock-chkbx">In stock</label>
          <input type="checkbox" id="in-stock-chkbx" />
        </div>
      </div>
      <div class="filters__actions">
        <ButtonUi
          class-name="filters__action"
          size="md"
          full-width
          @click="$emit('close-filters')"
        >
          Apply filters
        </ButtonUi>
        <ButtonUi class-name="filters__action" size="md" full-width>
          Reset filters
        </ButtonUi>
      </div>
    </form>
  </aside>
</template>

<script setup>
import ButtonUi from '@/ui/ButtonUi.vue';

defineProps({ className: String });
defineEmits(['close-filters']);
</script>

<style lang="scss">
.filters {
  &__form {
    width: 261px;
    display: flex;
    flex-direction: column;
  }

  &__search {
    padding-bottom: 11px;
    border-bottom: 1px solid $clr-gray;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;

    input {
      flex: 1 1 auto;
    }

    button {
      flex: 0 0 auto;
    }
  }

  &__sort {
    padding: 15px 12px 16px;
    border: 1px solid $clr-gray;
    border-radius: 4px;
    background-image: url(@/assets/icons/chevron-down.svg);
    background-repeat: no-repeat;
    background-position: right 12px center;
    background-size: 14px;
    margin-bottom: 23px;
  }

  &__param {
    $chkbx-height: 20px;
    $chkbx-width: 34px;
    $chkbx-border-radius: calc($chkbx-height / 2);
    $chkbx-padding: 3px;
    $chkbx-bullet-dia: calc($chkbx-height - $chkbx-padding * 2);
    $chkbx-checked-offset: calc(
      $chkbx-width - $chkbx-padding - $chkbx-bullet-dia
    );

    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-shrink: 0;

    input {
      width: $chkbx-width;
      height: $chkbx-height;
      border-radius: $chkbx-border-radius;
      background-color: $clr-dark-gray;
      position: relative;
      transition: background-color 0.2s ease-in-out;

      &::after {
        content: '';
        position: absolute;
        height: $chkbx-bullet-dia;
        width: $chkbx-bullet-dia;
        border-radius: 50%;
        left: $chkbx-padding;
        top: $chkbx-padding;
        background-color: $clr-white;
        transition: left 0.2s ease-in-out;
      }

      &:checked {
        background-color: $clr-accent;

        &::after {
          left: $chkbx-checked-offset;
        }
      }
    }

    label {
      cursor: pointer;
    }

    &:not(:last-child) {
      margin-bottom: 28px;
    }
  }

  &__actions {
    display: none;
  }
}

@media (max-width: $bp-lg) {
  .filters {
    &__form {
      width: 100%;
      align-items: center;
      flex-direction: row;
    }

    &__search {
      flex-grow: 0.5;
      margin-bottom: 0;
    }

    &__sort {
      min-width: 150px;
      margin-right: auto;
      margin-left: auto;
      margin-bottom: 0;
    }

    &__params {
      display: flex;
      align-items: center;
    }

    &__param {
      min-width: 100px;

      &:not(:last-child) {
        margin-right: 30px;
        margin-bottom: 0;
      }
    }
  }
}

@media (max-width: $bp-tablet) {
  .filters {
    &__params {
      flex-direction: column;
    }

    &__param {
      &:not(:last-child) {
        margin-right: 0;
        margin-bottom: 10px;
      }
    }
  }
}

@media (max-width: $bp-mobile) {
  .filters {
    padding: 0 16px;
    box-sizing: border-box;

    &__form {
      width: 100%;
      flex-direction: column;
    }

    &__search,
    &__sort,
    &__params,
    &__param,
    &__actions {
      width: 100%;
      margin: 0 0 20px;
    }

    &__sort {
      margin: 0 0 20;
      box-sizing: border-box;
    }

    &__params {
      margin-bottom: 30px;
    }

    &__param {
      &:not(:last-child) {
        margin-bottom: 20px;
      }

      &:last-child {
        margin-bottom: 0;
      }
    }

    &__actions {
      display: block;
    }

    &__action {
      &:first-child {
        margin-bottom: 30px;
      }
    }
  }
}
</style>
