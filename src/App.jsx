import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Categories from './components/Categories/Categories'
import Offers from './components/Offers/Offers'
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <Categories/>
      <Offers/>
      <WhyChooseUs/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
