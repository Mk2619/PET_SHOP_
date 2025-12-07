import React, { useEffect, useContext, useState } from 'react';
import axios from 'axios';
import './MyOrders.css';
import { StoreContext } from '../../Context/StoreContext'; 
import parcel_icon from '../../assets/bagy_icon.png'; 

const MyOrders = () => {
  const { url, token } = useContext(StoreContext);
  const [orders, setOrders] = useState([]);

  // Fetch orders from backend
  const fetchOrders = async () => {
    try {
      const response = await axios.post(
        `${url}/api/order/userorders`,
        {}, // body can be empty; backend extracts userId from token
        { headers: { token } }
      );

      if (response.data.success) {
        setOrders(response.data.data);
      } else {
        console.warn("No orders found");
        setOrders([]);
      }
      console.log("Orders fetched:", response.data.data);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    if (token) fetchOrders();
  }, [token]);

  return (
    <div className='my-orders'>
      <h2>My Orders</h2>
      <div className="container">
        {orders.length === 0 && <p>No orders found.</p>}
        {orders.map((order, index) => (
          <div key={index} className='my-orders-order'>
            <img src={parcel_icon} alt="Parcel Icon" />
            <p>
              {order.items.length > 0
                ? order.items.map((item, idx) => `${item.name} x ${item.quantity}`).join(", ")
                : "No items in this order"}
            </p>
            <p>₹{order.amount}.00</p>
            <p>Items: {order.items.length}</p>
            <p>
              <span style={{ color: order.status === "Delivered" ? "green" : "#FFA500" }}>
                &#x25cf;
              </span>{" "}
              <b>{order.status}</b>
            </p>
            <button>Track Order</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
