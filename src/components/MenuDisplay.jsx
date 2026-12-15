import React, { useContext, useState } from "react";
import { MenuContext } from "../context/MenuContext";
import { categoryItem } from "../assets.js";
import { backendUrl } from "../App.jsx";

const MenuDisplay = () => {
  const {products} = useContext(MenuContext)
  const  [category, setCategory] = useState('All')
  const [quantities, setQuantities] = useState({})
  const [orderDetails, setOrderDetails] = useState({name: '', phone: '', note: ''})
  const [orderMessage, setOrderMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const selectedItems = products
    .filter((item) => quantities[item._id] > 0)
    .map((item) => ({name: item.name, quantity: quantities[item._id]}))
  const selectedCount = selectedItems.reduce((total, item) => total + item.quantity, 0)

  const updateQuantity = (productId, amount) => {
    setQuantities((current) => {
      const quantity = Math.min(99, Math.max(0, (current[productId] || 0) + amount))
      if (quantity === 0) {
        const next = {...current}
        delete next[productId]
        return next
      }
      return {...current, [productId]: quantity}
    })
    setOrderMessage('')
  }

  const handleOrderDetailChange = (event) => {
    const {name, value} = event.target
    setOrderDetails((current) => ({...current, [name]: value}))
  }

  const handleOrderSubmit = async (event) => {
    event.preventDefault()
    setOrderMessage('')
    setSubmitting(true)

    try {
      const orderMessage = [
        'Nouvelle commande - EL BISTRO 24',
        `Client: ${orderDetails.name.trim()}`,
        `Téléphone: ${orderDetails.phone.trim()}`,
        '',
        'Commande:',
        ...selectedItems.map((item) => `- ${item.quantity} x ${item.name}`),
        ...(orderDetails.note.trim() ? ['', `Remarque: ${orderDetails.note.trim()}`] : []),
      ].join('\n')
      const whatsappWindow = window.open(
        `https://wa.me/213542608275?text=${encodeURIComponent(orderMessage)}`,
        '_blank',
        'noopener,noreferrer'
      )
      if (!whatsappWindow) {
        window.location.assign(
          `https://wa.me/213542608275?text=${encodeURIComponent(orderMessage)}`
        )
        return
      }
      setOrderMessage('Your WhatsApp chat opened with the order. Press Send in WhatsApp.')

      const response = await fetch(`${backendUrl}/api/orders/create`, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...orderDetails, items: selectedItems}),
      })
      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Could not send your order')
      }

      setOrderMessage('Your WhatsApp chat opened with the order. Press Send in WhatsApp.')

      setQuantities({})
      setOrderDetails({name: '', phone: '', note: ''})
    } catch (error) {
      setOrderMessage(
        error instanceof TypeError
          ? 'Could not reach the order service. Please try again later.'
          : error.message || 'Could not send your order'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div id="menu" className='mx-auto max-w-6xl scroll-mt-20 px-4 py-12 sm:py-16'>
      {/* header */}
      <div data-aos="fade-up" className='text-center mb-6'>
        <h1 className='text-3xl font-bold text-white sm:text-4xl'>Discover Our Menu</h1>
      </div>

      {/*category selection */}
      <div data-aos="fade-up" className='mb-8 flex flex-wrap justify-center gap-2 border-y border-gray-600 py-4 sm:gap-3 sm:py-6 md:gap-5'>
        {categoryItem.map((item, index) => ( 
         <li key={index}
         onClick={()=> setCategory((prev) => prev === item.category_title ? "All" : item.category_title)}
          className={`list-none cursor-pointer rounded-full border-2 px-4 py-2 text-xs font-medium transition-all sm:px-6 sm:py-3 sm:text-sm md:px-8 ${category === item.category_title ? "border-gray-600 bg-amber-500" : "border-gray-600"}`}
         >{item.category_title}</li>
        ))}
          
      </div>
      {/* menu display */}
      <div className='grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2'>
        {products.length > 0 ? (
           products.filter((product)=> category === "All" || category === product.category)  .map((product, index) => (
            <div key={product._id} data-aos="fade-up" data-aos-delay={(index % 4) * 75} className={'flex min-w-0 items-start gap-3 border-b border-gray-700 pb-4 sm:gap-4 ' + (index % 2 === 0 ? 'md:pr-10' : 'md:pl-10')}>
              <img src={product.image} alt={product.name} className='h-24 w-24 shrink-0 rounded-2xl bg-white object-cover shadow-lg sm:h-28 sm:w-28 md:h-32 md:w-32'/>
              <div className='min-w-0 flex-1'>
                <div className='flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between'>
                  <h3 className='break-words text-base font-semibold sm:text-lg'>{product.name}</h3>
                  {product.price != null && (
                    <span className='relative ml-3 shrink-0 text-base font-semibold text-amber-500 sm:text-lg'>
                      <span className="before:content-[''] before:absolute before:w-10 before:border-b before:border-dotted before:border-gray-400 before:-left-12 before:top-1/2 before:-translate-y-1/2">
                      </span>
                      {Number(product.price).toLocaleString('fr-DZ')} دج
                    </span>
                  )}
                </div>
                <p className='mt-2 max-w-md text-sm leading-6 text-gray-400'>{product.description}</p>
                <div className='mt-3'>
                  {quantities[product._id] ? (
                    <div className='flex items-center gap-3' aria-label={`Quantity of ${product.name}`}>
                      <button
                        type='button'
                        aria-label={`Remove one ${product.name}`}
                        onClick={() => updateQuantity(product._id, -1)}
                        className='h-9 w-9 rounded-full border border-gray-500 text-lg hover:border-amber-500 hover:text-amber-500'
                      >
                        −
                      </button>
                      <span className='min-w-5 text-center font-semibold'>{quantities[product._id]}</span>
                      <button
                        type='button'
                        aria-label={`Add one ${product.name}`}
                        onClick={() => updateQuantity(product._id, 1)}
                        disabled={quantities[product._id] >= 99}
                        className='h-9 w-9 rounded-full border border-gray-500 text-lg hover:border-amber-500 hover:text-amber-500 disabled:opacity-40'
                      >
                        +
                      </button>
                    </div>
                  ) : (
                    <button
                      type='button'
                      onClick={() => updateQuantity(product._id, 1)}
                      className='rounded-full border border-amber-500 px-4 py-2 text-sm font-semibold text-amber-500 transition hover:bg-amber-500 hover:text-white'
                    >
                      Add to order
                    </button>
                  )}
                </div>
              </div>
            </div>
           ))
        ) : (
          <p className='text-sm col-span-2 text-gray-500'>Nothing in Menu</p>
        )}
      </div>

      <form onSubmit={handleOrderSubmit} className='mt-12 rounded-2xl border border-gray-700 bg-black/30 p-5 sm:p-8'>
        <div className='mb-6 flex flex-wrap items-end justify-between gap-3'>
          <div>
            <h2 className='text-2xl font-bold text-amber-500'>Order Your Food</h2>
            <p className='mt-1 text-sm text-gray-400'>Choose dishes above, then send your order to the restaurant.</p>
          </div>
          <p className='text-sm text-gray-300'>Selected: {selectedCount}</p>
        </div>

        <div className='mb-6 rounded-xl bg-white/5 p-4'>
          {selectedItems.length > 0 ? (
            <ul className='space-y-2'>
              {selectedItems.map((item) => (
                <li key={item.name} className='flex justify-between gap-4 text-sm'>
                  <span>{item.name}</span>
                  <span className='shrink-0 text-amber-500'>× {item.quantity}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className='text-sm text-gray-400'>No dishes selected yet. Use “Add to order” on a menu item.</p>
          )}
        </div>

        <div className='grid gap-4 sm:grid-cols-2'>
          <div className='grid gap-1.5'>
            <label htmlFor='order-name'>Full name</label>
            <input
              id='order-name'
              name='name'
              value={orderDetails.name}
              onChange={handleOrderDetailChange}
              maxLength={100}
              autoComplete='name'
              required
              className='w-full rounded border border-gray-600 bg-transparent p-3 focus:ring focus:ring-amber-500'
            />
          </div>
          <div className='grid gap-1.5'>
            <label htmlFor='order-phone'>Phone number</label>
            <input
              id='order-phone'
              name='phone'
              type='tel'
              value={orderDetails.phone}
              onChange={handleOrderDetailChange}
              maxLength={30}
              autoComplete='tel'
              required
              className='w-full rounded border border-gray-600 bg-transparent p-3 focus:ring focus:ring-amber-500'
            />
          </div>
          <div className='grid gap-1.5 sm:col-span-2'>
            <label htmlFor='order-note'>Note (optional)</label>
            <textarea
              id='order-note'
              name='note'
              value={orderDetails.note}
              onChange={handleOrderDetailChange}
              maxLength={300}
              rows={3}
              className='w-full resize-y rounded border border-gray-600 bg-transparent p-3 focus:ring focus:ring-amber-500'
            />
          </div>
        </div>

        {orderMessage && <p role='status' className='mt-4 text-center text-sm'>{orderMessage}</p>}
        <button
          type='submit'
          disabled={submitting || selectedItems.length === 0}
          className='mt-5 w-full rounded bg-amber-500 p-3 font-bold text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-50'
        >
          {submitting ? 'Sending order...' : 'Send order'}
        </button>
      </form>
    </div>
  )
}

export default MenuDisplay