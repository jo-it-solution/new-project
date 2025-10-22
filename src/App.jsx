import React from "react";
import "./App.css";
import "./index.css";
import Header from "./components/Header";
import CardList from "./components/CardList";
import cards from "./data/cards.jsx";
import ContactForm from "./components/ContactForm";
import Programs from "./components/Programs";
import Button from "./components/ui/Button";

export default function App() {
  return (
    <div className="app-root">
      <Header />

      <div className="hero container">
        <div className="hero-left">
          <h2>Join the</h2>
          <h1>Vision</h1>
          <p className="hero-desc">
            BITS offers well-designed academic programs in software engineering
            and IT Management. We provide world-class education facilities, and
            use cutting-edge technology to realize our educational vision
          </p>
          <Button variant="primary" href="#apply">
            Apply Now
          </Button>
        </div>
        <div className="hero-right">
          <img src="/image1.png" alt="student" className="hero-image" />
        </div>
      </div>

      <section className="announcement container">
        <img
          src="/congratulation.png"
          alt="congratulations"
          className="announcement-image"
        />
      </section>

      <section className="why container">
        <div className="why-left">
          <h2>Why BITS?</h2>
          <p>
            Our faculty at BITS is talented and of the highest caliber, but we
            also provide more. Our institution offers more than simply
            instruction, it also gives our students a secure setting in which
            they can reach, grow, and make the most of their full potential.
          </p>
          <a className="learn-more" href="#">
            Learn More
          </a>
        </div>
        <div className="why-right">
          <CardList items={cards} />
        </div>
      </section>

      <section className="programs">
        <div className="container">
          <Programs />
        </div>
      </section>

      <section className="contact container">
        <ContactForm />
      </section>
    </div>
  );
}
