import React, { useState } from 'react';

const LoginForm = ({ onLogin, onToggleSignup }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please enter both username and password');
      return;
    }
    setError('');
    onLogin();
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
      <form 
        onSubmit={handleSubmit}
        style={{ border: '1px solid #ccc', padding: '2rem', borderRadius: '8px', background: '#f9f9f9', display: 'flex', flexDirection: 'column', gap: '1rem', minWidth: '300px' }}
      >
        <h2 style={{ margin: 0 }}>Login</h2>
        {error && <p style={{ color: 'red', margin: 0, fontSize: '0.8rem' }}>{error}</p>}
        <div>
          <label>Username: </label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            style={{ width: '100%' }} 
          />
        </div>
        <div>
          <label>Password: </label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            style={{ width: '100%' }} 
          />
        </div>
        <button type="submit" style={{ padding: '0.5rem', cursor: 'pointer' }}>Login</button>
        <p style={{ margin: 0, fontSize: '0.9rem' }}>
          Don't have an account? <a href="#" onClick={(e) => { e.preventDefault(); onToggleSignup(); }}>Signup</a>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
