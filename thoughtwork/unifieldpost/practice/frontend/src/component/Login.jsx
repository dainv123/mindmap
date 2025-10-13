// console.log('Login....')
import React from 'react';
const Login = React.memo(function Login({ setLoginData, loginData, setShowLogin, handleLogin }) {
  console.log('InsideLogin....')
  return (
    <form onSubmit={handleLogin} className="auth-form">
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={loginData.email}
        onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={loginData.password}
        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
        required
      />
      <button type="submit">Login</button>
      <button type="button" onClick={() => setShowLogin(false)}>Cancel</button>
    </form>
  )
})

export default Login;