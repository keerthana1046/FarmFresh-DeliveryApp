import React, { useContext } from 'react';
import './Fooditems.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../Context/Context';

const Fooditems = ({ id, name, price, description, image }) => {
  const {
    cartitem,
    addtocart,
    removefromcart
  } = useContext(StoreContext);

  return (
    <div className='food-container'>
      <div className="img-container">
        <div className="image-wrapper">
          <img className='img' src={image} alt={name} />
        </div>

        {!cartitem[id] ? (
          <img
            className='add'
            onClick={() => addtocart(id)} // If not logged in, will trigger login popup
            src={assets.add_icon_white}
            alt="add"
          />
        ) : (
          <div className='item-counter'>
            <img
              onClick={() => removefromcart(id)}
              src={assets.remove_icon_red}
              alt="remove"
            />
            <p>{cartitem[id]}</p>
            <img
              onClick={() => addtocart(id)}
              src={assets.add_icon_green}
              alt="add"
            />
          </div>
        )}
      </div>

      <div className="info-container">
        <div className="rating">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="rating" />
        </div>
        <p className='para'>{description}</p>
        <p className='cost'>Rs.{price}</p>
      </div>
    </div>
  );
};

export default Fooditems;
