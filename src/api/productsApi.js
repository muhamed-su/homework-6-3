const API_URL = 'https://2ae61cde2e21f8bf.mokky.dev/products'

const checkResponse = async (response) => {
  if (!response.ok) {
    throw new Error('Ошибка при работе с сервером')
  }

  return response.json()
}

export const getProducts = async () => {
  const response = await fetch(API_URL)
  return checkResponse(response)
}

export const createProduct = async (product) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(product),
  })

  return checkResponse(response)
}

export const deleteProduct = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })

  if (!response.ok) {
    throw new Error('Не удалось удалить товар')
  }

  return id
}
