import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { formatINR } from "../utils/format";
import { fetchProductById } from "../api/products";
import { useCart } from "../hooks/useCart";

export default function ProductDetail() {
  const { id } = useParams(); // URL से product id
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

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



  // useEffect(() => {
  //   async function fetchProduct() {
  //     try {
  //       const res = await fetch(`/api/products/getproduct/${id}`); // backend route
  //       const data = await res.json();
  //       setProduct(data);
  //     } catch (err) {
  //       console.error("Error fetching product:", err);
  //     } finally {
  //       setLoading(false);
  //     }
  //   }
  //   fetchProduct();
  // }, [id]);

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
        <button className="btn btn-success">Create Order</button>
      </div>
    </div>
  );
}