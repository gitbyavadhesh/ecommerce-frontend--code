// import { useCart } from "../hooks/useCart";
// import Loader from "../components/Loader";
// import EmptyState from "../components/EmptyState";
// import { useNavigate } from "react-router-dom";

// export default function Cart() {
//   const { cart, loading, removeFromCart } = useCart();
//   const navigate = useNavigate();

//   if (loading) return <Loader />;
//   if (!cart || !cart.products?.length)
//     return <EmptyState title="Your cart is empty" />;

//   return (
//     <div className="container mt-4">
//       <h2>Your cart</h2>
//       <ul className="list-group mt-3">
//         {cart.products.map((p) => (
//           <li
//             key={p.product?._id}
//             className="list-group-item d-flex justify-content-between align-items-center"
//           >
//             <div>
//               {p.product?.name}
//               <span className="badge bg-primary rounded-pill ms-3">
//                 Qty: {p.quantity}
//               </span>
//               {/* ⭐ Show unavailable if stock is 0 */}
//               {p.product?.stock === 0 && (
//                 <span className="text-danger ms-2">Currently unavailable</span>
//               )}
//             </div>

//             <div className="d-flex gap-2">
//               <button
//                 className="btn btn-sm btn-danger"
//                 onClick={() => removeFromCart(p.product?._id)}
//               >
//                 Remove
//               </button>

//               {/* ⭐ Disable Make Order if stock 0 */}
//               <button
//                 className="btn btn-sm btn-success"
//                 disabled={p.product?.stock === 0}
//                 onClick={() => navigate(`/products/${p.product?._id}`)}
//               >
//                 Make Order
//               </button>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }





import { useCart } from "../hooks/useCart";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const { cart, loading, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (loading) return <Loader />;
  if (!cart || !cart.products?.length)
    return <EmptyState title="Your cart is empty" />;

  return (
    <div className="container mt-4">
      <h2>Your cart</h2>
      <ul className="list-group mt-3">
        {cart.products.map((p) => (
          <li
            key={p.product?._id}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div>
              {p.product?.name}
              <span className="badge bg-primary rounded-pill ms-3">
                Qty: {p.quantity}
              </span>
            </div>

            <div className="d-flex gap-2">
              {/* 🗑️ Remove button */}
              <button
                className="btn btn-sm btn-danger"
                onClick={() => removeFromCart(p.product?._id)}
              >
                Remove
              </button>

              {/* ⭐ Make Order → Product detail page */}
              <button
                className="btn btn-sm btn-success"
                onClick={() => navigate(`/products/${p.product?._id}`)}
              >
                Make Order
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}




