import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createProduct } from '../api/productsApi.js'

export const ProductForm = () => {
  const queryClient = useQueryClient()

  const createProductMutation = useMutation({
    mutationFn: createProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] })
    },
  })

  const handleSubmit = (event) => {
    event.preventDefault()

    const form = event.currentTarget
    const formData = new FormData(form)

    const product = {
      title: formData.get('title').trim(),
      description: formData.get('description').trim(),
      price: Number(formData.get('price')),
    }

    if (!product.title || !product.description || !product.price) {
      return
    }

    createProductMutation.mutate(product, {
      onSuccess: () => {
        form.reset()
      },
    })
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      <h2>Добавить товар</h2>

      <label>
        Название товара
        <input
          name="title"
          type="text"
          placeholder="Например: Keyboard"
          required
        />
      </label>

      <label>
        Описание
        <textarea
          name="description"
          placeholder="Краткое описание товара"
          required
        />
      </label>

      <label>
        Цена
        <input
          name="price"
          type="number"
          min="1"
          placeholder="Например: 2500"
          required
        />
      </label>

      <button type="submit" disabled={createProductMutation.isPending}>
        {createProductMutation.isPending ? 'Добавление...' : 'Добавить товар'}
      </button>

      {createProductMutation.isError && (
        <p className="error-text">Не удалось добавить товар</p>
      )}
    </form>
  )
}
