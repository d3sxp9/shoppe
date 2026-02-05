import { ref, computed, onMounted, onUnmounted } from 'vue';

export function useWindowSize() {
  const windowWidth = ref(window.innerWidth);

  onMounted(() => {
    const handleResize = () => {
      windowWidth.value = window.innerWidth;
    };

    window.addEventListener('resize', handleResize);

    onUnmounted(() => {
      window.removeEventListener('resize', handleResize);
    });
  });

  const isMobileDevice = computed(() => windowWidth.value <= 576);

  return { windowWidth, isMobileDevice };
}
