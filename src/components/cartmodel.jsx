const CartModal = ({ cart, closeModal, removeFromCart }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white w-11/12 md:w-1/2 p-6 rounded-lg max-h-[80vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">
          Cart Items ({cart.length})
        </h2>

        {cart.length === 0 ? (
          <p className="text-center">No items in cart</p>
        ) : (
          cart.map(item => (
            <div 
              key={item.id} 
              className="flex justify-between items-center mb-4 border-b pb-2"
            >
              <div className="flex items-center gap-4">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="h-12 w-12 object-contain"
                />
                <div>
                  <p className="font-semibold text-sm">{item.title}</p>
                  <p className="font-bold">${item.price}</p>
                </div>
              </div>
              <button 
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))
        )}

        <button 
          onClick={closeModal}
          className="mt-4 w-full bg-gray-700 text-white py-2 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default CartModal;