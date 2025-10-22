import React from "react";

export default function CustomCard({ icon, title }) {
  return (
    <div className="card">
      <div className="card-icon">{icon}</div>
      <h4 className="card-title">{title}</h4>
    </div>
  );
}
