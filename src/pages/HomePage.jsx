import React, { useState, useEffect } from 'react';

function HomePage() {
  // 1. Define state variables to hold our data and UI status
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 2. useEffect triggers the GET request when the component mounts
  useEffect(() => {
    // Replaces Postman: Pointing exactly to your Flask local server
    fetch('http://localhost:5001/users')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        return response.json(); // Parse the JSON from the Flask response
      })
      .then((data) => {
        setUsers(data); // Store the retrieved array in our state
        setLoading(false); // Turn off the loading screen
      })
      .catch((err) => {
        setError(err.message); // Catch any connection issues (like CORS or server down)
        setLoading(false);
      });
  }, []); // Empty dependency array ensures it only runs once

  // 3. Conditional rendering based on the fetch status
  if (loading) {
    return (
      <div style={styles.container}>
        <h2>NutriTrack Dashboard</h2>
        <p>Loading data from Flask API...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <h2>NutriTrack Dashboard</h2>
        <p style={{ color: 'red' }}>Error connecting to server: {error}</p>
      </div>
    );
  }

  // 4. Render the data!
  return (
    <div style={styles.container}>
      <h2>NutriTrack Dashboard</h2>
      
      {users.length === 0 ? (
        <p>No users found in the database. Open Postman and POST a user!</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Daily Goal</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.user_id}>
                <td style={styles.td}>{user.name}</td>
                <td style={styles.td}>{user.email}</td>
                <td style={styles.td}>{user.daily_calorie_goal} kcal</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

// Basic inline styling for a clean data display
const styles = {
  container: { padding: '30px', fontFamily: 'Arial, sans-serif' },
  table: { borderCollapse: 'collapse', width: '100%', maxWidth: '600px', marginTop: '20px' },
  th: { borderBottom: '2px solid #ddd', padding: '10px', textAlign: 'left', backgroundColor: '#f4f4f4' },
  td: { borderBottom: '1px solid #ddd', padding: '10px' }
};

export default HomePage;