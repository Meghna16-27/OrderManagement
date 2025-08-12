import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

function CreateOrder() {
  const [customerName, setCustomerName] = useState('');
  const [orderAmount, setOrderAmount] = useState('');
  const [invoice, setInvoice] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!customerName || !orderAmount || !invoice) {
      toast.error('Please fill in all fields and upload a PDF.');
      return;
    }

    const formData = new FormData();
    formData.append('customerName', customerName);
    formData.append('orderAmount', orderAmount);
    formData.append('invoice', invoice); // field name must match backend (Multer expects "invoice")

    try {
      await axios.post('http://localhost:4000/orders', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      toast.success('Order created successfully!');
      navigate('/');
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error('Failed to create order');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Create New Order</h2>
      <form onSubmit={handleSubmit} encType="multipart/form-data">
        <div className="mb-3">
          <label className="form-label">Customer Name</label>
          <input
            type="text"
            className="form-control"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter customer name"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Order Amount</label>
          <input
            type="number"
            className="form-control"
            value={orderAmount}
            onChange={(e) => setOrderAmount(e.target.value)}
            placeholder="Enter order amount"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Upload Invoice (PDF)</label>
          <input
            type="file"
            className="form-control"
            accept="application/pdf"
            onChange={(e) => setInvoice(e.target.files[0])}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary me-2">Create Order</button>
        <Link to="/" className="btn btn-secondary">← Back to Dashboard</Link>
      </form>
    </div>
  );
}

export default CreateOrder;
