import React, { useEffect, useState } from "react";
import UserList from "./Components/Userlist";
import AddUser from "./Components/Adduser";
import EditUser from "./Components/Edituser";

function App() {
  const [users, setUsers] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Fetch users
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  // Add user
  const addUser = (user) => {
    setUsers([...users, user]);
  };

  // Delete user
  const deleteUser = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  // Select user to edit
  const editUser = (user) => {
    setIsEditing(true);
    setCurrentUser(user);
  };

  // Update user
  const updateUser = (updatedUser) => {
    setUsers(users.map(user =>
      user.id === updatedUser.id ? updatedUser : user
    ));
  };

  return (
    <div>
      <h1>User Dashboard</h1>

      {isEditing ? (
        <EditUser
          currentUser={currentUser}
          updateUser={updateUser}
          setIsEditing={setIsEditing}
        />
      ) : (
        <>
          <AddUser addUser={addUser} />
          <UserList
            users={users}
            deleteUser={deleteUser}
            editUser={editUser}
          />
        </>
      )}
    </div>
  );
}

export default App;