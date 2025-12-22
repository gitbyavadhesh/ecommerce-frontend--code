
import { useNavigate } from "react-router-dom";
import { formatINR } from "../utils/format";

export default function ProductCard({ product, onAdd }) {
  const navigate = useNavigate();

  return (
    <div
      className="card"
      style={{ width: "18rem", cursor: "pointer" }}
      onClick={() => navigate(`/products/${product._id}`)} // card click → detail page
    >
      <img
        src={product.image || "https://via.placeholder.com/300"}
        className="card-img-top"
        alt={product.name}
      />
      <div className="card-body">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">{formatINR(product.price)}</p>

        {/* Stop propagation so button doesn't trigger card click */}
        <button
          className="btn btn-primary"
          onClick={(e) => {
            e.stopPropagation(); // card click को रोकना
            onAdd(product, 1);   // ✅ quantity explicitly pass karo
          }}
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}













// import { useNavigate } from "react-router-dom";
// import { formatINR } from "../utils/format";

// export default function ProductCard({ product, onAdd }) {
//   const navigate = useNavigate();

//   return (
//     <div
//       className="card"
//       style={{ width: "18rem", cursor: "pointer" }}
//       onClick={() => navigate(`/products/${product._id}`)} // card click → detail page
//     >
//       <img
//         src={product.image || "https://via.placeholder.com/300"}
//         className="card-img-top"
//         alt={product.name}
//       />
//       <div className="card-body">
//         <h5 className="card-title">{product.name}</h5>
//         <p className="card-text">{formatINR(product.price)}</p>

//         {/* Stop propagation so button doesn't trigger card click */}
//         <button
//           className="btn btn-primary"
//           onClick={(e) => {
//             e.stopPropagation(); // card click को रोकना
//             onAdd(product);
//           }}
//         >
//           Add to cart
//         </button>
//       </div>
//     </div>
//   );
// }










// import { formatINR } from "../utils/format";

// export default function ProductCard({ product, onAdd }) {
//   return (
//     <div className="card" style={{ width: "18rem" }}>
//       <img src={product.image || "https://via.placeholder.com/300"} className="card-img-top" alt={product.name} />
//       <div className="card-body">
//         <h5 className="card-title">{product.name}</h5>
//         <p className="card-text">{formatINR(product.price)}</p>
//         <button className="btn btn-primary" onClick={() => onAdd(product)}>Add to cart</button>
//       </div>
//     </div>
//   );
// }
