import axios from "axios";
import { useState, useEffect } from "react";
import Loader from './../Loader/Loader';
import { Link } from "react-router-dom";
import styles from './Products.module.css'; 
import { cartContext } from "../../context/cartContext";
import { useContext } from "react";
import toast from "react-hot-toast"

export default function Products() {

  const [product, setProduct] = useState([])
  const [isLoading, setLoading] = useState(true)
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


  function getProducts(){
    axios.get('https://ecommerce.routemisr.com/api/v1/products')
    .then( ({data})=>{
      console.log(data.data)
      setProduct(data.data)
      setLoading(false)
    } )
    .catch( (error)=>{
      console.log('error' , error)
      setLoading(false)
    })
  }

  useEffect( ()=>{
    getProducts();
  } , [])

  return (
    <div className="container py-5">
      
      {!isLoading ? 
        <div className="row g-4"> 
            {product.map((productInfo) => {
              return (
                <div key={productInfo.id} className="col-sm-6 col-md-4 col-lg-3">
                  
                  <div className={`${styles.product} p-3 rounded-3 h-100 cursor-pointer`}>
                    
                    <Link to={`/ProductDetails/${productInfo.id}`} className="text-decoration-none text-dark">
                      
                      <div className={`${styles.imageContainer} rounded-2 mb-3`}>
                        <img 
                          src={productInfo.imageCover} 
                          className="w-100" 
                          alt={productInfo.title} 
                          style={{ aspectRatio: '1 / 1.2', objectFit: 'cover' }} 
                        />
                      </div>

                      <div className="product-info">
                        <span className={`${styles.textMain} font-sm fw-bold`}>
                            {productInfo.category.name}
                        </span>
                        
                        <h3 className="h6 fw-bolder mt-2">
                          {productInfo.title.split(' ').slice(0, 2).join(' ')}
                        </h3>
                        
                        <div className="d-flex justify-content-between align-items-center mt-3">
                          <span className="fw-bold fs-5">{productInfo.price} EGP</span>
                          <span className="d-flex align-items-center">
                              <i className="fas fa-star text-warning me-1"></i>
                              <span className="text-muted">{productInfo.ratingsAverage}</span>
                          </span>
                        </div>
                      </div>

                    </Link>

                    <button 
                      className={`btn btn-dark btn-sm fw-bold ${styles.btncart} w-100 mt-3`}
                      onClick= {()=>{addProductItem(productInfo?.id)}}>Add to Cart
                    </button>

                  </div>

                </div>
              ) 
            })}
        </div> 
        : 
        <div className="vh-100 d-flex justify-content-center align-items-center">
            <Loader />
        </div>
      }
      
    </div>
  )
}