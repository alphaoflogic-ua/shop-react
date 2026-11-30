import Header from  './components/Header'
import Hero from './components/Hero'
import ProductList from './components/ProductList'
import Brands from './components/Brands'


function App() {
  return (
    <>
      <div className="max-w-page mx-auto px-gutter">
        <Header />
      </div>
      <Hero />
      <Brands />
      <ProductList heading="New Arrivals" group="new" />
      <hr />
      <ProductList heading="Top Selling" group="top" />
    </>
  )
}

export default App