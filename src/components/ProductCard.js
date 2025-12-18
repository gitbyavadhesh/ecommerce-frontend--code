
import { formatINR } from "../utils/format";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card" style={{ width: "18rem" }}>
      <img src={product.image || "https://via.placeholder.com/300"} className="card-img-top" alt={product.name} />
      <div className="card-body">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text">{formatINR(product.price)}</p>
        <button className="btn btn-primary" onClick={() => onAdd(product)}>Add to cart</button>
      </div>
    </div>
  );
}
