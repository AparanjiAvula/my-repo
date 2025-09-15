import React, { useEffect, useState } from "react";
import List from './List';
import Loader from './Loader'

function Fetch() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://dummyjson.com/users")
      .then(res => res.json())
      .then(data => {
        setUsers(data.users.slice(0,10));
        console.log(data.users.slice(0,10));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">User Profiles</h1>
      {
        loading?<Loader/>:<List users={users}/>
      }
    </div>
  );
}

export default Fetch;
