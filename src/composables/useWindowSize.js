import { ref, onMounted, onUnmounted } from 'vue';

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

  return { windowWidth };
}
