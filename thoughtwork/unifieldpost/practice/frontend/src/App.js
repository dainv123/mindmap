import React, { useState, useEffect, Suspense, lazy, useCallback } from 'react';
import axios from 'axios';
import './App.css';
import { useUser } from './context/userContext';
// import Login from './component/Login';
const Login = lazy(() => import('./component/Login'))

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3000';

function App() {
  const { user, setUser } = useUser();
  // const [user, setUser] = useState(null);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showCreateInvoice, setShowCreateInvoice] = useState(false);
  const [count, setCount] = useState(0);

  // Login form state
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({
    email: '',
    name: '',
    password: '',
    role: 'user'
  });
  const [invoiceData, setInvoiceData] = useState({
    customer: '',
    currency: 'EUR',
    items: [{ description: '', quantity: 1, unitPrice: 0 }]
  });

  // Check if user is logged in
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      // In real app, verify token with backend
      setUser({ email: 'demo@example.com', name: 'Demo User', role: 'user' });

      fetchInvoices();
    }
  }, []);

  const fetchInvoices = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE}/invoices`);
      setInvoices(response.data.data || []);
    } catch (err) {
      setError('Failed to fetch invoices');
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = useCallback(async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${API_BASE}/auth/login`, loginData);
      localStorage.setItem('token', response.data.token);
      setUser(response.data.user);
      setShowLogin(false);
      setError(null);
      fetchInvoices();
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loginData]);

  const setLoginDataCallback = useCallback((data) => {
    setLoginData(data);
  }, []);

  const setShowLoginCallback = useCallback((show) => {
    setShowLogin(show);
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE}/auth/register`, registerData);
      setError(null);
      setShowRegister(false);
      // Auto login after register
      setLoginData({ email: registerData.email, password: registerData.password });
      handleLogin(e);
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  const handleCreateInvoice = async (e) => {
    e.preventDefault();
    try {
      const idempotencyKey = `invoice-${Date.now()}`;
      const response = await axios.post(`${API_BASE}/invoices`, invoiceData, {
        headers: {
          'Idempotency-Key': idempotencyKey
        }
      });
      setInvoices([...invoices, response.data]);
      setShowCreateInvoice(false);
      setInvoiceData({
        customer: '',
        currency: 'EUR',
        items: [{ description: '', quantity: 1, unitPrice: 0 }]
      });
      setError(null);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create invoice');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setInvoices([]);
  };

  const addInvoiceItem = () => {
    setInvoiceData({
      ...invoiceData,
      items: [...invoiceData.items, { description: '', quantity: 1, unitPrice: 0 }]
    });
  };

  const updateInvoiceItem = (index, field, value) => {
    const newItems = [...invoiceData.items];
    newItems[index][field] = value;
    setInvoiceData({ ...invoiceData, items: newItems });
  };

  const removeInvoiceItem = (index) => {
    if (invoiceData.items.length > 1) {
      const newItems = invoiceData.items.filter((_, i) => i !== index);
      setInvoiceData({ ...invoiceData, items: newItems });
    }
  };

  if (!user) {
    return (
      <div className="app">
        <header className="app-header">
          <h1>Practice</h1>
          {count}
          <p onClick={() => setCount(prev => prev + 1)}>Invoice Management System</p>
        </header>

        <div className="auth-container">
          {!showLogin && !showRegister && (
            <div className="auth-buttons">
              <button onClick={() => setShowLogin(true)}>Login</button>
              <button onClick={() => setShowRegister(true)}>Register</button>
            </div>
          )}

          {!showLogin && (
            <Suspense fallback={(<>Loading...</>)}>
              <Login
                handleLogin={handleLogin}
                setLoginData={setLoginData}
                loginData={loginData}
                setShowLogin={setShowLogin}
              />
            </Suspense>
            // <form onSubmit={handleLogin} className="auth-form">
            //   <h2>Login</h2>
            //   <input
            //     type="email"
            //     placeholder="Email"
            //     value={loginData.email}
            //     onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
            //     required
            //   />
            //   <input
            //     type="password"
            //     placeholder="Password"
            //     value={loginData.password}
            //     onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            //     required
            //   />
            //   <button type="submit">Login</button>
            //   <button type="button" onClick={() => setShowLogin(false)}>Cancel</button>
            // </form>
          )}

          {showRegister && (
            <form onSubmit={handleRegister} className="auth-form">
              <h2>Register</h2>
              <input
                type="text"
                placeholder="Name"
                value={registerData.name}
                onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                required
              />
              <select
                value={registerData.role}
                onChange={(e) => setRegisterData({ ...registerData, role: e.target.value })}
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
              <button type="submit">Register</button>
              <button type="button" onClick={() => setShowRegister(false)}>Cancel</button>
            </form>
          )}

          {error && <div className="error">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Practice</h1>
        <div className="user-info">
          <span>Welcome, {user.name} ({user.role})</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main className="main-content">
        <div className="actions">
          <button onClick={() => setShowCreateInvoice(true)}>Create Invoice</button>
          <button onClick={fetchInvoices}>Refresh</button>
        </div>

        {showCreateInvoice && (
          <div className="modal">
            <div className="modal-content">
              <h2>Create Invoice</h2>
              <form onSubmit={handleCreateInvoice}>
                <div>
                  <label>Customer:</label>
                  <input
                    type="text"
                    value={invoiceData.customer}
                    onChange={(e) => setInvoiceData({ ...invoiceData, customer: e.target.value })}
                    required
                  />
                </div>

                <div>
                  <label>Currency:</label>
                  <select
                    value={invoiceData.currency}
                    onChange={(e) => setInvoiceData({ ...invoiceData, currency: e.target.value })}
                  >
                    <option value="EUR">EUR</option>
                    <option value="USD">USD</option>
                    <option value="GBP">GBP</option>
                  </select>
                </div>

                <div>
                  <label>Items:</label>
                  {invoiceData.items.map((item, index) => (
                    <div key={index} className="invoice-item">
                      <input
                        type="text"
                        placeholder="Description"
                        value={item.description}
                        onChange={(e) => updateInvoiceItem(index, 'description', e.target.value)}
                        required
                      />
                      <input
                        type="number"
                        placeholder="Quantity"
                        value={item.quantity}
                        onChange={(e) => updateInvoiceItem(index, 'quantity', parseFloat(e.target.value))}
                        min="0.01"
                        step="0.01"
                        required
                      />
                      <input
                        type="number"
                        placeholder="Unit Price"
                        value={item.unitPrice}
                        onChange={(e) => updateInvoiceItem(index, 'unitPrice', parseFloat(e.target.value))}
                        min="0.01"
                        step="0.01"
                        required
                      />
                      {invoiceData.items.length > 1 && (
                        <button type="button" onClick={() => removeInvoiceItem(index)}>Remove</button>
                      )}
                    </div>
                  ))}
                  <button type="button" onClick={addInvoiceItem}>Add Item</button>
                </div>

                <div className="form-actions">
                  <button type="submit">Create Invoice</button>
                  <button type="button" onClick={() => setShowCreateInvoice(false)}>Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}

        <div className="invoices-section">
          <h2>Invoices</h2>
          {loading && <div>Loading...</div>}
          {error && <div className="error">{error}</div>}

          {invoices.length === 0 && !loading ? (
            <p>No invoices found. Create your first invoice!</p>
          ) : (
            <div className="invoices-list">
              {invoices.map((invoice) => (
                <div key={invoice.id} className="invoice-card">
                  <h3>Invoice #{invoice.id}</h3>
                  <p><strong>Customer:</strong> {invoice.customer}</p>
                  <p><strong>Total:</strong> {invoice.total} {invoice.currency}</p>
                  <p><strong>Status:</strong> {invoice.status}</p>
                  <p><strong>Created:</strong> {new Date(invoice.createdAt).toLocaleDateString()}</p>
                  <div className="invoice-items">
                    <h4>Items:</h4>
                    {invoice.items.map((item, index) => (
                      <div key={index} className="invoice-item-display">
                        <span>{item.description}</span>
                        <span>Qty: {item.quantity}</span>
                        <span>Price: {item.unitPrice}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;