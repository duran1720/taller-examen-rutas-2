import { useEffect, useState } from "react";
import "./AppStyles.css";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=10")
      .then((res) => res.json())
      .then((data) => setUsers(data.results))
  }, []);

  return (
    <div className="app-container">
      <h1 className="app-title">Lista de Usuarios</h1>
      <div className="users-grid">
        {users.map((user, index) => (
          <div key={index} className="user-card">
            <img
              src={user.picture.medium}
              alt={`${user.name.first} ${user.name.last}`}
              className="user-img"
            />
            <h2 className="user-name">
              {user.name.first} {user.name.last}
            </h2>
            <p className="user-email">{user.email}</p>
            <p className="user-country">{user.location.country}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
