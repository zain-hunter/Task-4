import { useState, useEffect } from "react";
import SearchBar from "./SearchBar";
import UserCard from "./UserCard";
import UserForm from "./UserForm";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");



  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch users");
        return res.json();
      })
      .then((data) => {



        const trimmed = data.map((u) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          phone: u.phone,
        }));
        setUsers(trimmed);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);



  const handleAddUser = (newUser) => {
    setUsers((prev) => [
      ...prev,
      { id: Date.now(), ...newUser }, // Date.now() as a quick unique id
    ]);
  };

  const handleDeleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };



  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <SearchBar value={search} onChange={setSearch} />

      <p className="section-label">Users</p>

      {loading && <p className="status-msg">Loading users...</p>}
      {error && <p className="status-msg error">Error: {error}</p>}

      <div className="user-grid">
        {!loading &&
          !error &&
          filteredUsers.map((u) => (
            <UserCard
              key={u.id}
              name={u.name}
              email={u.email}
              phone={u.phone}
              onDelete={() => handleDeleteUser(u.id)}
            />
          ))}
      </div>

      <UserForm onAddUser={handleAddUser} />
    </div>
  );
}
