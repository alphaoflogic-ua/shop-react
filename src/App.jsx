import Header from './components/Header'
import ProductList from './components/ProductList'

function App() {
  return (
    <><div className="max-w-page mx-auto px-gutter">
      <Header />
      <ProductList heading="New Arrivals" group="new" />
      <hr />
      <ProductList heading="Top Selling" group="top" />
      </div>
    </>
  )
}

export default App