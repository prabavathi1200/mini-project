import React, { useState } from "react";

function Login({ setUser }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("student");

  const handleLogin = () => {
    if (!name) {
      alert("Enter Name");
      return;
    }

    const user = { name, role };
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
  };

  return (
    <div className="box">
      <h2>Login</h2>

      <input
        type="text"
        placeholder="Enter Name"
        onChange={(e) => setName(e.target.value)}
      />

      <select onChange={(e) => setRole(e.target.value)}>
        <option value="student">Student</option>
        <option value="librarian">Librarian</option>
      </select>

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;