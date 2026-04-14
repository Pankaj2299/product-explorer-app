import { useEffect, useState } from "react"
import { ProductCard, SearchBar } from "./components/Index"

function App() {

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false)

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(response => response.json())
      .then(data => {
        setProducts(data)
        setLoading(false)

      })
      .catch((err) => {
        setError(true)
        setLoading(false)
      })
  }, [])

  const filteredProducts = products.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase()))



  if (error) {
    return <p className="text-center text-3xl ">Unable to fetch products. Please try again.</p>
  }


  return (

    <>

      <div className="min-h-screen bg-gray-50 px-4 py-6">

        {/* Header  */}
        <div className="max-w-6xl mx-auto mb-6 ">
          <h1 className=" text-4xl font-extrabold text-center text-gray-800">Product Explorer</h1>
          <p className=" text-center text-gray-500 mt-2">Browse and search product easily</p>
        </div>

        {/* Search Bar  */}

        <div className="max-w-4xl mx-auto">
          <SearchBar search={search} setSearch={setSearch} />
        </div>

        {/* Content  */}
        <div className=" max-w-6xl mx-auto mt-6 ">
          {loading ? (
            <p className=" text-center text-2xl text-blue-500 font-semibold ">Loading products...</p>
          ) : (
            <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.length === 0 && search ? (
                <p className="text-center text-gray-500 text-3xl">Item not Found </p>
              ) : (filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))

              )}

            </div>

          )}

        </div>

      </div>


    </>

  )
}

export default App






















