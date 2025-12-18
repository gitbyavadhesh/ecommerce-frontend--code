// Since payment is demo-based, we'll assume an orderId you pass from orders flow.
// Wire real order creation once /order1 endpoints are available.
import { useState } from "react";
import { demoPayment } from "../api/payment";

export default function Checkout() {
  const [orderId, setOrderId] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  const payDemo = async () => {
    setMsg(""); setErr("");
    try {
      const res = await demoPayment(orderId);
      setMsg(res.data?.message || "Payment success");
    } catch (e) {
      setErr(e?.response?.data?.error || "Payment failed");
    }
  };

  return (
    <section>
      <h2>Checkout (Demo)</h2>
      <input placeholder="Order ID" value={orderId} onChange={(e) => setOrderId(e.target.value)} />
      <button onClick={payDemo}>Pay Demo</button>
      {msg && <p style={{ color: "green" }}>{msg}</p>}
      {err && <p style={{ color: "red" }}>{err}</p>}
    </section>
  );
}
