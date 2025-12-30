import React, { useState, useContext } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.webp";
import cart_icon from "../../assets/cart_icon.png";
import { Link } from "react-router-dom";
import { ShopContext } from "../../Context/ShopContext";
import { AuthContext } from "../../Context/AuthContext";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const { getTotalCartItems } = useContext(ShopContext);
  const { logout } = useContext(AuthContext);

  return (
    <div className="navbar">
      <div className="nav-logo">
        <img src={logo} alt="" height="50px" />
        <p>Shopify</p>
      </div>

      <ul className="nav-menu">
        {["home", "mens", "womens", "kids"].map((item) => (
          <li key={item} onClick={() => setMenu(item)}>
            <Link
              to={item === "home" ? "/" : `/${item}`}
              style={{ textDecoration: "none", color: "#626262" }}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </Link>
            {menu === item && <hr />}
          </li>
        ))}
      </ul>

      <div className="nav-login-cart">
        <button onClick={logout}>Logout</button>

        <Link to="/cart">
          <img src={cart_icon} alt="" height="40px" />
        </Link>

        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  );
};

export default Navbar;
