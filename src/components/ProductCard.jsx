const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">
      
      {/* Image Section */}
      <div className="bg-gray-100 h-20 flex items-center justify-center p-4">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain group-hover:scale-110 transition duration-300"
        />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col justify-between h-20 text-center">
        <div>
          <h2 className="text-sm font-semibold text-gray-700 line-clamp-2">
            {product.title}
          </h2>
          <p className="text-xs text-gray-500 mt-1 line-clamp-3">
            {product.description}
          </p>
        </div>

        <div className="flex items-center justify-center mt-3">
          <p className="text-xl font-bold text-blue-600">
            ${product.price}
          </p>
        </div>

        {/* Button */}
        <button
          onClick={() => addToCart(product)}
          className="mt-4 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2 rounded-lg font-semibold hover:opacity-90 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;