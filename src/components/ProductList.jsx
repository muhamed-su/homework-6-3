import { useQuery } from '@tanstack/react-query'
import { getProducts } from '../api/productsApi.js'
import { ProductCard } from './ProductCard.jsx'

export const ProductList = () => {
  const {
    data: products = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['products'],
    queryFn: getProducts,
  })

  if (isLoading) {
    return <p className="status-text">Загрузка товаров...</p>
  }

  if (isError) {
    return <p className="error-text">Ошибка при загрузке товаров</p>
  }

  if (products.length === 0) {
    return <p className="status-text">Товаров пока нет</p>
  }

  return (
    <section className="products-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  )
}
