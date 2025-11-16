import React from 'react';

export default function NavBar({ user, setUser }) {
  const handleLogout = () => setUser(null);

  return (
    <nav className="navbar navbar-expand-lg navbar-custom">
      <div className="container-fluid">
        <a className="navbar-brand text-white fw-bold" href="/">Insight</a>

        <div className="d-flex align-items-center">
          {user ? (
            <>
              <span className="me-3 text-white">Hello, {user}</span>
              <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <span className="text-white opacity-75"></span>
          )}
        </div>
      </div>
    </nav>
  );
}
