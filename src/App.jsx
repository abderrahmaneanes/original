
import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import Hero from './components/Hero'
import MenuDisplay from './components/MenuDisplay'
import Service from './components/Service'
import ReservationForm from './components/ReservationForm'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import {ToastContainer} from 'react-toastify'

const defaultBackendUrl = import.meta.env.DEV
  ? 'http://localhost:4000'
  : '/.netlify/functions/api'
export const backendUrl = (import.meta.env.VITE_BACKEND_URL || defaultBackendUrl).replace(/\/+$/, '')


const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80,
    })
  }, [])

  return (
    <div>
      <ToastContainer />
  
       
      <Hero />
      <Service />
      <MenuDisplay />
      <ReservationForm />
      <Footer/>
    </div>
  )
}

export default App