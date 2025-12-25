// import { useEffect, useState } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { formatINR } from "../utils/format";
// import { fetchProductById } from "../api/products";
// import { useCart } from "../hooks/useCart";

// export default function ProductDetail() {
//   const { id } = useParams();
//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const { addToCart } = useCart();
//   const navigate = useNavigate();

//   useEffect(() => {
//     async function loadProduct() {
//       try {
//         const { data } = await fetchProductById(id);
//         setProduct(data);
//       } catch (err) {
//         console.error("Error fetching product:", err);
//       } finally {
//         setLoading(false);
//       }
//     }
//     loadProduct();
//   }, [id]);

//   if (loading) return <div className="container mt-4">Loading...</div>;
//   if (!product) return <div className="container mt-4">Product not found</div>;

//   return (
//     <div className="container mt-4">
//       <h2>{product.name}</h2>
//       <img
//         src={product.image || "https://via.placeholder.com/400"}
//         alt={product.name}
//         className="img-fluid mb-3"
//       />
//       <p className="fs-5">Price: {formatINR(product.price)}</p>
//       <p>{product.description || "No description available."}</p>

//       <div className="mt-3">
//         {/* ⭐ Stock check */}
//         {product.stock > 0 ? (
//           <>
//             <button
//               className="btn btn-primary me-2"
//               onClick={() => addToCart(product, 1)}
//             >
//               Add to Cart
//             </button>

//             <button
//               className="btn btn-success"
//               onClick={() => navigate("/order", { state: { product } })}
//             >
//               Create Order
//             </button>
//           </>
//         ) : (
//           <span className="text-danger fw-bold">Currently unavailable</span>
//         )}
//       </div>
//     </div>
//   );
// }







import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";   // 👈 navigate hook import
import { formatINR } from "../utils/format";
import { fetchProductById } from "../api/products";
import { useCart } from "../hooks/useCart";

export default function ProductDetail() {
  const { id } = useParams(); // URL से product id
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();   // 👈 navigate initialize

  useEffect(() => {
    async function loadProduct() {
      try {
        const { data } = await fetchProductById(id); // ✅ use axiosClient
        setProduct(data);
      } catch (err) {
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    }
    loadProduct();
  }, [id]);

  if (loading) return <div className="container mt-4">Loading...</div>;
  if (!product) return <div className="container mt-4">Product not found</div>;

  return (
    <div className="container mt-4">
      <h2>{product.name}</h2>
      <img
        src={product.image || "https://via.placeholder.com/400"}
        alt={product.name}
        className="img-fluid mb-3"
      />
      <p className="fs-5">Price: {formatINR(product.price)}</p>
      <p>{product.description || "No description available."}</p>

      <div className="mt-3">
        <button
          className="btn btn-primary me-2"
          onClick={() => addToCart(product, 1)}
        >
          Add to Cart
        </button>

        {/* ✅ Navigate to OrderPage with product state */}
        <button
          className="btn btn-success"
          onClick={() => navigate("/order", { state: { product } })}
        >
          Create Order
        </button>
      </div>
    </div>
  );
}

