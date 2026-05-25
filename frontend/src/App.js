// Main React component - displays a user manager app
import { useState, useEffect } from "react";

function App() {
  // Store the list of users from the database
  const [users, setUsers] = useState([]);
  // Store the input values for the new user form
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Fetch all users from the backend when the page loads
  useEffect(() => {
    fetchUsers();
  }, []);

  // GET - fetch all users from the backend
  const fetchUsers = async () => {
    const response = await fetch("http://localhost:5000/users");
    const data = await response.json();
    setUsers(data);
  };

  // POST - add a new user
  const addUser = async () => {
    await fetch("http://localhost:5000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });
    // Clear the form and refresh the list
    setName("");
    setEmail("");
    fetchUsers();
  };

  // DELETE - remove a user by ID
  const deleteUser = async (id) => {
    await fetch(`http://localhost:5000/users/${id}`, {
      method: "DELETE",
    });
    fetchUsers();
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>👥 User Manager</h1>

      {/* Form to add a new user */}
      <div>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ marginRight: "10px", padding: "8px" }}
        />
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginRight: "10px", padding: "8px" }}
        />
        <button onClick={addUser} style={{ padding: "8px 16px" }}>
          Add User
        </button>
      </div>

      {/* List of users */}
      <ul style={{ marginTop: "20px" }}>
        {users.map((user) => (
          <li key={user._id} style={{ marginBottom: "10px" }}>
            <strong>{user.name}</strong> — {user.email}
            <button
              onClick={() => deleteUser(user._id)}
              style={{ marginLeft: "10px", color: "red" }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;