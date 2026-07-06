import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteProduct } from '../api/productsApi.js'

export const ProductCard = ({ product }) => {
  const queryClient = useQueryClient()

  const deleteProductMutation = useMutation({
    mutationFn: deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })

  return (
    <article className="product-card">
      <div>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
      </div>

      <div className="product-card__bottom">
        <strong>{product.price} сом</strong>
        <button
          type="button"
          onClick={() => deleteProductMutation.mutate(product.id)}
          disabled={deleteProductMutation.isPending}
        >
          {deleteProductMutation.isPending ? 'Удаление...' : 'Удалить'}
        </button>
      </div>

      {deleteProductMutation.isError && (
        <p className="error-text">Не удалось удалить товар</p>
      )}
    </article>
  )
}
