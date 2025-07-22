import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <div className='header'>
      <div className='header-content'>
        <h2>Order Freshness at Your Fingertips</h2>
        <p>
          Discover the taste of nature with FarmFresh — where every fruit is handpicked, every veggie is farm-sourced, and every sip is pure refreshment. Enjoy quick delivery, trusted quality, and the goodness of health, all in one place.
        </p>
        <br />
           <a href='#food-items'><button>Explore Menu</button></a>
      </div>
    </div>
  );
};

export default Header;
