import './App.css';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';

import Home from './pages/Home';
import CreatePost from './pages/CreatePost';
import Posts from './pages/Posts';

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
          </div>
        </nav>

        {/* ROUTES */}
        <div className="page-container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/createpost" element={<CreatePost />} />
            <Route path='/post/:id' element={<Posts />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}

export default App;