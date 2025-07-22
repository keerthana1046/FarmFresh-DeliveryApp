// Placeorder.jsx
import React, { useEffect, useState, useContext } from 'react';
import './Placeorder.css';
import { StoreContext } from '../../Context/Context';
import { useNavigate } from 'react-router-dom';

const Placeorder = () => {
  const { carttotal, isLoggedIn } = useContext(StoreContext);
  const navigate = useNavigate();
  const [user, setUser] = useState({});
  const [address, setAddress] = useState({});
  const [editing, setEditing] = useState(false);
  const [phone, setPhone] = useState('');
  const [addrLine, setAddrLine] = useState('');
  const [city, setCity] = useState('');
  const [stateVal, setStateVal] = useState('');
  const [pincode, setPincode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState("cod");

  useEffect(() => {
    if (!isLoggedIn) {
      alert("Please log in first");
      navigate("/");
    }
    const userData = JSON.parse(localStorage.getItem("farmfresh_user"));
    if (userData) {
      setUser(userData);
      const addressData = JSON.parse(localStorage.getItem(`address_${userData.email}`));
      if (addressData) {
        setAddress(addressData);
        setPhone(userData.phone || '');
        setAddrLine(addressData.addressLine || '');
        setCity(addressData.city || '');
        setStateVal(addressData.state || '');
        setPincode(addressData.pincode || '');
      }
    }
  }, []);

  const handleOrder = () => {
    navigate('/ordersuccess');
  };

  const handleSave = () => {
    const updatedAddress = { addressLine: addrLine, city, state: stateVal, pincode };
    const updatedUser = { ...user, phone };
    setAddress(updatedAddress);
    setUser(updatedUser);
    localStorage.setItem("farmfresh_user", JSON.stringify(updatedUser));
    localStorage.setItem(`address_${user.email}`, JSON.stringify(updatedAddress));
    setEditing(false);
  };

  return (
    <div className="placeorder">
      <div className="placeorder-left">
        <h2>Delivery Information</h2>

        {!editing ? (
          <>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {phone}</p>
            <p><strong>Address:</strong> {addrLine}, {city}, {stateVal} - {pincode}</p>
            <button className="btn-edit" onClick={() => setEditing(true)}>Edit</button>
          </>
        ) : (
          <div className="edit-box">
            <input type='text' placeholder='Phone' value={phone} onChange={e => setPhone(e.target.value)} />
            <input type='text' placeholder='Address Line' value={addrLine} onChange={e => setAddrLine(e.target.value)} />
            <input type='text' placeholder='City' value={city} onChange={e => setCity(e.target.value)} />
            <input type='text' placeholder='State' value={stateVal} onChange={e => setStateVal(e.target.value)} />
            <input type='text' placeholder='Pincode' value={pincode} onChange={e => setPincode(e.target.value)} />
            <button className="btn-save" onClick={handleSave}>Save</button>
          </div>
        )}
      </div>

      <div className="placeorder-right">
        <h2>Order Summary</h2>
        <p><strong>Total Amount:</strong> ₹{carttotal()}</p>

        <div className="payment-options">
          <h3>Payment Method</h3>
          <label><input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={(e) => setPaymentMethod(e.target.value)} /> Cash on Delivery</label>
          <label><input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={(e) => setPaymentMethod(e.target.value)} /> UPI</label>
          <label><input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={(e) => setPaymentMethod(e.target.value)} /> Credit/Debit Card</label>
        </div>

        <button className="btn-place" onClick={handleOrder}>Place Order</button>
      </div>
    </div>
  );
};

export default Placeorder;
