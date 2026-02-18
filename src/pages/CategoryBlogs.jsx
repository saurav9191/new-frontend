import { useParams } from "react-router-dom";
import { mockCategories as categories } from '../mockData';
import CategoryCard from "../components/CategoryCard";

// HINT: In the Complete project this component reads the "name" route param
// from React Router and filters blogs by category.
// For this Dev challenge we strip out the routing and fetching logic so
// students can rebuild it using useParams + a fetch (or mock data).

function CategoryBlogs() {
  const {name} = useParams()
  
  const newCat =  categories.filter(ele=>ele.name == name)
  console.log(newCat)
 
  return (
    <div style={styles.container}>
      <h1>Category Blogs</h1>
      <p>
        {/* TODO: Use React Router&apos;s useParams hook to read the category name
        from the URL, then load and filter blogs for that category. */}
        
       {
        newCat.map(ele=><CategoryCard category={ele} />)
       }
       

      </p>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '20px',
    marginTop: '20px',
  },
};

export default CategoryBlogs;


