import React, { useContext, useEffect, useState } from 'react';
import './PlaceOrder.css';
import { StoreContext } from '../../Context/StoreContext';
import { assets } from '../../assets/assets';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';

const PlaceOrder = () => {
  const {
    getTotalCartAmount,
    token,
    cartItems,
    url,
    clearCart,
    currency,
    deliveryCharge
  } = useContext(StoreContext);

  const [payment, setPayment] = useState("cod");
  const [data, setData] = useState({
    firstName: "", lastName: "", email: "", street: "", city: "", state: "",
    zipcode: "", country: "", phone: ""
  });

  const navigate = useNavigate();

  const onChangeHandler = (event) => {
    const { name, value } = event.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);
    return () => document.body.removeChild(script);
  }, []);

  const placeOrder = async (e) => {
    e.preventDefault();

    // ✅ Prepare items correctly
    const orderItems = Object.values(cartItems).map(item => ({
      name: item.food_name,
      quantity: item.quantity,
      price: item.food_price
    }));

    if(orderItems.length === 0) {
      toast.error("Cart is empty!");
      return;
    }

    const orderData = {
      address: data,
      items: orderItems,
      amount: getTotalCartAmount() + deliveryCharge
    };

    try {
      if (payment === "cod") {
        const response = await axios.post(`${url}/api/order/placecod`, orderData, { headers: { token } });
        if (response.data.success) {
          toast.success(response.data.message);
          clearCart();
          navigate("/myorders");
        } else {
          toast.error("Something went wrong with COD");
        }
      } else {
        const response = await axios.post(`${url}/api/order/place`, orderData, { headers: { token } });
        if (response.data.success) {
          const { order, orderId } = response.data;

          const options = {
            key: "rzp_test_RQSFFL9MffIG0H",
            amount: order.amount,
            currency: order.currency,
            name: "PET & CO",
            description: "Food Order Payment",
            order_id: order.id,
            handler: async function (res) {
              try {
                const verifyRes = await axios.post(`${url}/api/order/verify`, {
                  razorpay_order_id: res.razorpay_order_id,
                  razorpay_payment_id: res.razorpay_payment_id,
                  razorpay_signature: res.razorpay_signature,
                  orderId
                }, { headers: { token } });

                if (verifyRes.data.success) {
                  toast.success("Payment Successful!");
                  clearCart();
                  navigate("/myorders");
                } else {
                  toast.error("Payment Verification Failed!");
                }
              } catch (err) {
                console.error(err);
                toast.error("Payment verification error");
              }
            },
            prefill: {
              name: `${data.firstName} ${data.lastName}`,
              email: data.email,
              contact: data.phone
            },
            theme: { color: "#3399cc" }
          };

          const rzp = new window.Razorpay(options);
          rzp.open();
        } else {
          toast.error("Error creating Razorpay order");
        }
      }
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong");
    }
  };

  useEffect(() => {
    if (!token) {
      toast.error("Sign in first to place an order");
      navigate('/cart');
    } else if (getTotalCartAmount() === 0) {
      navigate('/cart');
    }
  }, [token]);

  return (
    <form onSubmit={placeOrder} className='place-order'>
      {/* Delivery Info Left */}
      <div className="place-order-left">
        <p className='title'>Delivery Information</p>
        <div className="multi-field">
          <input type="text" name='firstName' onChange={onChangeHandler} value={data.firstName} placeholder='First name' required />
          <input type="text" name='lastName' onChange={onChangeHandler} value={data.lastName} placeholder='Last name' required />
        </div>
        <input type="email" name='email' onChange={onChangeHandler} value={data.email} placeholder='Email address' required />
        <input type="text" name='street' onChange={onChangeHandler} value={data.street} placeholder='Street' required />
        <div className="multi-field">
          <input type="text" name='city' onChange={onChangeHandler} value={data.city} placeholder='City' required />
          <input type="text" name='state' onChange={onChangeHandler} value={data.state} placeholder='State' required />
        </div>
        <div className="multi-field">
          <input type="text" name='zipcode' onChange={onChangeHandler} value={data.zipcode} placeholder='Zip code' required />
          <input type="text" name='country' onChange={onChangeHandler} value={data.country} placeholder='Country' required />
        </div>
        <input type="text" name='phone' onChange={onChangeHandler} value={data.phone} placeholder='Phone' required />
      </div>

      {/* Right - Cart & Payment */}
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details"><p>Subtotal</p><p>{currency}{getTotalCartAmount()}</p></div>
            <hr />
            <div className="cart-total-details"><p>Delivery Fee</p><p>{currency}{getTotalCartAmount() === 0 ? 0 : deliveryCharge}</p></div>
            <hr />
            <div className="cart-total-details"><b>Total</b><b>{currency}{getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + deliveryCharge}</b></div>
          </div>
        </div>

        <div className="payment">
          <h2>Payment Method</h2>
          <div onClick={() => setPayment("cod")} className={`payment-option ${payment === "cod" ? 'selected' : ''}`}>
            <img src={payment === "cod" ? assets.checked : assets.un_checked} alt="" />
            <p>COD ( Cash on delivery )</p>
          </div>
          <div onClick={() => setPayment("razorpay")} className={`payment-option ${payment === "razorpay" ? 'selected' : ''}`}>
            <img src={payment === "razorpay" ? assets.checked : assets.un_checked} alt="" />
            <p>Order Now/UPI</p>
          </div>
        </div>

        <button type='submit' className='place-order-submit'>PROCEED TO PAYMENT</button>
      </div>
    </form>
  );
};

export default PlaceOrder;
