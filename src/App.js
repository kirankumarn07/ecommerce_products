// App.js
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./Screens/Dashboard";
import HomeScreen from "./Screens/Navbar/HomeScreen";
import About from "./Screens/Navbar/About";
import Register from "./forms/Register";
import Login from "./forms/Login";
import './App.css'
import ProductList from "./Screens/ProductList";
import Cart from "./Screens/Cart";
function App() {
  return (
    <BrowserRouter>
      <Routes>
         <Route path="/" element={<Dashboard/>}>
            <Route path="home" element={<HomeScreen/>}/>
            <Route path="about" element={<About/>}/>
            <Route path="register" element={<Register/>}/>
            <Route path="login" element={<Login/>}/>
            <Route path="products" element={<ProductList/>}/>
            <Route path="cart" element={<Cart/>}/> 
            <Route index element={<Register/>}/>
         </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
