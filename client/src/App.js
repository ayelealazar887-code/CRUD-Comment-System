import "./App.css";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import { authContext } from "./helper/authContext";
import Home from "./pages/Home";
import CreatePost from "./pages/CreatePost";
import Posts from "./pages/Posts";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [authState, setAuth] = useState(false);

  useEffect(() => { 

    if(sessionStorage.getItem("accessToken")) { setAuth(true) }
   },[])

  return (
    <authContext.Provider value={{ authState, setAuth }}>
      <Router>
        <div className="app">
          {/* NAVBAR */}
          <nav className="navbar">
            <h2 className="logo">CRUD App</h2>

            <div className="nav-links">
              <Link to="/">Home</Link>
              <Link to="/createpost">Create Post</Link>
              {!authState && (
                <>
                  <Link to="/login">Login</Link>
                  <Link to="/registeration">Register</Link>
                </>
              )}
            </div>
          </nav>

          {/* ROUTES */}
          <div className="page-container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/createpost" element={<CreatePost />} />
              <Route path="/post/:id" element={<Posts />} />
              <Route path="/login" element={<Login />} />
              <Route path="/registeration" element={<Register />} />
            </Routes>
          </div>
        </div>
      </Router>
    </authContext.Provider>
  );
}

export default App;
