import React, { useState, useEffect } from "react";

function EditUser({ currentUser, updateUser, setIsEditing }) {
  const [name, setName] = useState("");

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.name);
    }
  }, [currentUser]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name) return;

    updateUser({ ...currentUser, name });
    setIsEditing(false);
  };

  return (
    <div>
      <h2>Edit User</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Update</button>
        <button type="button" onClick={() => setIsEditing(false)}>
          Cancel
        </button>
      </form>
    </div>
  );
}

export default EditUser;