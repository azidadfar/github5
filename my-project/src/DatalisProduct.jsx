import React from 'react'
import { useState,useEffect } from 'react'
import{useParams} from 'react-router-dom'
import './index.css'

function DatalisProduct() {
       
    const{id}=useParams()
    const[product,SetProduct]=useState(null)
    const[loading,SetLoading]=useState(true)

    useEffect(()=>{
        fetch(`https://fakestoreapi.com/products/${id}`)
        .then((response)=>response.json())
         .then((data)=>{
            SetProduct(data)
            SetLoading(false)
         })
         .catch((error)=>console.error("error network!",error))
    },[id])
    if(loading) return <div className='loading'>loading...</div>
    if(!product) return <div className='loading'>not product.....</div>
    

  return (
   <div className='product-detail'>
    <h2>{product.title}</h2>
    <img src={product.image} alt={product.title}/>
    <p className='price'>Price :${product.price}</p>
    <p>{product.description}</p>
   </div>
  )
}

export default DatalisProduct
