import { Link, Route } from "react-router-dom";

function BlogCard({ blog }) {
  return (

    <div className="card">
      <img src={blog.imageUrl} alt={blog.title} className="card-image" />
      <div className="card-content">
        <h3 className="card-title">{blog.title}</h3>
        <p className="card-meta">{blog.destination}</p>
        <p className="card-text">{blog.description || "A wonderful journey awaits..."}</p> {/* Fallback text if description missing */}

        {/* HINT: In the Complete project, this button is wrapped in a
            <Link> to `/blog/:id` so clicking it opens a BlogDetail page.
            TODO: Once you have React Router set up again, wrap this
            button in a <Link> and navigate to the blog detail route. */}
        <Link to={`/blog/${blog.id}`} className="btn btn-card">Read More</Link>

      </div>
    </div>
  );
}



export default BlogCard;


