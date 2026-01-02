import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const handleBuyNow = () => {
    setShowCheckout(true);
    setShowCart(false);
  };

  const placeOrder = () => {
    alert("🎉 Order placed successfully!");
    setCart([]);
    setShowCheckout(false);
  };

  return (
    <>
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        cartCount={cart.length}
        setShowCart={setShowCart}
      />

      {showCheckout ? (
        <Checkout placeOrder={placeOrder} />
      ) : showCart ? (
        <Cart
          cart={cart}
          removeFromCart={removeFromCart}
          setShowCart={setShowCart}
          handleBuyNow={handleBuyNow}
        />
      ) : (
        <Home searchTerm={searchTerm} addToCart={addToCart} />
      )}

      <Footer />
    </>
  );
}

export default App;
