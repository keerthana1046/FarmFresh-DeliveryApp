import React, { useContext } from 'react';
import './Cart.css';
import { StoreContext } from '../../Context/Context';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartitem, food_list, removefromcart, carttotal, setCartitem } = useContext(StoreContext);
  const navigate = useNavigate();

  const handleDeleteItem = (id) => {
    const updatedCart = { ...cartitem };
    delete updatedCart[id];
    setCartitem(updatedCart);
  };

  const handleProceed = () => {
    if (carttotal() === 0) {
      alert("Cart is empty!");
      return;
    }
    navigate('/placeorder');
  };

  return (
    <div className='cart'>
      <div className="cart-container">
        <div className="carttitle">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
          <p>Delete</p>
        </div>
        <hr />

        {food_list.map((item) => {
          if (cartitem[item._id] > 0) {
            return (
              <div key={item._id}>
                <div className="carttitle cartitems">
                  <img src={item.image} alt={item.name} />
                  <p>{item.name}</p>
                  <p>Rs.{item.price}</p>
                  <p>{cartitem[item._id]}</p>
                  <p>Rs.{item.price * cartitem[item._id]}</p>
                  <p className='cross' onClick={() => removefromcart(item._id)}>x</p>
                  <span className="delete-emoji" onClick={() => handleDeleteItem(item._id)}>🗑️</span>
                </div>
                <hr />
              </div>
            );
          }
          return null;
        })}
      </div>

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-details">
              <p>Sub Total</p>
              <p>Rs.{carttotal()}</p>
            </div>
            <hr />
            <div className="cart-details">
              <p>Delivery Fee</p>
              <p>Free Delivery</p>
            </div>
            <hr />
            <div className="cart-details">
              <p><b>Total</b></p>
              <p>Rs.{carttotal()}</p>
            </div>
          </div>
          <button onClick={handleProceed}>Proceed</button>
        </div>

        <div className="cart-code">
          <div>
            <p>If you have a promo code, enter it here</p>
            <div className="code-input">
              <input type='text' placeholder='Promo code' />
              <button>Submit</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
