import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductList from "./pages/ProductList";
import Productdetails from "./pages/ProductDetails";
import Register from "./auth/Register";
import Login from "./auth/Login";
import SearchResults from "./pages/SearchResults";
import CartPage from "./pages/CartPage";
import WishlistPage from "./pages/WishlistPage";
import AddAddress from "./components/AddAddress";
import Checkout from "./components/Checkout";
import AboutUs from "./pages/AboutUs";
import Faq from "./pages/Faq";
import ContactUs from "./pages/ContactUs";

function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/register" element={<Register/>}></Route>
          <Route path="/login" element={<Login/>}></Route>
          <Route path="/search" element={<SearchResults/>}></Route>
          <Route path="/" element={<Home />}></Route>
          <Route path="/cartpage" element={<CartPage/>}></Route>
          <Route path="/wishlist" element={<WishlistPage/>}></Route>
          <Route path="/add-address" element={<AddAddress/>}></Route>
          <Route path="/checkout" element={<Checkout/>}></Route>
          <Route path="/fashioncategory/:categoryName" element={<ProductList/>}></Route>
          <Route path="/product-details/:id" element={<Productdetails/>}></Route>
          <Route path="/about-us" element={<AboutUs/>}></Route>
          <Route path="/faq" element={<Faq/>}></Route>
          <Route path="/contact" element={<ContactUs/>}></Route>


        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}

export default App;
