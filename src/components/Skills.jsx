import html from "../imgs/html.png";
import css from "../imgs/css-3.png";
import js from "../imgs/js.png";
import react from "../imgs/React.svg";
import sass from "../imgs/Sass.svg";
import tailwind from "../imgs/Tailwind CSS.svg";
import vite from "../imgs/Vite.js.svg";
import python from "../imgs/python.png";
import sqlite from "../imgs/sqlite.png";
import flask from "../imgs/flask.svg";
import github from "../imgs/GitHub.svg";

const skills = [
  {
    img: html,
    title: "HTML",
    desc: "Crafting semantic, accessible, and well-structured web content with clean markup.",
    delay: 100,
  },
  {
    img: css,
    title: "CSS",
    desc: "Designing responsive, modern layouts with animations, grids, and flexbox.",
    delay: 200,
  },
  {
    img: js,
    title: "JavaScript",
    desc: "Building interactive, dynamic web functionality with modern ES6+ features.",
    delay: 300,
  },
  {
    img: react,
    title: "React",
    desc: "Developing reusable components and single-page applications with React.",
    delay: 300,
  },
  {
    img: sass,
    title: "Sass",
    desc: "Enhancing CSS with variables, mixins, and modular stylesheets for maintainability.",
    delay: 300,
  },
  {
    img: tailwind,
    title: "Tailwind",
    desc: "Creating fast, responsive designs using Tailwind’s utility-first CSS framework.",
    delay: 300,
  },
  {
    img: vite,
    title: "Vite",
    desc: "Optimizing development workflow with lightning-fast builds and hot reloading.",
    delay: 300,
  },
  {
    img: python,
    title: "Python",
    desc: "Developing backend systems, automation scripts, and data-driven applications.",
    delay: 400,
  },
  {
    img: sqlite,
    title: "SQLite",
    desc: "Handling lightweight, file-based databases for efficient local data storage.",
    delay: 500,
  },
  {
    img: flask,
    title: "Flask",
    desc: "Building lightweight, scalable web apps and APIs with Python's Flask framework.",
    delay: 600,
  },
  {
    img: github,
    title: "Github",
    desc: "Version control, collaboration, and project management using Git and GitHub.",
    delay: 600,
  },
];

export default function Skills() {
  return (
    <>
      <section className="experience" id="experience" data-aos="fade-up">
        <h2 className="experience-h2">IT Experience</h2>

        <div className="experience-cards">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="experience-card"
              data-aos="fade-up"
              data-aos-delay={skill.delay}
            >
              <div className="experience-inner">
                <div className="experience-front">
                  <div className="experience-img">
                    <img src={skill.img} alt={`${skill.title} logo`} />
                  </div>
                  <h3 className="experience-h3">{skill.title}</h3>
                </div>

                <div className="experience-back">
                  <h3 className="experience-h3">{skill.title}</h3>
                  <p className="experience-text">{skill.desc}</p>
                  <button className="experience-btn btn">Explore</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
