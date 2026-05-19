import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from './Components/Navbar'
import LandingPage from './Pages/LandingPage'
import ProductsPage from './Pages/ProductsPage'
import AddProductPage from './Pages/AddProductPage'
import ProductDetailPage from './Pages/ProductDetailPage'


function App(){
  return(
    <BrowserRouter>
          <Navbar />
          
          <Routes>
              <Route path = '/' element = {<LandingPage />} />
              <Route path = '/products' element = {<ProductsPage />} />
              <Route path = '/products/new' element = {<AddProductPage />} />
              <Route path = '/products/:id' element = {<ProductDetailPage />} />
          </Routes>
    </BrowserRouter>
  )
}

export default App