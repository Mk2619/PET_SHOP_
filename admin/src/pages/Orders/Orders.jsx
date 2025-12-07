import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Orders.css";
import { url } from "../../assets/assets";
import { toast } from "react-toastify";
import noImage from "../../assets/no_image.png"; // Local placeholder

const Orders = () => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    try {
      const response = await axios.get(`${url}/api/order/list`);
      if (response.data?.success && Array.isArray(response.data.orders)) {
        setOrders(response.data.orders.reverse());
      } else {
        console.error("Orders data is not an array:", response.data);
        setOrders([]);
      }
    } catch (error) {
      console.error("Error fetching orders:", error);
      toast.error("Failed to fetch orders");
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const statusHandler = async (event, orderId) => {
    try {
      const response = await axios.post(`${url}/api/order/status`, {
        orderId,
        status: event.target.value,
      });
      if (response.data.success) {
        toast.success("Order status updated");
        fetchAllOrders();
      } else {
        toast.error("Failed to update status");
      }
    } catch (error) {
      console.error("Error updating status:", error);
      toast.error("Error updating status");
    }
  };

  return (
    <div className="order-container">
      <h2>Orders</h2>
      <div className="order-list">
        {orders.map((order) => {
          const totalItems =
            order.items?.reduce((acc, item) => acc + (item.quantity || 1), 0) || 0;
          const addressText = order.address
            ? `${order.address.street}, ${order.address.city}, ${order.address.state}`
            : "No address available";

          return (
            <div className="order-item" key={order._id}>
              {/* 🖼️ Ordered items */}
              <div className="order-item-images">
                {order.items?.map((item, idx) => (
                  <div className="order-food-card" key={idx}>
                    <img
                      src={item.image ? `${url}/images/${item.image}` : noImage}
                      alt={item.name || "Food"}
                      className="order-food-image"
                    />
                    <p className="order-food-name">{item.name || "Item"}</p>
                    <p className="order-food-qty">Qty: {item.quantity || 1}</p>
                  </div>
                ))}
              </div>

              {/* 📦 Order details */}
              <div className="order-item-details">
                <p className="order-item-name">
                  <strong>Order ID:</strong> {order._id}
                </p>
                <p className="order-item-food">
                  {totalItems} item{totalItems !== 1 ? "s" : ""}
                </p>
                <p>Amount: ₹{order.amount}</p>
                <p className="order-item-address">{addressText}</p>
              </div>

              {/* 📅 Date */}
              <div className="order-item-date">
                {new Date(order.date).toLocaleString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </div>

              {/* 🚚 Status */}
              <div className="order-item-status">
                <select
                  value={order.status}
                  onChange={(e) => statusHandler(e, order._id)}
                >
                  <option value="Food Processing">Food Processing</option>
                  <option value="Out for delivery">Out for delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Orders;
