import Navbar from "./Components/Navbar/Navbar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Shop from "./Pages/Shop";
import Checkout from "./Pages/Checkout";
import ShopCategory from "./Pages/ShopCategory";
import Product from "./Pages/Product";
import Cart from "./Pages/Cart";
import LoginSignup from "./Pages/LoginSignup";
import Footer from "./Components/Footer/Footer";
import men_banner from "./assets/banner.jpg";
import women_banner from "./assets/women_banner.avif";
import kids_banner from "./assets/kids_banner.jpg";
import { useContext } from "react";
import { AuthContext } from "./Context/AuthContext";
import ProtectedRoute from "./Components/ProtectedRoute";

function App() {
  const { isAuth } = useContext(AuthContext);

  return (
    <BrowserRouter>
      {isAuth && <Navbar />}

      <Routes>
        <Route path="/" element={isAuth ? <Shop /> : <LoginSignup />} />
        <Route path="/login" element={<LoginSignup />} />

        <Route
          path="/mens"
          element={
            isAuth ? (
              <ShopCategory banner={men_banner} category="men" />
            ) : (
              <LoginSignup />
            )
          }
        />
        <Route
          path="/womens"
          element={
            isAuth ? (
              <ShopCategory banner={women_banner} category="women" />
            ) : (
              <LoginSignup />
            )
          }
        />
        <Route
          path="/kids"
          element={
            isAuth ? (
              <ShopCategory banner={kids_banner} category="kid" />
            ) : (
              <LoginSignup />
            )
          }
        />

        <Route
          path="/product/:productId"
          element={isAuth ? <Product /> : <LoginSignup />}
        />
        <Route path="/cart" element={isAuth ? <Cart /> : <LoginSignup />} />
        <Route
          path="/checkout"
          element={isAuth ? <Checkout /> : <LoginSignup />}
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
      </Routes>

      {isAuth && <Footer />}
    </BrowserRouter>
  );
}

export default App;
