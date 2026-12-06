import { useEffect, useState } from "react";
import { adminApi } from "../../api/services";
import { errorMessage } from "../../api/axios";

const STATUSES = ["PLACED", "CONFIRMED", "DELIVERED", "CANCELLED"];

export default function AllOrders() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");

  const load = () => adminApi.orders().then((r) => setOrders(r.data)).catch((e) => setError(errorMessage(e)));
  useEffect(() => { load(); }, []);

  const changeStatus = async (id, status) => {
    try { await adminApi.setOrderStatus(id, status); load(); } catch (e) { setError(errorMessage(e)); }
  };

  return (
    <section>
      <h1>All orders</h1>
      {error && <p className="error">{error}</p>}
      {orders.length === 0 && <p className="muted">No orders have been placed yet.</p>}
      <div className="table-wrap">
        {orders.length > 0 && (
          <table>
            <thead>
              <tr><th>#</th><th>Customer</th><th>Items</th><th>Total</th><th>Delivery</th><th>Status</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.id}</td>
                  <td>{o.userName}<br /><span className="muted small">{o.userEmail}</span></td>
                  <td>{o.items.map((i) => `${i.quantity} × ${i.mealName}`).join(", ")}</td>
                  <td>₹{o.totalAmount}</td>
                  <td>{o.deliveryDate}<br /><span className="muted small">{o.deliveryAddress}</span></td>
                  <td>
                    <select value={o.status} onChange={(e) => changeStatus(o.id, e.target.value)}>
                      {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </section>
  );
}
