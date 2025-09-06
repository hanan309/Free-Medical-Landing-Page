import { useState } from 'react'
import './App.css'
import Banner from './components/Banner'
import Navbar from './components/Navbar'
import Consulting from './components/Consulting'
import WhyChooseUs from './components/WhyChooseUs'
import AboutUs from './components/AboutUs'
import Future from './components/Future'
import Subscription from './components/Subscription'
import Footer from './components/Footer'

function App() {
  const [] = useState(0)

  return (
    <>
      <Navbar/>
      <Banner/>
      <Consulting/>
      <WhyChooseUs/>
      <AboutUs/>
      <Future/>
      <Subscription/>
      <Footer/>
    </>
  )
}

export default App
