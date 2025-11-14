import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ThirdPage from './pages/ThirdPage'
import FourthPage from './pages/FourthPage'
import Footer from './components/Footer'

const App = () => {
  return (
    <div>
      <Home />
      <ThirdPage />
      <FourthPage />
      <Footer />
    </div>
  )
}

export default App