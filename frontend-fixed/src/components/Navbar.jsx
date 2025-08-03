import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <nav>
      <Link to="/">Home</Link> |{" "}
      <Link to="/search">Search</Link> |{" "}
      {token ? (
        <>
          <Link to="/add">Add Recipe</Link> |{" "}
          <button onClick={logout}>Logout</button>
        </>
      ) : (
        <Link to="/auth">Sign In / Sign Up</Link>
      )}
    </nav>
  );
}

export default Navbar;
