export async function getSlides() {
  const response = await fetch('https://api.dev.cwe.su/api/promos/?populate=*');
  const result = await response.json();

  return result;
}

export async function getCatalog({ page = 1, limit = 6 } = {}) {
  const response = await fetch(
    `https://api.dev.cwe.su/api/products/?pagination[page]=${page}&pagination[pageSize]=${limit}`,
  );
  const result = await response.json();

  return result;
}

export async function getProductInfo({ documentId }) {
  const response = await fetch(
    `https://api.dev.cwe.su/api/products/${documentId}?populate=*`
  );
  const result = await response.json();

  return result;
}