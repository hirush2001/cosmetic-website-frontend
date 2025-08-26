import axios from "axios";
import { useEffect, useState } from "react";

export default function GetUsers() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      axios
        .get(import.meta.env.VITE_BACKEND_URL + "/users") // Fetch users from backend
        .then((res) => {
          setUsers(res.data); // Store response in state
          setIsLoading(false);
        })
        .catch((err) => {
            console.log(err);
            setIsLoading(false);
          });
          
    }
  }, [isLoading]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">User List</h1>

      {isLoading ? (
        <p>Loading...</p>
      ) : users.length > 0 ? (
        <ul className="space-y-2">
          {users.map((user) => (
            <li
              key={user._id}
              className="p-3 border rounded-md shadow-sm bg-white"
            >
              <p><strong>Name:</strong> {user.firstName+" "+user.lastName}</p>
              <p><strong>Email:</strong> {user.Email}</p>
              <p><strong>Role:</strong> {user.role}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No users found.</p>
      )}
    </div>
  );
}
