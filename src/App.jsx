import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import ProductCard from './components/productCard'
import Home from './pages/home'
import LoginPage from './pages/login'
import SignUpPage from './pages/signup'
import Header from './components/header'
import AdminPage from './pages/adminPage'
import TestPage from './pages/testPage'
import { Toaster } from 'react-hot-toast'
import AddProduct from './pages/adminProduct/addProduct'
import EditProductPage from './pages/adminProduct/editProductPages'
function App() {
  

  return (
    <BrowserRouter>
      
      <div>
      <Toaster position='top-right'/>
        <Routes path="/">
          
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/*" element={<Home />} />
          <Route path="/admin//*" element={<AdminPage />} />
          <Route path="/testing/" element={<TestPage />} />
          
          
        </Routes>
      
      </div>
      </BrowserRouter>
  )
}

export default App

