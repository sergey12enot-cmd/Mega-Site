export async function fetchProducts() {
const response = await fetch('https://dummyjson.com/products/category/laptops');
  if (!response.ok) {
    throw new Error('Не удалось загрузить продукты');
  }
  const data = await response.json();
  return data.products; 
}