import { Link } from 'react-router-dom';

function CategoryCard({ category }) {
  console.log("Category:", category);

  return (
    <tr>
      <td>
    <Link
      to={`/category/${category.name}`}
      style={{ textDecoration: 'none' }}
    >
      <div
        style={{
          ...styles.card,
          backgroundColor: category.color,
        }}
      >
        <h3>{category.name}</h3>
        <p>{category.description}</p>
      </div>
    </Link>
    </td>
    </tr>
  );
}

const styles = {
  card: {
    padding: '20px',
    borderRadius: '8px',
    color: 'white',
    cursor: 'pointer',
    minHeight: '120px',
  },
};

export default CategoryCard;


