const BASE_URL = 'https://fakestoreapi.com';

export async function fetchAllProducts() {
  const response = await fetch(`${BASE_URL}/products`);

  if (!response.ok) {
    throw new Error(`Failed to fetch catalog (HTTP ${response.status}).`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Unexpected product catalog format received from API.');
  }

  return data.map((item) => ({
    id: item.id,
    title: item.title || 'Untitled Product',
    price: Number(item.price) || 0,
    description: item.description || '',
    category: item.category || 'general',
    image: item.image || '',
    rating: {
      rate: Number(item.rating?.rate) || 0,
      count: Number(item.rating?.count) || 0,
    },
  }));
}
