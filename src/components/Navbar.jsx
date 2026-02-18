import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand-area">
        <span className="navbar-brand">Travel Blog</span>
        <span className="navbar-tagline">Inspire your next journey</span>
      </div>
      <div className="navbar-links">
        {/* 
          ========================================================================
          EDUCATIONAL HINT: NAVIGATION LINKS
          ========================================================================
          In a React Router application, we rarely use simple <button> or <a> tags 
          for internal navigation because:
          1. <a> tags cause a full page reload (server request), resetting the app state.
          2. <button> tags don't update the URL unless manually handled.
          
          Instead, use <Link> or <NavLink> from 'react-router-dom':
          - <Link to="/path">Label</Link>: Standard navigation.
          - <NavLink to="/path" className={({ isActive }) => ... }>Label</NavLink>: 
            Allows styling based on whether the route is currently active.
            
          YOUR TASK:
          Replace the <button> elements below with <Link> (or <NavLink>) components.
          Ensure the 'to' prop matches the routes defined in App.jsx.
          ========================================================================
        */}

        {/* TODO: Convert to <Link to="/">Home</Link> */}
        <NavLink to='/' className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Home
        </NavLink>

        {/* TODO: Convert to <Link to="/destinations">Destinations</Link> */}
        {/* <button type="button" style={styles.link}>
          Destinations
        </button> */}
        <NavLink to={'/destinations'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Destinations
        </NavLink>

        {/* TODO: Convert to <Link to="/travel-tips">Travel Tips</Link> */}
        {/* <button type="button" style={styles.link}>
          Travel Tips
        </button> */}
        <NavLink to={'/traveltips'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Travel Tips
        </NavLink>

        {/* TODO: Convert to <Link to="/blogs">Blogs</Link> */}
        {/* <button type="button" style={styles.link}>
          Blogs
        </button> */}
        <NavLink to={'/blog'} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>
          Blogs
        </NavLink>

        {/* TODO: Convert to <Link to="/dashboard">Dashboard</Link> */}
        {/* <button type="button" style={styles.dashboardLink}>
          Dashboard
        </button> */}
        <Link to={'/dashboard'} className="nav-link nav-link-dashboard">
          Dashboard
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;


