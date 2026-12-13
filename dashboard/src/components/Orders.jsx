import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Orders = () => {

  const [allOrders, setAllOrders] = useState([]);

useEffect(() => {
    axios.get("https://zerodha-clone-3-si1w.onrender.com/allOrders", {
        withCredentials: true
    }).then((res) => {
        setAllOrders(res.data);
    });
}, []);

  return (
    <div className="orders">
      {allOrders.length === 0 ? (
  <div className="no-orders">
    <p>You haven't placed any orders today</p>

    <Link to={"/"} className="btn">
      Get started
    </Link>
  </div>
) : (
  <div className="order-table">
    <table>
      <thead>
        <tr>
          <th>Instrument</th>
          <th>Price</th>
          <th>Percent</th>
          <th>Direction</th>
        </tr>
      </thead>

      <tbody>
        {allOrders.map((order, index) => (
          <tr key={index}>
            <td>{order.name}</td>
            <td>{order.price}</td>
            <td>{order.percent}</td>
            <td>{order.isDown ? "Down" : "Up"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)}
    </div>
  );
};

export default Orders;
