import React from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import freedom from "../assets/freedom.png";
import { useDispatch } from "react-redux";
// import './Dashboard.css'; // optional CSS file
import { logout } from "../store/authSlice";
const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogout = () => {
    dispatch(logout());
    navigate("/login"); // redirect to login after logout
  };
  return (
    <div className="dashboard">
      <nav className="Navbar">
        <div className="logo">
          <Link to="/">
            <img src={freedom} alt="logo" style={{ height: "50px" }} />
          </Link>
        </div>
        <ul>
          <li>
            <NavLink
              to="home"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="about"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink
              to="register"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              SignUp
            </NavLink>
          </li>
          <li>
            <NavLink
              to="login"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Login
            </NavLink>
          </li>
          <li>
            <button onClick={handleLogout}>Logout</button>
          </li>
          <li>
            <NavLink
              to="products"
              className={({ isActive }) => (isActive ? "active" : "")}
            >
              Products
            </NavLink>
          </li>
          <li>
            <NavLink
             to="cart"
             className={({isActive})=>(isActive ? "active":"")}
            >
             🛒
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Nested pages render here */}
      <Outlet />
    </div>
  );
};

export default Dashboard;
