export async function getSlides() {
  const response = await fetch('https://api.dev.cwe.su/api/promos/?populate=*');
  const result = await response.json();

  return result;
}

export async function getCatalog({ page }) {
  const response = await fetch(
    `https://api.dev.cwe.su/api/products/?pagination[page]=${page}&pagination[pageSize]=6`,
  );
  const result = await response.json();

  return result;
}
