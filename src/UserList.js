import React, { useState, useEffect } from "react";
import axios from "axios";

function UserList() {
  // State to store list of users
  const [listOfUsers, setListOfUsers] = useState([]);

  // useEffect to fetch data when component mounts
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUsers(response.data); // save data to state
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
      });
  }, []); // empty dependency array ensures this runs once

  return (
    <div style={{ padding: "20px" }}>
      <h2>User List</h2>
      <ul>
        {listOfUsers.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;