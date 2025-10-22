import React from "react";

export default function CustomButton({
  children,
  variant = "primary",
  onClick,
  href,
}) {
  const className = `btn ${variant}`;
  if (href)
    return (
      <a className={className} href={href} onClick={onClick}>
        {children}
      </a>
    );
  return (
    <button className={className} onClick={onClick}>
      {children}
    </button>
  );
}
