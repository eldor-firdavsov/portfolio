import "./App.css";
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import emailjs from "emailjs-com";

import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
// import Footer from "./components/Footer";

function App() {
  useEffect(() => {
    // AOS init
    AOS.init({
      duration: 1000,
      once: true,
    });

    // Hamburger menu
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".header-ul");

    if (hamburger && navMenu) {
      hamburger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
      });
    }

    // Theme toggle
    const themeToggle = document.querySelector(".theme-toggle");
    const logo = document.querySelector("#logo");

    if (themeToggle && logo) {
      themeToggle.addEventListener("click", () => {
        const isLight = document.body.classList.toggle("light-mode");
        themeToggle.textContent = isLight ? "🌞" : "🌙";
        logo.src = isLight
          ? "/imgs/logo-dark-transparent.png"
          : "/imgs/logo-transparent.png";
      });
    }

    // Loader
    window.addEventListener("load", () => {
      setTimeout(() => {
        const loader = document.querySelector(".loader-wrapper");
        const content = document.querySelector(".content");

        if (loader && content) {
          loader.style.display = "none";
          content.style.display = "block";
          document.body.style.overflow = "auto";
        }
      }, 1000);
    });

    // Typing effect
    const text = "Read more";
    const typingElement = document.getElementById("typing");
    let index = 0;

    function type() {
      if (typingElement && index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(type, 300);
      }
    }

    type();

    // EmailJS init
    emailjs.init("YOUR_USER_ID");

    // Form submit
    const form = document.getElementById("contact-form");

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();

        emailjs
          .sendForm(
            "YOUR_SERVICE_ID",
            "YOUR_TEMPLATE_ID",
            this
          )
          .then(
            () => {
              alert("Message sent successfully!");
              form.reset();
            },
            (error) => {
              alert("Failed to send message.");
              console.error("EmailJS error:", error);
            }
          );
      });
    }
  }, []);

  return (
    <div className="App">
      <Header />
      <main className="content">
        <Hero />
        <Skills />
        <Projects />
        <Contact />
        {/* <Footer /> */}
      </main>
    </div>
  );
}

export default App;
