function Cart({ cart, removeFromCart, setShowCart, handleBuyNow }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-page">
      <button onClick={() => setShowCart(false)}>⬅ Back</button>

      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <span>{item.name} - ₹{item.price}</span>
              <button onClick={() => removeFromCart(index)}>Remove</button>
            </div>
          ))}

          <h3>Total: ₹{total}</h3>

          <button className="buy-btn" onClick={handleBuyNow}>
            Buy Now
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
