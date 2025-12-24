import { useEffect, useState } from "react";
import client from "../api/axiosClient";

export default function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    client.get("/api/order1/userorder1")
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">📦 My Orders</h2>
      {orders.length === 0 ? (
        <div className="alert alert-info">No orders found</div>
      ) : (
        <div className="row">
          {orders.map((o) => (
            <div key={o._id} className="col-md-6 mb-3">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">{o.products[0]?.product?.name}</h5>
                  <p className="card-text">💰 ₹{o.totalPrice} — {o.status}</p>
                  <p className="card-text">
                    {o.name}, {o.mobile}<br />
                    {o.address}, {o.city} - {o.pincode}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}