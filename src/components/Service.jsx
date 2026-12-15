import React from 'react'
import img1 from '../assets/pasta1.png'
import img2 from '../assets/pizza3.png'
import img3 from '../assets/drink2.png'
import line from '../assets/line.png'

const Service = () => {
  return (
    <div>
      <div className='flex flex-col md:flex-row'>
        {/* first service */}
        <div data-aos="fade-up" className='w-full md:w-1/3'>
          <div className='p-6 sm:p-10 md:p-12 lg:p-16'>
            <img src={line} alt="" className='-mb-2 w-48 mx-auto'/>
            <h2 className='text-amber-300 text-center text-4xl'>breakfast</h2>
            <p className='text-center mt-3'>lorem ipsum dolor sit amet</p>
          </div>
          <div>
            <img src={img1} alt="Pasta dish" className='h-56 w-full object-contain sm:h-64' />
          </div>
        </div>
        {/* second service */}
        <div data-aos="fade-up" data-aos-delay="100" className='w-full md:w-1/3'>
          <div>
           <img src={img3} alt="Cocktail drink" className='mx-auto h-56 w-full object-contain sm:h-64' />
          </div>
          <div className='p-6 sm:p-10 md:p-12 lg:p-16'>
            <img src={line} alt="" className='-mb-2 w-48 mx-auto' />
            <h2 className='text-amber-300 text-center text-4xl'>Drinks</h2>
            <p className='text-center mt-3'>lorem ipsum dolor sit amet</p>
          </div>
        </div>
        {/* third service */}
        <div data-aos="fade-up" data-aos-delay="200" className='w-full md:w-1/3'>
          <div className='p-6 sm:p-10 md:p-12 lg:p-16'>
            <img src={line} alt=""  className='-mb-2 w-48 mx-auto'/>
            <h2 className='text-amber-300 text-center text-4xl'>Appertizers</h2>
            <p className='text-center mt-3'>lorem ipsum dolor sit amet</p>
          </div>
          <div>
            <img src={img2} alt="Pizza" className='h-56 w-full object-contain sm:h-64' />

          </div>
        </div>
      </div>
    </div>
  )
}

export default Service