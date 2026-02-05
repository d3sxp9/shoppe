import { ref } from 'vue';
import { defineStore } from 'pinia';

export const useNotificationStore = defineStore('notification', () => {
  const notification = ref(null);

  let timeout = null;

  const STATUSES = {
    SUCCESS: 'success',
    WARNING: 'warning',
    ERROR: 'error',
  };

  function _addNotification({ text, status }) {
    notification.value = { text, status };

    if (timeout) clearTimeout(timeout);

    timeout = setTimeout(() => {
      _clearNotification();
      timeout = null;
    }, 5000);
  }

  function _clearNotification() {
    notification.value = null;
  }

  const notify = {
    success(text) {
      _addNotification({ text, status: STATUSES.SUCCESS });
    },
  };

  return { notification, notify, STATUSES };
});
