

 
import React, { useState, useEffect } from "react";
import Login from "./components/Login";
import Navbar from "./components/Navbar";
import BookList from "./components/BookList";
import "./App.css";

function App() {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setUser(storedUser);
  }, []);

  return (
    <div className={darkMode ? "dark" : "light"}>
      {!user ? (
        <Login setUser={setUser} />
      ) : (
        <>
          <Navbar
            user={user}
            setUser={setUser}
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />
          <BookList user={user} />
        </>
      )}
    </div>
  );
}

export default App;

