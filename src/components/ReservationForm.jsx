import React, { useState } from 'react'
import { FaFacebook, FaInstagram, FaTiktok, FaTwitter } from "react-icons/fa";
import { backendUrl } from '../App';

const ReservationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '1',
  })
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (event) => {
    const {name, value} = event.target
    setFormData((current) => ({...current, [name]: value}))
  }

  const timeSlot = () => {
    const slots =[];
    for(let hour = 9; hour < 21; hour++){
      const startHpur = hour % 12 === 0 ? 12 : hour % 12;
      const startPeriod = hour < 12 ? 'AM' : 'PM';
       
      const endHour =(hour + 1) %12 === 0 ? 12 : (hour + 1) % 12;
      const endPeriod = hour + 1 < 12 ? 'AM' : 'PM';

      slots.push(`${startHpur}:00 ${startPeriod} - ${endHour}:00 ${endPeriod}`);
    }
    return slots;
  }
   const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setMessage('')

    try {
      if (!backendUrl) {
        throw new Error('Reservation service is not connected. Please contact the restaurant on WhatsApp.')
      }

      const response = await fetch(backendUrl + '/api/reservations/create', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(formData),
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Could not create reservation')
      }

      setMessage(
        result.whatsappNotification?.sent
          ? 'Reservation created successfully!'
          : 'Reservation saved, but the restaurant WhatsApp notification is not configured.'
      )
      setFormData({
        name: '',
        phone: '',
        date: '',
        time: '',
        guests: '1',
      })
    } catch (error) {
      setMessage(
        error instanceof TypeError
          ? 'Could not reach the reservation server. Please try again later.'
          : error.message || 'Could not create reservation'
      )
    } finally {
      setSubmitting(false)
    }
   }
  return (
    <div id="reservation" className='min-h-screen scroll-mt-20 bg p-4 sm:p-6 md:p-12'>
      <div className='max-w-6xl mx-auto grid md:grid-cols-3'>
        <form data-aos="fade-right" onSubmit={handleSubmit} className='p-4 shadow-md sm:p-8 md:col-span-2'>
          <h2 className='text-xl font-semibold text-amber-500 uppercase tracking-wider'>Online Reservation</h2>
          <h1 className='mb-4 text-2xl font-bold sm:text-3xl'>Dine With Us- <span className='text-amber-500'>Online Reservation</span></h1>
          <div>
            <div  className='grid gap-1.5'>
              <label htmlFor="">Full Name</label>
              <input name="name" value={formData.name} onChange={handleChange} type="text" placeholder='Full Name' required className='w-full p-3 mb-3 border bg focus:ring focus:ring-gray-300'/>
            </div>
          <div className='grid gap-1.5'>
            <div  className='grid gap-1.5'>
              <label htmlFor="">phone Nember</label>
              <input name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder='phone Nember' required className='w-full p-3 mb-3 border bg focus:ring focus:ring-gray-300'/>
            </div>
            <div  className='grid gap-1.5'>
              <label htmlFor="">Reservation Date</label>
              <input name="date" value={formData.date} onChange={handleChange} type="date" required className='w-full p-3 mb-3 border bg focus:ring focus:ring-gray-300'/>
            </div>
            <div  className='grid gap-1.5'>
              <label htmlFor=""> Time of Reservation</label>
              <select name="time" value={formData.time} onChange={handleChange} required className='w-full p-3 mb-3 border bg focus:ring focus:ring-gray-300'>
                <option value="">Select Time</option>
                {
                  timeSlot().map((slot, index) => (
                    <option value={slot} key={index}>{slot} </option>
                  ))
                }
              </select>
            </div>
            </div>
            <div  className='grid gap-1.5'>
              <label htmlFor="Number of Guests">Number of Guests</label>
              <select name="guests" value={formData.guests} onChange={handleChange} className='w-full p-3 mb-3 border bg focus:ring focus:ring-gray-300'>
              {Array.from({ length: 10 }, (_, i) => i + 1).map((i) => (
               <option key={i} value={i}>{i}</option>
                 ))}                 

              </select>

            </div>
            </div>
            {message && <p role="status" className='mt-3 text-center'>{message}</p>}
            <button disabled={submitting} className='w-full p-3 mt-4 bg-amber-500 text-white hover:bg-amber-600 transition font-bold disabled:opacity-60'>
              {submitting ? 'Booking...' : 'Book a Table'}
            </button>
        </form>
        <div id="contact" data-aos="fade-left" className='scroll-mt-20 space-y-8 p-6 text-center text-gray-300 shadow-md sm:space-y-10 sm:p-8'>
          <div>
            <h3 className='text-3xl font-bold'>Address</h3>
            <p> country</p>
          </div>
          <div>
            <p>Call Us</p>
            <a href="https://wa.me/213542608275" target="_blank" rel="noreferrer" className='text-2xl font-bold text-green-500 hover:text-green-400 sm:text-3xl'>
              WhatsApp: 0542 60 82 75
            </a>
          </div>
          <div>
            <h3 className='text-3xl font-bold'>Open Time</h3>
            <p>Mon - Fri: 11:00 AM - 10:00 PM </p>
            <p>Sat - Sun: 09:00 AM - 11:00 PM</p>
          </div>
          <div>
            <h3 className='text-3xl font-bold mb-2'> Stay Connected</h3>
            <div className='flex gap-4 justify-center'>
           <FaFacebook className='text-4xl text-white' />
           <FaTwitter className='text-4xl text-white'/>
           <FaInstagram className='text-4xl text-white'/>
           <FaTiktok className='text-4xl text-white'/>
           </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReservationForm