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
import WhoWeServe from './Buyers/Whoweserve.jsx'

function App() {

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>} />
      <Route path="signup" element={<FarmerSignup/>} />
      <Route path="login" element={<FarmerLogin/>} />

      <Route path="buyersignup" element={<BuyerSignup/>} />
      <Route path="buyerlogin" element={<BuyerLogin/>} />

      <Route path="allcategories" element={<AllCategories/>} />
      <Route path="products" element={<Products/>} />
      <Route path="faqs" element={<FAQ/>} />
      <Route path="aboutus" element={<AboutUs/>} />
      <Route path="/whoweserve" element={<WhoWeServe />} />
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