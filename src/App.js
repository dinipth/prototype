import React, { useState } from 'react';
import Login from './components/Login';
import Profile from './components/Profile';
import NavBar from './components/NavBar';

export default function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="app-root">
      <img className="bg" src={process.env.PUBLIC_URL + "/bg.svg"} alt="background" />

      <NavBar user={user} setUser={setUser} />
      {!user ? <Login setUser={setUser} /> : <Profile username={user} />}
    </div>
  );
}
