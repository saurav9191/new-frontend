import { useEffect, useState } from 'react';
import { mockTips } from '../mockData';
import { getTips as newTips } from '../utils/api';

function TravelTips() {
  const [tips, setTips] = useState([]);

  // useEffect(() => {
  //   // HINT: In the original project this calls GET /api/tips.
  //   // For the Dev challenge we use mockTips so there is no backend
  //   // dependency yet. Later you can replace this with a real fetch.
  //   setTips(mockTips);
  // }, []);

  useEffect(() => {
    const fetchTips = async () => {
      const data = await newTips();
      setTips(data);
    };

    fetchTips();
  }, []);

  return (
    <section className="section">
      <h1 className="section-title">Simple travel tips</h1>
      <p className="section-subtitle">
        These are static tips kept in local mock data to keep the project
        beginner‑friendly while still feeling like a real travel website.
      </p>

      <div className="card-grid">
        {tips.length === 0 && (
          <p style={{ textAlign: 'center', gridColumn: '1 / -1' }}>Loading tips...</p>
        )}
        {tips.map(ele => (
          <div key={ele._id} className="card">
            <div className="card-content">
              <h3 className="card-title">{ele.title}</h3>
              <p className="card-text">{ele.content}</p>
              <button className="btn btn-card" style={{ marginTop: 'auto' }}>Read More</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default TravelTips;


