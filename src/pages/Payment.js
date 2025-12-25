import { useNavigate } from "react-router-dom";
import { demoPayment } from "../api/payment";
import client from "../api/axiosClient";

export default function PaymentPage() {
  const navigate = useNavigate();
  const orderData = JSON.parse(localStorage.getItem("pendingOrder"));
  console.log("Loaded pendingOrder:", orderData);


  const handlePayment = async (e) => {
    e.preventDefault(); // ⭐ stop form submit
    try {
      const token = localStorage.getItem("token"); // ⭐ token fetch

      const res = await client.post("/api/order1/createorder1", orderData,
        {
        headers: { Authorization: `Bearer ${token}` } // ⭐ pass token
      }

      );
      const order = res.data;

      await demoPayment(order._id);

      alert("✅ Order Successful!");
      localStorage.removeItem("pendingOrder");
      navigate("/orders");
    } catch (err) {
      alert("❌ Payment failed: " + err.message);
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">💳 Payment Summary</h2>
      <div className="card shadow-sm">
        <div className="card-body">
          <p><strong>Name:</strong> {orderData?.name}</p>
          <p><strong>Mobile:</strong> {orderData?.mobile}</p>
          <p><strong>Address:</strong> {orderData?.address}, {orderData?.city} - {orderData?.pincode}</p>
          <p><strong>Total Price:</strong> ₹{orderData?.totalPrice}</p>
          <button type="button" className="btn btn-success w-100 mt-3" onClick={handlePayment}>
            Pay Now (Demo)
          </button>
        </div>
      </div>
    </div>
  );
}