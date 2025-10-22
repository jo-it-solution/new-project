import React from "react";
import Card from "./ui/Card";

export default function CustomCardList({ items = [] }) {
  return (
    <div className="card-list">
      {items.map((it, idx) => (
        <Card key={idx} icon={it.icon} title={it.title} />
      ))}
    </div>
  );
}
