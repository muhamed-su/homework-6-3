import { ProductForm } from './components/ProductForm.jsx'
import { ProductList } from './components/ProductList.jsx'

function App() {
  return (
    <main className="app">
      <h1>Каталог товаров</h1>
      <ProductForm />
      <ProductList />
    </main>
  )
}

export default App
