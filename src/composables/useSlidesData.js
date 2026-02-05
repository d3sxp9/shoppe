import { ref, onMounted } from "vue";
import { getSlides } from "../services/api";

export function useSlidesData() {
  const slidesData = ref(null);
  const isSlidesLoading = ref(false);

  onMounted(async () => {
    isSlidesLoading.value = true;

    try {
      const res = await getSlides();
      slidesData.value = res.data;
    } catch (error) {
      console.error(error);
    } finally {
      isSlidesLoading.value = false;
    }
  });

  return { slidesData, isSlidesLoading };
}