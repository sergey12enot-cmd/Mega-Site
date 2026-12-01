import { useState, useEffect } from 'react';
import { fetchProducts } from './api/fetchProducts';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProducts();
        if (!ignore) {
          setProducts(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="mx-auto max-w-[1000px] p-[30px]">
      <div className="flex min-h-[80vh] flex-col gap-8 rounded-[60px] bg-white p-[30px] text-[#888] md:p-[50px]">
        
        <div className="rounded-[30px] bg-gray-50 p-[30px] md:p-[40px]">
          <h1 className="mb-2 text-3xl font-bold text-black md:text-4xl">
            Наши <span className="text-brand">ноутбуки</span>
          </h1>
          <p className="max-w-[600px] text-base leading-relaxed text-gray-600">
            Данные подгружаются с внешнего API. Если что-то пошло не так — вы увидите сообщение об ошибке.
          </p>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center rounded-[30px] bg-gray-50 p-[60px]">
            <div className="mb-4 h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-brand" />
            <p className="text-gray-500">Загрузка продуктов...</p>
          </div>
        )}

        {error && !loading && (
          <div className="rounded-[30px] bg-red-50 p-[30px] text-center md:p-[40px]">
            <p className="mb-4 text-lg font-medium text-red-600">Ошибка: {error}</p>
            <p className="mb-6 text-sm text-red-400">
              Проверьте интернет-соединение или попробуйте позже.
            </p>
            <button
              className="rounded-full bg-brand px-8 py-3 text-white transition-opacity hover:opacity-90"
              onClick={() => window.location.reload()}
            >
              Повторить
            </button>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-[25px] bg-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-48 overflow-hidden bg-white">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-2 p-5">
                  <h2 className="text-lg font-semibold text-black line-clamp-2">
                    {product.title}
                  </h2>
                  <p className="text-sm text-gray-500 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="mt-auto pt-2">
                    <span className="inline-block rounded-full bg-white px-4 py-1.5 text-sm font-bold text-brand">
                      ${product.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto rounded-[30px] bg-gray-200 p-[30px] text-center text-sm">
          Это все продукты, которые удалось загрузить. не хихи хаха уже
        </div>

      </div>
    </div>
  );
}

export default ProductsPage;