import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";

const Checkout = () => {
  const { logout } = useContext(AuthContext);
  return (
    <div style={{ padding: 50 }}>
      <h1>Payment Page</h1>
      <button>Pay Now</button>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default Checkout;
