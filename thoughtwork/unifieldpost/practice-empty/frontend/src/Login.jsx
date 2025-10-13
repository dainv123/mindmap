import React, { useState } from 'react'

export const Login = ({ signined }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:3000/auth/sign-in', {
        //
      })

      if (!response.ok) throw new Error('Error');

      const r = await response.json();


    } catch (error) {
      //
    } finally {
      //
    }
  }

  return (
    <>
      <div>email: <input type="email" name="email" id="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
      <div>password: <input type="password" name="password" id="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
      <button onClick={handleSubmit}>submit</button>
    </>
  )
}