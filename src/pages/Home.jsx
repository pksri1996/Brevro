import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import WhatWeDo from '../components/WhatWeDo'
import Products from '../components/Products'
import AboutUs from '../components/AboutUs'
import PrivateLabelling from '../components/PrivateLabelling'
import TrustBar from '../components/TrustBar'
import Footer from '../components/Footer'
import EnquiryModal from '../components/EnquiryModal'

function Home() {
  const [modalOpen, setModalOpen] = useState(false)
  const location = useLocation()
  const openModal = () => setModalOpen(true)
  const closeModal = () => setModalOpen(false)

  useEffect(() => {
    if (!location.hash) return undefined

    const scrollToHash = () => {
      const el = document.querySelector(location.hash)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }

    // Wait a tick so the home page has painted after navigating from another route
    const timer = window.setTimeout(scrollToHash, 80)
    return () => window.clearTimeout(timer)
  }, [location.pathname, location.hash])

  return (
    <>
      <Navbar onGetInTouch={openModal} />
      <main>
        <Hero />
        <WhatWeDo />
        <Products />
        <AboutUs />
        <PrivateLabelling />
        <TrustBar />
      </main>
      <Footer onGetInTouch={openModal} />
      <EnquiryModal open={modalOpen} onClose={closeModal} />
    </>
  )
}

export default Home
