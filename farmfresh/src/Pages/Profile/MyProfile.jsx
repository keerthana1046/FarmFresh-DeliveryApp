import React, { useEffect, useState } from 'react';
import './MyProfile.css';

const MyProfile = () => {
  const [user, setUser] = useState({});
  const [address, setAddress] = useState({
    addressLine: '',
    city: '',
    state: '',
    pincode: ''
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('farmfresh_user'));
    if (userData) {
      setUser(userData);
      const addressData = JSON.parse(localStorage.getItem(`address_${userData.email}`));
      if (addressData) setAddress(addressData);
    }
  }, []);

  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    if (!address.addressLine || !address.city || !address.state || !address.pincode) {
      alert("All fields are required.");
      return;
    }

    localStorage.setItem(`address_${user.email}`, JSON.stringify(address));
    alert("Address saved successfully!");
  };

  return (
    <div className="profile-page">
      <h2>My Profile</h2>
      <div className="profile-section">
        <div>
          <label>Name</label>
          <input type="text" value={user.name || ''} disabled />
        </div>
        <div>
          <label>Email</label>
          <input type="email" value={user.email || ''} disabled />
        </div>
        <div>
          <label>Phone</label>
          <input type="text" value={user.phone || ''} disabled />
        </div>
      </div>

      <h3>Shipping Address</h3>
      <div className="address-section">
        <div>
          <label>Address Line</label>
          <input name="addressLine" value={address.addressLine} onChange={handleChange} />
        </div>
        <div>
          <label>City</label>
          <input name="city" value={address.city} onChange={handleChange} />
        </div>
        <div>
          <label>State</label>
          <input name="state" value={address.state} onChange={handleChange} />
        </div>
        <div>
          <label>Pincode</label>
          <input name="pincode" value={address.pincode} onChange={handleChange} />
        </div>
        <button onClick={handleSave}>Save Address</button>
      </div>
    </div>
  );
};

export default MyProfile;
