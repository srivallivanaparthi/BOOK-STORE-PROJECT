import { Routes, Route } from "react-router-dom";

// Components
import Home from "./components/home";

// User
import Login from "./user/login";
import Signup from "./user/signup";
import Uhome from "./user/uhome";
import Products from "./user/products";
import Orderitem from "./user/orderitem";
import MyOrders from "./user/myorders";

// Seller
import Slogin from "./seller/slogin";
import Ssignup from "./seller/ssignup"; 
import Shome from "./seller/shome";
import Addbook from "./seller/addbook";
import MyProducts from "./seller/myproducts";
import Orders from "./seller/orders";

// Admin
import Alogin from "./admin/alogin";
import Asignup from "./admin/assignup";
import Ahome from "./admin/ahome"; 
import alogin from "./admin/alogin";
import Users from "./admin/users";
import Seller from "./admin/seller";
import Items from "./admin/items";

import "./App.css";

function App() {
  return (
    <Routes>
      {/* Landing */}
      <Route path="/" element={<Home />} />

      {/* User */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/user/home" element={<Uhome />} />
      <Route path="/products" element={<Products />} />
      <Route path="/orderitem" element={<Orderitem />} />
      <Route path="/myorders" element={<MyOrders />} />

      {/* Seller */}
      <Route path="/seller/login" element={<Slogin />} />
      <Route path="/seller/signup" element={<Ssignup />} />
      <Route path="/seller/home" element={<Shome />} />
      <Route path="/seller/addbook" element={<Addbook />} />
      <Route path="/seller/products" element={<MyProducts />} />
      <Route path="/seller/orders" element={<Orders />} />

      {/* Admin */}
      <Route path="/admin/login" element={<Alogin />} />
      <Route path="/admin/signup" element={<Asignup />} />
      <Route path="/admin/home" element={<Ahome />} />
      <Route path="/admin/users" element={<Users />} />
      <Route path="/admin/sellers" element={<Seller />} />
      <Route path="/admin/items" element={<Items />} />
    </Routes>
  );
}

export default App;