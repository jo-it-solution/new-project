import React from "react";
import programs from "../data/programs";
import styles from "./Programs.module.css";

function ProgramCard({ title, level }) {
  return (
    <div className={styles["program-card"]}>
      <div className={styles["accent"]} />
      <div className={"program-content"}>
        <h4>{title}</h4>
        <div className={styles["level"]}>{level}</div>
      </div>
    </div>
  );
}

export default function Programs() {
  return (
    <div className={styles["programs-inner"]}>
      <div className={styles["programs-left"]}>
        <img src="/image2.png" alt="student" />
      </div>
      <div className={styles["programs-right"]}>
        <h2>Our Programs</h2>
        <p>
          Our programs challenge students to solve problems and understand which
          problems are important by emphasizing fundamental principles with
          their connections to society.
        </p>
        <div className={styles["program-list"]}>
          {programs.map((p, i) => (
            <ProgramCard key={i} title={p.title} level={p.level} />
          ))}
        </div>
      </div>
    </div>
  );
}
