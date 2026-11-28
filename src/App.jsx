import ProductList from './components/ProductList'

function App() {
  return (
    <>
      <ProductList heading="New Arrivals" group="new" />
      <hr />
      <ProductList heading="Top Selling" group="top" />
    </>
  )
}

export default App