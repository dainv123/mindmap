import React, { lazy, Suspense, useState } from 'react';
import './App.css';
const Login = lazy(() => import('./Login'))

function App() {
  // register
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [repassword, setRepassword] = useState('');
  const [loading, setLoading] = useState(false);

  // dashboard
  const [user, setUser] = useState(null);
  // TODO: Add state management
  // - user (logged in user)
  // - invoices (list of invoices)
  // - loading states
  // - error states

  // TODO: Implement authentication functions
  // - handleRegister(email, name, password)
  // - handleLogin(email, password)
  // - handleLogout()

  // TODO: Implement invoice functions
  // - fetchInvoices(filters)
  // - createInvoice(invoiceData)
  // - updateInvoiceStatus(id, status)

  // TODO: Create UI components
  // 1. Login/Register Form
  // 2. Invoice List with filters
  // 3. Create Invoice Form
  // 4. Invoice Status Update

  return (

    <div className="App">
      <header className="App-header">
        <h1>Practice</h1>
      </header>

      <main>
        {/* TODO: Add your components here */}
        <p>Start building your React application!</p>
        <Suspense fallback={<>Loading</>}>
          <Login></Login>
        </Suspense>
      </main>
    </div >

  );
}

export default App;

