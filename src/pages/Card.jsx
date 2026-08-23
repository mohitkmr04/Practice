import { useEffect, useState } from "react";

function Card() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://clinixflow.onrender.com/api/doctor/list")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        // Safe check: adjust 'data.doctors' based on your actual API key name
        const usersArray = Array.isArray(data) ? data : data.doctors || data.data || [];
        setUsers(usersArray);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <h2>Loading...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div>
      <h1>Doctors</h1>
      {users.length === 0 ? (
        <p>No doctors found.</p>
      ) : (
        users.map((user) => (
          <div key={user.id || user._id}>
            <h2>{user.name}</h2>
            <h2>{user.degree}</h2>
            <h2>{user.experience}</h2>
          </div>
        ))
      )}
    </div>
  );
}

export default Card;
