import React, { useState } from 'react';
import { users } from '../data';
import { motion } from 'framer-motion';

export default function Login({ setUser }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // simulate small delay for loading animation
    await new Promise(res => setTimeout(res, 800));

    if (users[username] && users[username].password === password) {
      setUser(username);
    } else {
      setError('Login Failed! Incorrect Username or Password.');
    }
    setLoading(false);
  };

  return (
    <div className="login-container">
      <motion.div initial={{y:40, opacity:0}} animate={{y:0, opacity:1}} className="login-card">
        <h2 className="text-center">Sign in to Insight Dojo</h2>
        <form onSubmit={handleLogin}>
          <input className="form-control" placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
          <input className="form-control" placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <button className="btn btn-primary w-100 mt-3" type="submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>
        {loading && <div style={{marginTop:14}}><div className="loader" /></div>}
        {error && <p className="error">{error}</p>}
        <div style={{marginTop:12, fontSize:13}} className="text-muted">
        </div>
      </motion.div>
    </div>
  );
}
