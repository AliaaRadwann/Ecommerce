import React from 'react'
import { useFormik } from 'formik';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function Checkout() {
  
  let { cartId } = useParams();

  let headers = {
    token: localStorage.getItem('userToken')
  }

  async function handleCheckout(shippingAddress) {
    try {
      let response = await axios.post(
        `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
        { shippingAddress: shippingAddress },
        {
          headers: headers,
          params: {
            url: window.location.origin
          }
        }
      );

      console.log('checkout response', response);

      if (response.data.status === 'success') {
        window.location.href = response.data.session.url;
      }

    } catch (error) {
      console.log('error', error);
    }
  }

  let formik = useFormik({
    initialValues: {
      details: '',
      phone: '',
      city: ''
    },
    onSubmit: handleCheckout
  });

  return (
    <div className="container py-5">
      <div className="w-50 mx-auto">
        <h2 className="mb-4">Shipping Address</h2>
        
        <form onSubmit={formik.handleSubmit}>
          
          <div className="mb-3">
            <label htmlFor="details" className="form-label">Detailed Address</label>
            <input 
              type="text" 
              className="form-control" 
              id="details" 
              name="details" 
              value={formik.values.details} 
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="phone" className="form-label">Phone</label>
            <input 
              type="tel" 
              className="form-control" 
              id="phone" 
              name="phone" 
              value={formik.values.phone} 
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}
            />
          </div>

          <div className="mb-3">
            <label htmlFor="city" className="form-label">City</label>
            <input 
              type="text" 
              className="form-control" 
              id="city" 
              name="city" 
              value={formik.values.city} 
              onChange={formik.handleChange} 
              onBlur={formik.handleBlur}
            />
          </div>

          <button type="submit" className="btn btn-dark w-100">Pay Now</button>
        </form>
      </div>
    </div>
  )
}