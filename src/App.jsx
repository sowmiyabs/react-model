import React, { useEffect, useState } from "react";
import Navbar from "./components/navbar.jsx";
import ProductCard from "./components/ProductCard.jsx";
import CartModal from "./components/cartmodel.jsx";

const App = () => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Fetch products from Fake Store API
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // Add to cart
  const addToCart = (product) => {
    const exists = cart.find(item => item.id === product.id);
    if (exists) {
      alert("Item already added to the cart");
    } else {
      setCart([...cart, product]);
    }
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar 
        cartCount={cart.length} 
        openCart={() => setShowModal(true)} 
      />

      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard 
            key={product.id} 
            product={product} 
            addToCart={addToCart} 
          />
        ))}
      </div>

      {showModal && (
        <CartModal 
          cart={cart} 
          closeModal={() => setShowModal(false)} 
          removeFromCart={removeFromCart} 
        />
      )}
    </div>
  );
};

export default App;