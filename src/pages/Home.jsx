import { useEffect, useState } from 'react';
import BlogCard from '../components/BlogCard';
import { mockBlogs, mockDestinations, mockTips } from '../mockData';
import { Link } from 'react-router-dom';
import Destinations from './Destinations';
import TravelTips from './TravelTips';


function Home() {
  const [destinations, setDestinations] = useState([]);
  const [tips, setTips] = useState([]);
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    // ========================================================================
    // EDUCATIONAL HINT: DATA FETCHING
    // ========================================================================
    // In the "Complete" version of this project, this useEffect would contain 
    // async calls to your Express backend (e.g., fetch('http://localhost:5000/api/destinations')).
    //
    // For this "Dev" environment:
    // 1. We import mock arrays directly from 'src/mockData.js'.
    // 2. We use '.slice(0, 3)' to grab just the first few items for display.
    //
    // Why use useEffect?
    // It ensures that data loading happens *after* the initial component render, 
    // preventing blocking the UI.
    // ========================================================================
    setDestinations(mockDestinations.slice(0, 3));

    setTips(mockTips.slice(0, 3));
    setBlogs(mockBlogs.slice(0, 3));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>Design your next great escape</h1>
          <p>
            From tropical beaches to mountain peaks and vibrant cities, get
            inspired to see more of the world.
          </p>
          <div className="hero-actions">
            {/* HINT: In the Complete version these are <Link> components that
                navigate to /destinations and /blogs using React Router.
                TODO: After you re‑enable routing, swap these buttons back to
                <Link> (or NavLink) elements. */}
            <Link to={'/destinations'} className="btn btn-primary">
              View Destinations
            </Link>
            <Link to={"/blog"} className="btn btn-outline">
              Read Travel Stories
            </Link>
          </div>
        </div>
        <div className="hero-image" />
      </section>

      <section className="section">
        <h2 className="section-title">Travel your way</h2>
        <p className="section-subtitle">
          Choose the kind of experience that matches your travel style.
        </p>
        <div className="card-grid">
          <div className="info-card">
            <img
              src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80"
              alt="Beach escape"
              className="info-card-image"
            />
            <div className="info-card-body">
              <h3>Beach escapes</h3>
              <p>
                Slow days, warm sunsets, and clear blue water. Discover the most
                relaxing coastal getaways.
              </p>
            </div>
          </div>
          <div className="info-card">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"
              alt="Mountain adventure"
              className="info-card-image"
            />
            <div className="info-card-body">
              <h3>Mountain adventures</h3>
              <p>
                Crisp air, scenic hikes, and unforgettable views for travelers
                who love the outdoors.
              </p>
            </div>
          </div>
          <div className="info-card">
            <img
              src="https://images.unsplash.com/photo-1449824913929-2b8d5a1bc294?auto=format&fit=crop&w=800&q=80"
              alt="City break"
              className="info-card-image"
            />
            <div className="info-card-body">
              <h3>City breaks</h3>
              <p>
                Food, culture, and architecture. Explore the world&apos;s most
                exciting city destinations.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-highlight">
        <div className="section-highlight-inner">
          <h2>Start planning today</h2>
          <p>
            Browse curated destinations, get simple travel tips, and read real
            stories from travelers around the world.
          </p>
          <div className="hero-actions">
            {/* Same idea here – these become router links again once routing
                is wired up. */}
            <Link to={'/traveltips'} className="btn btn-primary">
              Simple travel tips
            </Link>

            <Link to={'/blog'} className="btn btn-outline-light">
              Explore all blogs
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Featured destinations</h2>
        <p className="section-subtitle">
          A few ideas pulled directly from the mock destinations collection.
        </p>
        <div className="card-grid">
          {destinations.map(ele => (
            <div key={ele._id} className="card">
              <img src={ele.imageUrl} className="card-image" alt={ele.title} />
              <div className="card-content">
                <p className="card-meta">{ele.tag}</p>
                <h3 className="card-title">{ele.title}</h3>
                <p className="card-text">{ele.description}</p>
                <Link to={'/destinations'} className="btn btn-card">
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Quick travel tips</h2>
        <p className="section-subtitle">
          Simple tips currently loaded from local mock data.
        </p>
        <div className="card-grid">
          {tips.map(ele => (
            <div key={ele._id} className="card">
              <div className="card-content">
                <h3 className="card-title">{ele.title}</h3>
                <p className="card-text">{ele.content}</p>
                <Link to={'/traveltips'} className="btn btn-card" style={{ marginTop: 'auto' }}>
                  Read More
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Latest stories</h2>
        <p className="section-subtitle">
          Recent blog posts.
        </p>
        <div className="card-grid">
          {blogs.length === 0 ? <p>No blogs yet.</p> : blogs.map(ele => <BlogCard blog={ele} key={ele._id} />)}
        </div>
      </section>
    </>
  );
}

export default Home;


