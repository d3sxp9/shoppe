import { ref, onMounted } from "vue";
import { getSlides } from "../services/api";

export function useSlidesData() {
  let slidesData = ref(null);
  let isSlidesLoading = ref(false);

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