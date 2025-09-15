import React from "react";
import Card from "./Card";

function List({ users }) {
  return (
    <div className="container">
      {users.map(user => (
        <Card key={user.id} user={user} />
      ))}
    </div>
  );
}

export default List;
