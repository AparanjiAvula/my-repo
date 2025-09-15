import React from "react";

function Card({ user }) {
  const avatarUrl = `https://api.dicebear.com/6.x/avataaars/svg?seed=${user.username}`;


  return (
    <div className="card mb-4 shadow-sm">
      <div className="card-body d-flex align-items-center">
        <img
          src={avatarUrl}
          alt={user.username}
          className="rounded-circle me-3"
          width="80"
          height="80"
        />
        <div>
          <h5 className="card-title">{user.name}</h5>
          <p className="card-text mb-1"><strong>Email:</strong> {user.email}</p>
          <p className="card-text mb-1"><strong>Phone:</strong> {user.phone}</p>
          <p className="card-text mb-1">
            <strong>Address:</strong> {user.address.street}, {user.address.suite}, {user.address.city}, {user.address.zipcode}
          </p>
          <p className="card-text mb-1"><strong>Website:</strong> {user.website}</p>
          <p className="card-text"><strong>Company:</strong> {user.company.name}</p>
        </div>
      </div>
    </div>
  );
}

export default Card;
