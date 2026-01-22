import { useState } from 'react'
// import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ReviewsSection from './components/ReviewsSection'
import WhoWeAre from './components/WhoWeAre'
import ServicesSection from './components/ServicesSection'
import InspectionIncludes from './components/InspectionIncludes'
import WhyChooseUsSection from './components/WhyChooseUsSection'
import PricingHeroSection from './components/PricingHeroSection'
import HowItWorksSection from './components/HowItWorksSection'
import FaqSection from './components/FaqSection'
import ContactSection from './components/ContactSection'

function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <ReviewsSection />
      <WhoWeAre />
      <ServicesSection />
      <InspectionIncludes />
      <WhyChooseUsSection />
      <PricingHeroSection />
      <HowItWorksSection />
      <FaqSection />
      <ContactSection />
    </>
  )
}

export default App
