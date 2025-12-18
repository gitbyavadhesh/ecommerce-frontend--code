import Header from "./components/Header";
import Footer from "./components/Footer";
import AppRoutes from "./routes/AppRoutes";
import AuthProvider from "./contexts/AuthContext";
import CartProvider from "./contexts/CartContext";


export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Header />
        <AppRoutes />   {/* 👈 sab pages yahan render honge */}
        <Footer />      {/* 👈 ab Footer last me hamesha bottom pe hoga */}
      </CartProvider>
    </AuthProvider>
  );
}





// export default function App() {
//   const layout = (
//     <>
//       <Header />
//       <Footer />
//     </>
//   );

//   return (
//     <AuthProvider>
//       <CartProvider>
//         <AppRoutes layout={layout} />
//       </CartProvider>
//     </AuthProvider>
//   );
// }