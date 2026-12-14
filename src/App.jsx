import { BrowserRouter, Routes, Route } from 'react-router-dom'
import FarmerSignup from './Farmers/Signup'
import FarmerLogin from './Farmers/Login'
import BuyerSignup from './Buyers/Signup'
import BuyerLogin from './Buyers/Login'
import Navbar from './Buyers/Navbar'
import AboutUs from './Buyers/AboutUs'
import AllCategories from './Buyers/AllCategories'
import Products from './Buyers/Products'
import FAQ from './Buyers/FAQ'
import Footer from './Buyers/Footer'
import JoinUs from './Buyers/JoinUs'
import LoginAs from './Buyers/LoginAs'
import Home from './Buyers/Home'
import WhoWeServe from './Buyers/WhoWeServe'
import FarmerNavbar from './Farmers/FarmerNavbar'
import FarmerProducts from './Farmers/FarmerProducts'
import AddProducts from './Farmers/AddProducts'
import UpdateProduct from './Farmers/UpdateProduct'
import ViewProductDetails from './Farmers/ViewProductDetails'
import BuyerViewDetails from './Buyers/BuyerViewDetails'
import BuyerCart from './Buyers/BuyerCart'
import BuyerCheckout from './Buyers/BuyerCheckout'
import BuyerProfile from './Buyers/BuyerProfile'
import FarmerProfile from './Farmers/FarmerProfile'
import BuyerOrderTimeline from './Buyers/BuyerOrderTimeline'
import BuyerAllOrders from './Buyers/BuyerAllOrders'
import BuyerChat from './Buyers/BuyerChat'
import Wishlist from './Buyers/Wishlist'



function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>

    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="signup" element={<FarmerSignup/>} />
      <Route path="login" element={<FarmerLogin/>} />
      {/* <Route path="navbar" element={<Navbar/>} /> */}

      <Route path="buyersignup" element={<BuyerSignup/>} />
      <Route path="buyerlogin" element={<BuyerLogin/>} />      
      <Route path="buyer/viewdetails/:id" element={<BuyerViewDetails/>} />
      <Route path="buyer/cart" element={<BuyerCart/>} />
      <Route path="buyer/checkout" element={<BuyerCheckout/>} />
      <Route path="buyer/profile" element={<BuyerProfile/>} />
      <Route path="buyer/ordertimeline/:orderId" element={<BuyerOrderTimeline/>} />
      <Route path="/buyer/orderstatus" element={<BuyerAllOrders/>}/>
      <Route path="buyer/chat" element={<BuyerChat/>} />
      <Route path="/buyer/wishlist" element={<Wishlist/>} />

      <Route path="farmer/navbar" element={<FarmerNavbar/>} />
      <Route path="/farmer/products" element={<FarmerProducts/>} />
      <Route path="/farmer/addproduct" element={<AddProducts/>} />
      <Route path="/farmer/updateproduct/:id" element={<UpdateProduct/>} />
      <Route path="/farmer/viewproductdetails/:id" element={<ViewProductDetails/>} />
      <Route path="farmer/profile" element={<FarmerProfile/>} />

      <Route path="allcategories" element={<AllCategories/>} />
      <Route path="products" element={<Products/>} />
      <Route path="faqs" element={<FAQ/>} />
      <Route path="aboutus" element={<AboutUs/>} />
      <Route path="/who-we-serve" element={<WhoWeServe/>} />
      <Route path="/footer" element={<Footer />} />
      <Route path="/joinus" element={<JoinUs />} />
      <Route path="/loginas" element={<LoginAs/>} />
    </Routes>
    <Footer/>
    </BrowserRouter>
     
    </>
  )
}

export default App