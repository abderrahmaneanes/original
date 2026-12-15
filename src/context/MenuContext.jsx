import React, { createContext, useEffect, useState } from 'react'
import { product } from '../assets.js'
import { backendUrl } from "../App.jsx";
import axios from 'axios'
import {toast} from "react-toastify";
export const MenuContext = createContext()

const MenuContextProvider = ({ children }) => {
  const [products, setProducts] = useState(product)

  const getProductData = async () => {
    try {
      const response = await axios.get(`${backendUrl}/api/product/list`)
      if (response.data.success) {
        const allowedCategories = new Set(['Tacos', 'Raghif Libanais', 'Burger', 'Supplement'])
        const realBackendProducts = response.data.products.filter((backendProduct) =>
          allowedCategories.has(backendProduct.category)
        )

        if (realBackendProducts.length > 0) {
          const knownNames = new Set(realBackendProducts.map((item) => item.name?.trim().toLowerCase()))
          const localProducts = product.filter(
            (item) => !knownNames.has(item.name?.trim().toLowerCase())
          )
          setProducts([...realBackendProducts, ...localProducts])
        } else {
          setProducts(product)
        }
      } else {
        toast.error(response.data.message)
      }
    } catch (error) {
      
    }
    
  }
  useEffect(()=> {
    getProductData()
  },[])
  return (
    <MenuContext.Provider value={{ products }}>
      {children}
    </MenuContext.Provider>
  )
}

export default MenuContextProvider