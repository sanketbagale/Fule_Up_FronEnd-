import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { orderApi } from "../../api/services";
import { errorMessage } from "../../api/axios";

export default function Cart() {
  const { items, setQty, remove, clear, total } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (items.length === 0) {
    return (
      <section>
        <h1>Your cart is empty</h1>
        <p className="muted">Pick a few meals to get started. <Link to="/meals">Browse meals</Link></p>
      </section>
    );
  }

  const placeOrder = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await orderApi.place({
        deliveryAddress: address,
        deliveryDate: date,
        items: items.map((i) => ({ mealId: i.meal.id, quantity: i.qty })),
      });
      clear();
      navigate("/orders");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  return (
    <section className="two-col">
      <div>
        <h1>Your cart</h1>
        {items.map(({ meal, qty }) => (
          <div className="line" key={meal.id}>
            <div>
              <strong>{meal.name}</strong>
              <p className="muted small">₹{meal.price} each</p>
            </div>
            <div className="row">
              <input
                className="qty" type="number" min="1" max={meal.availableQty} value={qty}
                onChange={(e) => setQty(meal.id, Number(e.target.value))}
              />
              <strong>₹{(meal.price * qty).toFixed(2)}</strong>
              <button className="btn ghost" onClick={() => remove(meal.id)}>Remove</button>
            </div>
          </div>
        ))}
        <p className="total">Total: ₹{total.toFixed(2)}</p>
      </div>

      <form className="stack panel" onSubmit={placeOrder}>
        <h2>Delivery details</h2>
        <label>Address
          <textarea rows="3" value={address} onChange={(e) => setAddress(e.target.value)} required />
        </label>
        <label>Delivery date
          <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn" disabled={loading}>{loading ? "Placing order..." : "Place order"}</button>
      </form>
    </section>
  );
}
