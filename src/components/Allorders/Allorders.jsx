import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { jwtDecode } from "jwt-decode";

export default function Allorders() {
  
  const [orders, setOrders] = useState([]);

  function getUserOrders() {
    const token = localStorage.getItem('userToken');
    
    if (token) {
      const { id } = jwtDecode(token); 
      
      axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${id}`)
        .then((res) => {
          console.log(res.data);
          setOrders(res.data); 
        })
        .catch((err) => {
          console.log(err);
        });
    }
  }

  useEffect(() => {
    getUserOrders();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="mb-4 fw-bold">My Orders</h2>
      
      {orders.length > 0 ? (
        orders.map((order) => (
          <div key={order.id} className="card mb-4 border border-1 rounded-3 p-4 shadow-sm">
            
            <div className="d-flex justify-content-between align-items-center mb-3">
              <div>
                  <h5 className="fw-bold">Order ID: <span className="text-muted">#{order.id}</span></h5>
                  <p className="mb-0 text-muted">Payment Method: {order.paymentMethodType}</p>
              </div>
              <div>
                <span className="badge bg-primary fs-6 me-2">{order.totalOrderPrice} EGP</span>
                {order.isPaid ? 
                  <span className="badge bg-success fs-6">Paid</span> : 
                  <span className="badge bg-danger fs-6">Unpaid</span>
                }
              </div>
            </div>

            <div className="row g-2">
              {order.cartItems?.map((item) => (
                <div key={item._id} className="col-md-2 col-sm-3 col-4">
                  <img 
                    src={item.product.imageCover} 
                    className="img-fluid rounded border" 
                    alt={item.product.title} 
                    title={item.product.title}
                  />
                </div>
              ))}
            </div>

          </div>
        ))
      ) : (
        <h3 className="text-center mt-5">No orders found yet.</h3>
      )}
    </div>
  )
}