import React, { useContext } from 'react';
import { Routes, Route } from 'react-router-dom';
import Nav from './components/Navbar/Nav';
import Home from './Pages/Home/Home';
import Cart from './Pages/Cart/Cart';
import Placeorder from './Pages/Placeorder/Placeorder';
import Footer from './components/Footer/Footer';
import LoginPopup from './components/Login-popup/LoginPopup';
import MyProfile from './Pages/Profile/MyProfile';
import { StoreContext } from './Context/Context';
import OrderSuccess from './Pages/OrderSuccess/OrderSuccess';

const App = () => {
  const { showLoginPopup } = useContext(StoreContext);

  return (
    <>
      {showLoginPopup && <LoginPopup />}

      <div className='app'>
        <Nav />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/cart' element={<Cart />} />
          <Route path='/placeorder' element={<Placeorder />} />
          <Route path='/profile' element={<MyProfile />} />
          <Route path='/ordersuccess' element={<OrderSuccess />} />
        </Routes>
      </div>

      <Footer />
    </>
  );
};

export default App;
