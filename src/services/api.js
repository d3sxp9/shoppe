export async function getSlides() {
  const response = await fetch(
    'https://api.dev.cwe.su/api/promos/?populate=*'
  );
  const result = await response.json();

  return result;
}

export async function getCatalog() {
  const response = await fetch(
    'https://api.dev.cwe.su/api/products/?populate=*'
  );
  const result = await response.json();

  return result;
}