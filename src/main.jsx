import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css';
import CustomNavbar from './components/CustomNavbar.jsx';
import CustomCarousel from './components/CustomCarosules.jsx';
import { CustomSpinner } from './components/customSpinner.jsx';
import GetRecipes from './components/fetchProducts.jsx';
import Home from './App.jsx';
import NotFound from './components/Notfound.jsx';
import { BrowserRouter, Routes, Route } from "react-router";
import Recipe from './components/Recipe.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
      <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/:id" element={<Recipe />} />
      <Route path="*" element={<NotFound />} />
      
    </Routes>
  </BrowserRouter>,

  </StrictMode>,
)
