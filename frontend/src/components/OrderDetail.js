import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await axios.get(`http://localhost:4000/orders/${id}`);
        setOrder(res.data);
      } catch (error) {
        toast.error('Failed to load order details');
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  if (loading) {
    return <div className="text-center my-5">Loading order details...</div>;
  }

  if (!order) {
    return (
      <div className="text-center my-5">
        <p>Order not found.</p>
        <Link to="/" className="btn btn-primary">Back to Dashboard</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h2 className="mb-4">Order Details</h2>
      <div className="card p-4 mb-3">
        <p><strong>Order ID:</strong> {order.orderId}</p>
        <p><strong>Customer Name:</strong> {order.customerName || 'N/A'}</p>
        <p><strong>Order Amount:</strong> ₹{order.orderAmount !== null && order.orderAmount !== undefined ? order.orderAmount.toFixed(2) : '0.00'}</p>
        <p><strong>Order Date:</strong> {order.orderDate ? new Date(order.orderDate).toLocaleString() : 'N/A'}</p>
        <p>
          <strong>Invoice:</strong>{' '}
          {order.invoiceFileUrl ? (
            <a href={order.invoiceFileUrl} target="_blank" rel="noreferrer" className="btn btn-outline-primary btn-sm">
              View / Download PDF
            </a>
          ) : (
            'No invoice available'
          )}
        </p>
      </div>
      <Link to="/" className="btn btn-secondary">Back to Dashboard</Link>
    </div>
  );
}

export default OrderDetail;
