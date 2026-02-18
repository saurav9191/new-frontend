import Navbar from './components/Navbar';
import './App.css';
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Link } from 'react-router-dom';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import TravelTips from './pages/TravelTips';
import BlogDetail from './pages/BlogDetail';

import Blogs from './pages/Blogs';
import Dashboard from './pages/Dashboard';


function App() {
  // HINT: In the Complete version, this component is wrapped in
  // <BrowserRouter> and uses <Routes> / <Route> to switch between pages.
  // For the challenge, routing is intentionally removed so students can
  // practice:
  // 1) Importing BrowserRouter / Routes / Route from react-router-dom
  // 2) Wrapping the app with <BrowserRouter>
  // 3) Defining routes for Home, Destinations, TravelTips, Blogs, BlogDetail, Dashboard
  //
  // Try to re‑create that structure here based on your React Router knowledge.

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Navbar />
        <main className="main-content">
          {/* TODO: Show different pages based on the URL here using
                BrowserRouter + Routes + Route (see Complete project for reference). */}
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/destinations' element={<Destinations />} />
            <Route path='/traveltips' element={<TravelTips />} />
            <Route path='/blog' element={<Blogs />} />
            <Route path='/blog/:id' element={<BlogDetail />} />
            <Route path='/dashboard' element={<Dashboard />} />
          </Routes>
          {/* <p style={{ padding: '24px' }}>
              App shell is ready. Re‑introduce React Router here to switch between
              pages (Home, Destinations, TravelTips, Blogs, BlogDetail, Dashboard).
            </p> */}
        </main>
      </div>
    </BrowserRouter>





  );
}

export default App;
