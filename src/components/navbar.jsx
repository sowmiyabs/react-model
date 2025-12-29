const Navbar = ({ cartCount, openCart }) => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 bg-blue-600 text-white">
      <h1 className="text-xl font-bold">prodects</h1>
      <button 
        onClick={openCart}
        className="bg-white text-blue-600 px-4 py-2 rounded font-semibold"
      >
        Cart ({cartCount})
      </button>
    </nav>
  );
};

export default Navbar;