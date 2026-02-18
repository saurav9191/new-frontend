import { useState, useEffect } from 'react';
import { mockBlogs, mockCategories, mockDestinations, mockTips } from '../mockData';

import CategoryCard from '../components/CategoryCard'
import * as api from '../utils/api';

function Dashboard() {
  // ========================================================================
  // EDUCATIONAL HINT: STATE MANAGEMENT & MOCK DATA
  // ========================================================================
  // In a real-world application, this data would come from a database via an API.
  // Here, we initialize our state with 'mock data' to simulate a database.
  //
  // Why use useState?
  // It allows the component to re-render and show updates when we add or remove items
  // (e.g., adding a new blog post immediately shows it in the list).
  // ========================================================================
  const [categories, setCategories] = useState(mockCategories);
  const [blogs, setBlogs] = useState(mockBlogs);
  const [destinations, setDestinations] = useState(mockDestinations);
  const [tips, setTips] = useState(mockTips);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [showDestinationForm, setShowDestinationForm] = useState(false);
  const [showTipForm, setShowTipForm] = useState(false);
  const [blogForm, setBlogForm] = useState({
    title: '',
    content: '',
    category: '',
    imageUrl: '',
    author: '',
    destination: '',
  });
  const [categoryForm, setCategoryForm] = useState({
    name: '',
    description: '',
    color: '#3498db',
  });
  const [destinationForm, setDestinationForm] = useState({
    title: '',
    description: '',
    imageUrl: '',
    tag: '',
  });
  const [tipForm, setTipForm] = useState({
    title: '',
    content: '',
  });

  // ========================================================================
  // EDUCATIONAL HINT: FORM SUBMISSION
  // ========================================================================
  // When a form is submitted:
  // 1. e.preventDefault() stops the page from reloading.
  // 2. We create a new object (e.g., newCategory) using the form data.
  // 3. We update the state IMMUTABLY using the spread operator [...old, new].
  // ========================================================================
  // TODO: Wire these forms up to the real API later.
  // For now, submitting a form should update the local mock state only.
  // ========================================================================
  // REAL API INTEGRATION
  // ========================================================================

  // Load initial data from API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [blogsData, destinationsData, tipsData] = await Promise.all([
          api.getBlogs(),
          api.getdestinations(),
          api.getTips()
        ]);
        setBlogs(blogsData);
        setDestinations(destinationsData);
        setTips(tipsData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  const handleCategorySubmit = (e) => {
    e.preventDefault();
    // Assuming categories are still mock for now as requested by user focus on blogs/tips/destinations
    const newCategory = {
      _id: `cat-${Date.now()}`,
      ...categoryForm,
    };
    setCategories([...categories, newCategory]);
    setShowCategoryForm(false);
    setCategoryForm({
      name: '',
      description: '',
      color: '#3498db',
    });
  };

  const handleDestinationSubmit = async (e) => {
    e.preventDefault();
    try {
      const newDestination = await api.createDestination(destinationForm);
      setDestinations([...destinations, newDestination]);
      setShowDestinationForm(false);
      setDestinationForm({
        title: '',
        description: '',
        imageUrl: '',
        tag: '',
      });
    } catch (error) {
      console.error("Error creating destination:", error);
    }
  };

  const handleTipSubmit = async (e) => {
    e.preventDefault();
    try {
      const newTip = await api.createTip(tipForm);
      setTips([...tips, newTip]);
      setShowTipForm(false);
      setTipForm({
        title: '',
        content: '',
      });
    } catch (error) {
      console.error("Error creating tip:", error);
    }
  };

  const handleBlogSubmit = async (e) => {
    e.preventDefault();
    try {
      const newBlog = await api.createBlog(blogForm);
      setBlogs([...blogs, newBlog]);
      setShowBlogForm(false);
      setBlogForm({
        title: '',
        content: '',
        category: '',
        imageUrl: '',
        author: '',
        destination: '',
      });
    } catch (error) {
      console.error("Error creating blog:", error);
    }
  };

  // ========================================================================
  // EDUCATIONAL HINT: DELETING ITEMS
  // ========================================================================
  // To "delete" an item from state, we typically use the .filter() method.
  // We create a NEW array that contains every item EXCEPT the one matching the ID.
  //
  // Real API replacement:
  // await fetch(`/api/categories/${id}`, { method: 'DELETE' });
  // ========================================================================
  const deleteCategory = (id) => {
    setCategories(categories.filter((cat) => cat._id !== id));
  };

  const deleteDestination = (id) => {
    setDestinations(destinations.filter((d) => d._id !== id));
  };

  const deleteTip = (id) => {
    setTips(tips.filter((tip) => tip._id !== id));
  };

  const deleteBlog = (id) => {
    setBlogs(blogs.filter((blog) => blog._id !== id));
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Manage your travel content from one place.</p>
      </div>

      <section className="dashboard-section">
        <div className="dashboard-section-header">
          <h2>Categories</h2>
          <button
            onClick={() => setShowCategoryForm(!showCategoryForm)}
            className="btn btn-primary"
          >
            {showCategoryForm ? 'Cancel' : 'Add Category'}
          </button>
        </div>

        {showCategoryForm && (
          <form onSubmit={handleCategorySubmit} className="dashboard-form">
            <input
              type="text"
              placeholder="Category Name"
              value={categoryForm.name}
              onChange={(e) =>
                setCategoryForm({ ...categoryForm, name: e.target.value })
              }
              className="dashboard-input"
              required
            />
            <input
              type="text"
              placeholder="Description"
              value={categoryForm.description}
              onChange={(e) =>
                setCategoryForm({
                  ...categoryForm,
                  description: e.target.value,
                })
              }
              className="dashboard-input"
              required
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <label htmlFor="colorPicker" style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Pick a color:</label>
              <input
                id="colorPicker"
                type="color"
                value={categoryForm.color}
                onChange={(e) =>
                  setCategoryForm({ ...categoryForm, color: e.target.value })
                }
                style={{ cursor: 'pointer', border: 'none', width: '40px', height: '40px' }}
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Save Category
            </button>
          </form>
        )}

        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Color</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {categories.length === 0 && (
              <tr>
                <td colSpan="4">No categories yet – add some above.</td>
              </tr>
            )}
            {categories.map((cat) => (
              <tr key={cat._id}>
                <td>{cat.name}</td>
                <td>{cat.description}</td>
                <td>
                  <div
                    className="color-preview"
                    style={{ backgroundColor: cat.color }}
                  />
                </td>
                <td>
                  <button
                    onClick={() => deleteCategory(cat._id)}
                    className="btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-header">
          <h2>Destinations</h2>
          <button
            onClick={() => setShowDestinationForm(!showDestinationForm)}
            className="btn btn-primary"
          >
            {showDestinationForm ? 'Cancel' : 'Add Destination'}
          </button>
        </div>

        {showDestinationForm && (
          <form onSubmit={handleDestinationSubmit} className="dashboard-form">
            <input
              type="text"
              placeholder="Title (e.g., Santorini, Greece)"
              value={destinationForm.title}
              onChange={(e) =>
                setDestinationForm({ ...destinationForm, title: e.target.value })
              }
              className="dashboard-input"
              required
            />
            <textarea
              placeholder="Short description"
              value={destinationForm.description}
              onChange={(e) =>
                setDestinationForm({
                  ...destinationForm,
                  description: e.target.value,
                })
              }
              className="dashboard-textarea"
              required
            />
            <input
              type="text"
              placeholder="Image URL"
              value={destinationForm.imageUrl}
              onChange={(e) =>
                setDestinationForm({
                  ...destinationForm,
                  imageUrl: e.target.value,
                })
              }
              className="dashboard-input"
              required
            />
            <input
              type="text"
              placeholder="Tag (e.g., Island escape)"
              value={destinationForm.tag}
              onChange={(e) =>
                setDestinationForm({ ...destinationForm, tag: e.target.value })
              }
              className="dashboard-input"
              required
            />
            <button type="submit" className="btn btn-primary">
              Save Destination
            </button>
          </form>
        )}

        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Tag</th>
              <th>Description</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {destinations.length === 0 && (
              <tr>
                <td colSpan="4">No destinations yet – add some above.</td>
              </tr>
            )}
            {destinations.map((dest) => (
              <tr key={dest._id}>
                <td style={{ fontWeight: 600 }}>{dest.title}</td>
                <td>
                  <span
                    style={{
                      background: '#e3f2fd',
                      color: '#007bff',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                    }}
                  >
                    {dest.tag}
                  </span>
                </td>
                <td>{dest.description}</td>
                <td>
                  <button
                    onClick={() => deleteDestination(dest._id)}
                    className="btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-header">
          <h2>Travel Tips</h2>
          <button
            onClick={() => setShowTipForm(!showTipForm)}
            className="btn btn-primary"
          >
            {showTipForm ? 'Cancel' : 'Add Tip'}
          </button>
        </div>

        {showTipForm && (
          <form onSubmit={handleTipSubmit} className="dashboard-form">
            <input
              type="text"
              placeholder="Title"
              value={tipForm.title}
              onChange={(e) =>
                setTipForm({
                  ...tipForm,
                  title: e.target.value,
                })
              }
              className="dashboard-input"
              required
            />
            <textarea
              placeholder="Tip content"
              value={tipForm.content}
              onChange={(e) =>
                setTipForm({
                  ...tipForm,
                  content: e.target.value,
                })
              }
              className="dashboard-textarea"
              required
            />
            <button type="submit" className="btn btn-primary">
              Save Tip
            </button>
          </form>
        )}

        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Content</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {tips.length === 0 && (
              <tr>
                <td colSpan="3">No tips yet – add some above.</td>
              </tr>
            )}
            {tips.map((tip) => (
              <tr key={tip._id}>
                <td style={{ fontWeight: 600 }}>{tip.title}</td>
                <td>{tip.content}</td>
                <td>
                  <button
                    onClick={() => deleteTip(tip._id)}
                    className="btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="dashboard-section">
        <div className="dashboard-section-header">
          <h2>Blogs</h2>
          <button
            onClick={() => setShowBlogForm(!showBlogForm)}
            className="btn btn-primary"
          >
            {showBlogForm ? 'Cancel' : 'Add Blog'}
          </button>
        </div>

        {showBlogForm && (
          <form onSubmit={handleBlogSubmit} className="dashboard-form">
            <input
              type="text"
              placeholder="Title"
              value={blogForm.title}
              onChange={(e) =>
                setBlogForm({ ...blogForm, title: e.target.value })
              }
              className="dashboard-input"
              required
            />
            <textarea
              placeholder="Content"
              value={blogForm.content}
              onChange={(e) =>
                setBlogForm({ ...blogForm, content: e.target.value })
              }
              className="dashboard-textarea"
              required
            />
            <input
              type="text"
              placeholder="Category (e.g., Beach, Mountains)"
              value={blogForm.category}
              onChange={(e) =>
                setBlogForm({ ...blogForm, category: e.target.value })
              }
              className="dashboard-input"
              required
            />
            <input
              type="text"
              placeholder="Image URL"
              value={blogForm.imageUrl}
              onChange={(e) =>
                setBlogForm({ ...blogForm, imageUrl: e.target.value })
              }
              className="dashboard-input"
              required
            />
            <input
              type="text"
              placeholder="Author Name"
              value={blogForm.author}
              onChange={(e) =>
                setBlogForm({ ...blogForm, author: e.target.value })
              }
              className="dashboard-input"
              required
            />
            <input
              type="text"
              placeholder="Destination"
              value={blogForm.destination}
              onChange={(e) =>
                setBlogForm({ ...blogForm, destination: e.target.value })
              }
              className="dashboard-input"
              required
            />
            <button type="submit" className="btn btn-primary">
              Save Blog
            </button>
          </form>
        )}

        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Destination</th>
              <th>Author</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {blogs.length === 0 && (
              <tr>
                <td colSpan="5">No blogs yet – add some above.</td>
              </tr>
            )}
            {blogs.map((blog) => (
              <tr key={blog._id}>
                <td style={{ fontWeight: 600 }}>{blog.title}</td>
                <td>
                  <span
                    style={{
                      background: '#f8f9fa',
                      border: '1px solid #ddd',
                      padding: '4px 8px',
                      borderRadius: '4px',
                      fontSize: '0.85rem',
                    }}
                  >
                    {blog.category}
                  </span>
                </td>
                <td>{blog.destination}</td>
                <td>{blog.author}</td>
                <td>
                  <button
                    onClick={() => deleteBlog(blog._id)}
                    className="btn-danger"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default Dashboard;


