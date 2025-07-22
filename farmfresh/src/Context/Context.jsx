import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";

export const StoreContext = createContext(null);

const StoreContextProvider = (props) => {
  const [cartitem, setCartitem] = useState(() => {
  const savedCart = localStorage.getItem("farmfresh_cart");
  return savedCart ? JSON.parse(savedCart) : {};
});

useEffect(() => {
  localStorage.setItem("farmfresh_cart", JSON.stringify(cartitem));
}, [cartitem]);

  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem("farmfresh_user"));
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const addtocart = (itemId) => {
    if (!isLoggedIn) {
      setShowLoginPopup(true); // Trigger login popup if not logged in
      return;
    }

    if (!cartitem[itemId]) {
      setCartitem((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setCartitem((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removefromcart = (itemId) => {
    setCartitem((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };

  const carttotal = () => {
    let totalamount = 0;
    for (const item in cartitem) {
      if (cartitem[item] > 0) {
        let iteminfo = food_list.find((product) => product._id === item);
        totalamount += iteminfo.price * cartitem[item];
      }
    }
    return totalamount;
  };

  const contextValue = {
    food_list,
    cartitem,
    setCartitem,
    addtocart,
    removefromcart,
    carttotal,
    isLoggedIn,
    setIsLoggedIn,
    showLoginPopup,
    setShowLoginPopup,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreContextProvider;
