// ========================================================================
// EDUCATIONAL HINT: DYNAMIC ROUTING & PARAMS
// ========================================================================
// This page is reached via a dynamic route, e.g., "/blog/:id".
// The ':id' part is a variable we can access using the 'useParams' hook.
//
// Steps to implement:
// 1. Import { useParams } from 'react-router-dom'.
// 2. Inside the component: const { id } = useParams();
// 3. Use that 'id' to find the correct blog post from 'mockBlogs' (or fetch it from an API).
//    Example: const blog = mockBlogs.find(b => b._id === id);
// ========================================================================

function BlogDetail() {
  return (
    <div style={styles.container}>
      <h1>Blog detail page</h1>
      <p>
        TODO: Use useParams to read the blog id from the route, load that blog
        from the API or mock data, and render its image, title, author, date,
        category and content.
      </p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
  },
  image: {
    width: '100%',
    height: '400px',
    objectFit: 'cover',
    borderRadius: '8px',
  },
  meta: {
    color: '#666',
    marginTop: '10px',
  },
  category: {
    display: 'inline-block',
    padding: '5px 15px',
    backgroundColor: '#007bff',
    color: 'white',
    borderRadius: '20px',
    fontSize: '14px',
    marginTop: '10px',
  },
  content: {
    marginTop: '30px',
    lineHeight: 1.6,
    fontSize: '18px',
  },
};

export default BlogDetail;


