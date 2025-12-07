import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios';
import Loader from '../Loader/Loader';
import { cartContext } from "../../context/cartContext";
import { useContext } from "react";
import toast from "react-hot-toast"

export default function ProductDetails() {
  let {id} = useParams(); 
  
  const [details, setDetails] = useState(null);

  const [isLoading, setIsLoading] = useState(true); 
  let {addProductToCart} = useContext(cartContext); 

  async function addProductItem(id){
    let response = await addProductToCart(id)
    console.log('response',response);   
          if(response.data.status=='success'){
            toast.success(response.data.message)
          }
          else{
            toast.error(response.data.message)
          }
  }


  function getProductDetails(){
    setIsLoading(true); 
    axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`) 
    .then( ({data})=>{
      setDetails(data.data);
      setIsLoading(false); 
    } )
    .catch( ()=>{
      setIsLoading(false); 
    } )
  }

  useEffect( ()=>{
    getProductDetails();
  }, [])


  if (isLoading) {
    return (
      <div className="vh-100 d-flex justify-content-center align-items-center">
        <Loader />
      </div>
    );
  }

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        
        <div className='col-md-4'>
          <div className="shadow-sm p-3 rounded-3 mb-3 mb-md-0">
              <img src={details?.imageCover} alt={details?.title} className='w-100 rounded-2' />
          </div>
        </div>

        <div className='col-md-8'>
          <div className="detail-content p-4">
            <h1 className="h3 fw-bold text-dark">{details?.title}</h1>
            <p className="text-muted my-3 lh-lg">{details?.description}</p>
            
            <h6 className="text-main fw-bold mb-4">{details?.category.name}</h6>
            
            <div className="d-flex justify-content-between align-items-center border-top border-bottom py-3 my-4">
              <span className="fs-5 fw-bold">{details?.price} EGP</span>
              <span className="d-flex align-items-center">
                <i className="fas fa-star text-warning me-2"></i>
                <span className="fw-bold">{details?.ratingsAverage}</span>
                <span className="text-muted ms-1 small">({details?.ratingsQuantity} reviews)</span>
              </span>
            </div>

            <button className='btn btn-dark w-100 py-2 fw-bold' onClick= {()=>{addProductItem(details?.id)}}> 
                Add To Cart <i className="fa-solid fa-cart-plus ms-2"></i>
            </button>
          </div>
        </div>

      </div>
    </div>
  ) 
}