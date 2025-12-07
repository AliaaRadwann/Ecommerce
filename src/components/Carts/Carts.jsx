import React from 'react'
import { useState , useContext , useEffect} from 'react';
import { cartContext } from '../../context/cartContext';
import { Link } from 'react-router-dom'; 

export default function Carts() {

  let [product,setProduct] = useState(null)
  let [cartId, setCartId] = useState(null) 
  let {getProductToCart , deleteProductFromCart , updateProductInCart} = useContext(cartContext)

  async function getProduct() {
    let {data} = await getProductToCart();    
    console.log(data.data)    
    setProduct(data?.data)
    setCartId(data?.data._id) 
  }

  async function deleteProduct(id) {
    console.log(id)
    let response = await deleteProductFromCart(id);   //response.data.data.products
    setProduct(response.data.data)
  }

  async function updateProduct(Id,count){
    let response = await updateProductInCart(Id,count);
    console.log('response' , response?.data?.data);
    setProduct(response?.data?.data)
  }


  useEffect( ()=>{
    getProduct()
  } , [] )

    return (
    <>

  <section className="h-100">
  <div className="container h-100 py-5">
    <div className="row d-flex justify-content-center align-items-center h-100">
      <div className="col-10">   
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h3 className="fw-normal mb-0">Shopping Cart</h3>
          <div>
            <p className="mb-0"><span className="text-muted">Sort by:</span> <a href="#!" className="text-body">price <i className="fas fa-angle-down mt-1" /></a></p>
          </div>
        </div>

        { product?.products?.map( (item)=>{
          return <div key={item._id} className="card rounded-3 mb-4">
          <div className="card-body p-4">
            <div className="row d-flex justify-content-between align-items-center">

              <div className="col-md-2 col-lg-2 col-xl-2">
                <img src={item?.product?.imageCover} className="img-fluid rounded-3" alt={item?.product?.title} />
              </div>

              <div className="col-md-3 col-lg-3 col-xl-3">
                <p className="lead fw-normal mb-2">{item?.product?.title}</p>
                <p><span className="text-muted">Size: </span>M <span className="text-muted">Color: </span>Grey</p>
              </div>

              <div className="col-md-3 col-lg-3 col-xl-2 d-flex">
                <button onClick={() => updateProduct(item.product.id, item.count - 1)} className="btn btn-link px-2">
                  <i className="fas fa-minus" />
                </button>
                <input id="form1" min={0} name="quantity" value={item?.count} type="text" className="form-control form-control-sm text-center" />
                <button onClick={() => updateProduct(item.product.id, item.count + 1)} className="btn btn-link px-2">
                  <i className="fas fa-plus" />
                </button>
              </div>

              <div className="col-md-3 col-lg-2 col-xl-2 offset-lg-1">
                <h5 className="mb-0">{item?.price} EGP </h5>
              </div>

              <div className="col-md-1 col-lg-1 col-xl-1 text-end">
                <a href="#!" className="text-danger" onClick={ ()=>{deleteProduct(item?.product?.id)} } ><i className="fas fa-trash fa-lg" /></a>
              </div>
            </div>
          </div>
        </div>
        } )
                
        }

        <div className="card mb-4">
          <div className="card-body p-4 d-flex flex-row">
            <div data-mdb-input-init className="form-outline flex-fill">
              <input type="text" id="form1" className="form-control form-control-lg" />
              <label className="form-label" htmlFor="form1">Discound code</label>
            </div>
            <button type="button" data-mdb-button-init data-mdb-ripple-init className="btn btn-outline-warning btn-lg ms-3">Apply</button>
          </div>
        </div>

        <div className="card">
          <div className="card-body">
            <Link to={`/checkout/${cartId}`} className="btn btn-warning btn-block btn-lg w-100">
                Proceed to Pay
            </Link>
          </div>
        </div>

      </div>
    </div>
  </div>
</section>

    </>
  )

}