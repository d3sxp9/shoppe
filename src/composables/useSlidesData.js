import { ref, onMounted } from "vue";
import { getSlides } from "../services/api";

export function useSlidesData() {
  let slidesData = ref(null);
  let isSlidesLoading = false;

  onMounted(async () => {
    isSlidesLoading = true;

    try {
      const res = await getSlides();
      slidesData.value = res.data;
    } catch (error) {
      console.error(error);
    } finally {
      isSlidesLoading = false;
    }
  })

  return { slidesData, isSlidesLoading };
}