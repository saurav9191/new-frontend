import { useEffect, useState } from 'react';
import BlogCard from '../components/BlogCard';
import { getBlogs as renderBlogs } from '../utils/api';
import { mockBlogs } from '../mockData';

function Blogs() {
  const [blogs, setBlogs] = useState([]);

  // useEffect(() => {
  //   // HINT: In the Complete version this page fetches blogs from the
  //   // Express API (GET /api/blogs). For the challenge we load from
  //   // mockBlogs so you can:
  //   // - Practice rendering lists
  //   // - Later replace this with a real fetch call once the backend is wired
  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const data = await renderBlogs();
        setBlogs(data);
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };
    fetchBlogs();
  }, []);
  return (
    <section className="section">
      <h1 className="section-title">Travel stories from the community</h1>
      <p className="section-subtitle">
        In the Complete project these posts are loaded from MongoDB through
        the Express API. Here we intentionally use mock data and leave the
        list rendering for you to finish.
      </p>

      <div className="card-grid">
        {/* TODO: Render a BlogCard for each blog in state.
            HINT: blogs.map(blog => <BlogCard key={blog._id} blog={blog} />)
            For now we only show a helper message so the page still loads. */}
        {blogs.length === 0 && (
          <p>No blogs yet – implement the .map() logic to display them.</p>
        )}
        {
          blogs.map(blog => (
            <BlogCard key={blog._id} blog={blog} />
          ))
        }
      </div>
    </section>
  );
}

export default Blogs;


