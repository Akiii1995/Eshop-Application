import "./CheckoutProduct.css"



function CheckoutProduct(){
  return(
    
      <div className="checkoutProduct">
        <img src="https://images-na.ssl-images-amazon.com/images/I/71mEsHyzSCL._SL1000_.jpg" alt="" className="checkoutProduct__image" />

        <div className="checkoutProduct__info">
          <div className="checkoutProduct__title">
            <p>Bennett Mystic 15.6 inch Laptop Shoulder Messenger Sling Office Bag, Water Repellent Fabric for Men and Women (Blue)</p>
            <p className="checkoutProduct__price">
              <small>$</small>
              <strong>20</strong>
            </p>
            <div className="checkoutProduct__rating">
              ⭐
            </div>
            <button>Remove From Basket</button>
          </div>
        </div>
      </div>
  )
}

export default CheckoutProduct