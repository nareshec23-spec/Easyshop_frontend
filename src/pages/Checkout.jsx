import { useState } from "react";

function Checkout({ placeOrder }) {
  const [address, setAddress] = useState("");
  const [card, setCard] = useState("");

  return (
    <div className="checkout-page">
      <h2>Delivery Address</h2>

      <textarea
        placeholder="Enter your address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />

      <h2>Payment Details</h2>

      <input
        type="text"
        placeholder="Card Number"
        value={card}
        onChange={(e) => setCard(e.target.value)}
      />

      <button
        onClick={placeOrder}
        disabled={!address || !card}
        className="place-order-btn"
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;
