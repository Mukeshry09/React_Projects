import React from "react";

function UserList({ users, deleteUser, editUser }) {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>
          {user.name}
          <button onClick={() => deleteUser(user.id)}>Delete</button>
          <button onClick={() => editUser(user)}>Edit</button>
        </li>
      ))}
    </ul>
  );
}

export default UserList;