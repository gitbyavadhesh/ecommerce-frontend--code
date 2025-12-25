import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

export default function OrderPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const product = location.state?.product;

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    address: "",
    pincode: "",
    city: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleProceed = (e) => {
     e.preventDefault(); // ⭐ stop form submit

    const orderData = {
      ...form,
      products: [{ productId: product._id, quantity: 1 }],
      totalPrice: product.price
    };
    localStorage.setItem("pendingOrder", JSON.stringify(orderData));
     // ⭐ Debug log
  console.log("Saved pendingOrder:", orderData);

    navigate("/payment");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">📝 Create Order</h2>
      <form className="row g-3">
        <div className="col-md-6">
          <input
            className="form-control"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-6">
          <input
            className="form-control"
            name="mobile"
            placeholder="Mobile Number"
            onChange={handleChange}
          />
        </div>
        <div className="col-12">
          <input
            className="form-control"
            name="address"
            placeholder="Address"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-4">
          <input
            className="form-control"
            name="pincode"
            placeholder="Pincode"
            onChange={handleChange}
          />
        </div>
        <div className="col-md-8">
          <input
            className="form-control"
            name="city"
            placeholder="City"
            onChange={handleChange}
          />
        </div>
        <div className="col-12">
          <p className="fs-5">💰 Price: ₹{product?.price}</p>
        </div>
        <div className="col-12">
          <button className="btn btn-primary w-100" onClick={handleProceed}>
            Proceed to Payment
          </button>
        </div>
      </form>
    </div>
  );
}