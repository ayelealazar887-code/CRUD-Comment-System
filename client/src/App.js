import './App.css';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import Posts from './pages/Posts';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  
  return (
    <Router>
      <div className="app">

        {/* NAVBAR */}
        <nav className="navbar">
          <h2 className="logo">CRUD App</h2>

          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/createpost">Create Post</Link>
             <Link to="/login">Login</Link>
              <Link to="/registeration">Register</Link>
          </div>
        </nav>

        {/* ROUTES */}
        <div className="page-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/createpost" element={<CreatePost />} />
            <Route path='/post/:id' element={<Posts />} />
            <Route path='/login' element={<Login />} />
            <Route path='/registeration' element={<Register />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;