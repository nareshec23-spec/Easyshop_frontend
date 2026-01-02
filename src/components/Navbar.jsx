function Navbar({ searchTerm, setSearchTerm, cartCount, setShowCart }) {
  return (
    <nav className="navbar">
      <h2
        onClick={() => setShowCart(false)}
        style={{ cursor: "pointer" }}
      >
        ShopEasy
      </h2>

      <input
        type="text"
        placeholder="Search mobiles..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />

      <button onClick={() => setShowCart(true)}>
        Cart ({cartCount})
      </button>
    </nav>
  );
}

export default Navbar;
