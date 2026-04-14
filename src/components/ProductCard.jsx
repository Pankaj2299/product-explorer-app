
function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl hover:scale-105 hover:translate-y-1 transition duration-300 p-4 flex flex-col justify-between"
    >

      {/* Image */}
      <div className="h-40 flex items-center justify-center mb-4">
        <img
          className="h-full object-contain"
          src={product.image}
          alt={product.title}
          width="100%" />
      </div>

      {/* Title  */}
      <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2">{product.title}</h3>

      {/* Price & Rating  */}

      <div className="flex justify-between items-center mt-auto">
        <span className="text-lg font-bold text-green-600 "> ₹{product.price}</span>
        <span className="text-yellow-500 text-sm "> ⭐{product.rating?.rate}</span>
      </div>

    </div>
  );
}

export default ProductCard;
