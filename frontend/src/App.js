import React from 'react';
import { Routes, Route,Link } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import CreateOrder from './components/CreateOrder';
import OrderDetail from './components/OrderDetail';
import { ToastContainer } from 'react-toastify';
function App() {
  return (
    <main>
      <section>
      {/* Navigation Bar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <Link to="/" className="navbar-brand">Order Manager</Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" />
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link to="/" className="nav-link">Dashboard</Link>
              </li>
              <li className="nav-item">
                <Link to="/create" className="nav-link">Create Order</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </section>
    
      {/* Main Page Content */}
      <div className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create" element={<CreateOrder />} />
          <Route path="/orders/:id" element={<OrderDetail />} />
        </Routes>
      </div>

      {/* Toast Notification */}
      <ToastContainer position="top-right" autoClose={3000} />
    </main>
  );
}

export default App;
