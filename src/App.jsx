import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Enquiries from './pages/Enquiries'
import CategoryPage from './pages/CategoryPage'
import PrivateLabellingPage from './pages/PrivateLabellingPage'
import AboutPage from './pages/AboutPage'
import ContactPage from './pages/ContactPage'
import {
  CookiePolicyPage,
  PrivacyPolicyPage,
  ShippingPolicyPage,
  TermsPage,
} from './pages/LegalPages'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:slug" element={<CategoryPage />} />
        <Route path="/private-labelling" element={<PrivateLabellingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/cookie-policy" element={<CookiePolicyPage />} />
        <Route path="/shipping-policy" element={<ShippingPolicyPage />} />
        <Route path="/pvt" element={<Enquiries />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
