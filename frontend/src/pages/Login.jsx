// src/pages/Login.jsx (Conceptual)
import React, { useState } from 'react';
import api from '../services/api';
import styled from 'styled-components';
// ... rest of the imports

const LoginContainer = styled.div`
  /* Custom CSS */
  padding: 2rem;
  max-width: 400px;
  margin: 50px auto;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.1);
`;

const Login = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post('/auth/login', { email, password });
      
      // Store token and user data
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));

      // Redirect or update app state
      onLoginSuccess(); 
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.');
    }
  };

  return (
    <LoginContainer>
      <h2>HRMS Login</h2>
      <form onSubmit={handleSubmit}>
        {/* Input fields for email and password */}
        {/* ... */}
        <button type="submit">Login</button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </form>
    </LoginContainer>
  );
};
export default Login;