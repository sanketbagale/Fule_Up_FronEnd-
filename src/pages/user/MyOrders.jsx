import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { orderApi } from "../../api/services";
import { errorMessage } from "../../api/axios";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = () =>
    orderApi.mine()
      .then((r) => setOrders(r.data))
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const cancel = async (id) => {
    if (!window.confirm("Cancel this order?")) return;
    try {
      await orderApi.cancel(id);
      load();
    } catch (e) {
      setError(errorMessage(e));
    }
  };

  if (loading) return <p className="muted">Loading orders...</p>;

  return (
    <section>
      <h1>My orders</h1>
      {error && <p className="error">{error}</p>}
      {orders.length === 0 && (
        <p className="muted">No orders yet. <Link to="/meals">Browse meals</Link></p>
      )}
      {orders.map((o) => (
        <div className="panel order" key={o.id}>
          <div className="row between">
            <strong>Order #{o.id}</strong>
            <span className={`status ${o.status}`}>{o.status}</span>
          </div>
          <ul>
            {o.items.map((i, idx) => (
              <li key={idx}>{i.quantity} × {i.mealName} (₹{i.unitPrice})</li>
            ))}
          </ul>
          <p className="muted small">Delivery: {o.deliveryDate} · {o.deliveryAddress}</p>
          <div className="row between">
            <strong>₹{o.totalAmount}</strong>
            {o.status === "PLACED" && (
              <button className="btn ghost" onClick={() => cancel(o.id)}>Cancel order</button>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}
