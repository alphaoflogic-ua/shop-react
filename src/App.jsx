import Header from  './components/Header'
import Hero from './components/Hero'
import ProductList from './components/ProductList'
import Brands from './components/Brands'
import Newsletter from './components/Newsletter'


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
      <div className="max-w-page mx-auto px-gutter">
        <Newsletter />
      </div>
    </>
  )
}

export default App