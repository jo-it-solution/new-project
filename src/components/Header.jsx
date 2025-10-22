import React from "react";
import Button from "./ui/Button";

export default function Header() {
  return (
    <header className="site-header">
      <div className="container nav-row">
        <img src="/logo.png" alt="logo" className="logo" />
        <nav className="main-nav">
          <a href="#">Home</a>
          <a href="#">About</a>
          <a href="#">Academics</a>
          <a href="#">Admissions</a>
          <a href="#">Services</a>
          <a href="#">News & Events</a>
        </nav>
        <Button href="#apply" variant="outline" className="apply-button">
          Apply Now
        </Button>
      </div>
    </header>
  );
}
