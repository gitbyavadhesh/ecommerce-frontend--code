import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../components/ProtectedRoute";
import AdminRoute from "../components/AdminRoute";

import Home from "../pages/Home";
import ProductList from "../pages/ProductList";
import ProductDetail from "../pages/ProductDetail";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import OrderPage from "../pages/OrderPage";
import AdminProducts from "../pages/AdminProducts";
import Orders from "../pages/Orders";
import Payment from "../pages/Payment";



export default function AppRoutes({ layout }) {
  return (
    <>
      {layout}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/cart" element={
          <ProtectedRoute />
        }>
          <Route index element={<Cart />} />
        </Route>
        <Route path="/checkout" element={
          <ProtectedRoute />
        }>
          <Route index element={<Checkout />} />
        </Route>
        <Route path="/orders" element={
          <ProtectedRoute />
        }>
          <Route index element={<Orders />} />
        </Route>

        <Route path="/admin" element={<AdminRoute />}>
          <Route path="products" element={<AdminProducts />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="*" element={<div>Not Found</div>} />
    
      <Route path="/order" element={<ProtectedRoute />}>
  <Route index element={<OrderPage />} />
</Route>
<Route path="/payment" element={<ProtectedRoute />}>
  <Route index element={<Payment />} />
</Route>
</Routes>
    </>
  );
}
