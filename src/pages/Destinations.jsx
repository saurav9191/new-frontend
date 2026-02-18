import { useEffect, useState } from 'react';
import { mockDestinations } from '../mockData';
import { getdestinations as newdestinations } from '../utils/api';

function Destinations() {
  const [destinations, setDestinations] = useState([]);

  useEffect(() => {
    const fetchDestinations = async () => {
      const data = await newdestinations();
      setDestinations(data);
    };

    fetchDestinations();
  }, []);


  return (
    <section className="section">
      <h1 className="section-title">Handpicked destinations</h1>
      <p className="section-subtitle">
        Use this page as inspiration when you practice building your own travel
        ideas into the app.
      </p>

      <div className="card-grid">
        {destinations.map(ele => (
          <div key={ele._id} className="card">
            <img src={ele.imageUrl} className="card-image" alt={ele.title} />
            <div className="card-content">
              <p className="card-meta">{ele.tag}</p>
              <h3 className="card-title">{ele.title}</h3>
              <p className="card-text">{ele.description}</p>
              <button className="btn btn-card">View Details</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}



export default Destinations;


