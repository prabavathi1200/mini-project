import React from "react";

function Navbar({ user, setUser, darkMode, setDarkMode }) {
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <div className="navbar">
      <h3>E-Library</h3>

      <p>Welcome, {user.name}</p>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Navbar;