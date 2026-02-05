const BASE_URL = 'https://api.dev.cwe.su/api';

export async function getSlides() {
  const response = await fetch(`${BASE_URL}/promos/?populate=*`);
  const result = await response.json();

  return result;
}

export async function getCatalog({
  page = 1,
  limit = 6,
  search = '',
  sort = '',
  onSale = false,
  inStock = false,
} = {}) {
  const params = new URLSearchParams();

  params.append('pagination[page]', page);
  params.append('pagination[pageSize]', limit);

  if (search) params.append('filters[title][$containsi]', search);
  if (onSale) params.append('filters[discountPercent][$gt]', 0);
  if (inStock) params.append('filters[itemsInStock][$gt]', 0);
  if (sort) params.append('sort', sort);

  const response = await fetch(`${BASE_URL}/products/?${params.toString()}`);
  const result = await response.json();

  return result;
}

export async function getProductInfo({ documentId }) {
  const response = await fetch(`${BASE_URL}/products/${documentId}?populate=*`);
  const result = await response.json();

  return result;
}

export async function postReview(data) {
  const response = await fetch(`${BASE_URL}/reviews/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json;charset=utf-8'
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!result.data && result.error) throw new Error(result.error.message);

  return result;
}
