import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

function Dashboard() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:4000/orders')
      .then(res => setOrders(res.data))
      .catch(() => toast.error('Failed to load orders'));
  }, []);

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Orders Dashboard</h2>
        <Link to="/create" className="btn btn-primary">➕ Create Order</Link>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered table-hover">
          <thead className="table-dark">
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Invoice</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr><td colSpan="5" className="text-center">No orders found.</td></tr>
            ) : (
              orders.map(order => (
                <tr key={order.orderId}>
                  <td>
                    <Link to={`/orders/${order.orderId}`}>{order.orderId}</Link>
                  </td>
                  <td>{order.customerName || 'N/A'}</td>
                  <td>
                    ₹{order.orderAmount !== null && order.orderAmount !== undefined
                      ? order.orderAmount.toFixed(2)
                      : '0.00'}
                  </td>
                  <td>{order.orderDate ? new Date(order.orderDate).toLocaleDateString() : 'N/A'}</td>
                  <td>
                    {order.invoiceFileUrl ? (
                      <a href={order.invoiceFileUrl} target="_blank" rel="noreferrer">View PDF</a>
                    ) : (
                      'No invoice'
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Dashboard;
