import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setTimeout(() => {
        fetchUsers();
        
    }, 5000);
    }, []);
    const fetchUsers = async () => {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        setUsers(res.data);
        setFiltered(res.data);
      } catch (err) {
        setError("Failed to fetch users. Please try again.");
      } finally {
        setLoading(false);
      }
    };

  const searchUser = (term) => {
    if (!term.trim()) {
      setFiltered(users);
      return;
    }
    const t = term.toLowerCase();
    setFiltered(users.filter(
      (u) => u.name.toLowerCase().includes(t) || u.username.toLowerCase().includes(t)
    ));
  };

  return (
    <UserContext.Provider value={{ users: filtered, loading, error, searchUser }}>
      {children}
    </UserContext.Provider>
  );
};
