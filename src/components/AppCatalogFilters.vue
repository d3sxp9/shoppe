<template>
  <aside class="catalog__filters">
    <form class="catalog__filters-form">
      <label class="catalog__filters-search">
        <input type="text" placeholder="Search..." />
        <button type="submit">
          <svg width="19" height="19">
            <use xlink:href="@/assets/icons/primary-icons.svg#search" />
          </svg>
        </button>
      </label>
      <select class="catalog__filters-sort">
        <option value="" disabled selected style="display: none">
          Sort By
        </option>
        <option value="newest">Newest</option>
        <option value="rating">Rating</option>
        <option value="price">Price</option>
      </select>
      <div class="catalog__filters-param">
        <label for="on-sale-chkbx">On sale</label>
        <input type="checkbox" id="on-sale-chkbx" />
      </div>
      <div class="catalog__filters-param">
        <label for="in-stock-chkbx">In stock</label>
        <input type="checkbox" id="in-stock-chkbx" />
      </div>
    </form>
  </aside>
</template>

<script setup></script>

<style lang="scss">
.catalog {
  &__filters {
    flex: 0 0 auto;
    margin-right: 36px;

    &-form {
      width: 261px;
      display: flex;
      flex-direction: column;
    }

    &-search {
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

    &-sort {
      padding: 15px 12px 16px;
      border: 1px solid $clr-gray;
      border-radius: 4px;
      background-image: url(@/assets/icons/chevron-down.svg);
      background-repeat: no-repeat;
      background-position: right 12px center;
      background-size: 14px;
      margin-bottom: 23px;
    }

    &-param {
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

      &:not(:last-child) {
        margin-bottom: 28px;
      }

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
    }
  }
}
</style>
