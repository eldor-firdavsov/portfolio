import { useForm } from "@formspree/react";
import { useEffect, useRef, useState } from "react";
import githubIcon from "../imgs/github.png";
import linkedinIcon from "../imgs/linkedin.png";
import telegramIcon from "../imgs/telegram.png";

export default function Contact() {
  const [state, handleSubmit] = useForm("mkgvejer");
  const formRef = useRef(null);
  const [buttonText, setButtonText] = useState("Send Message");

  useEffect(() => {
    if (state.succeeded) {
      // Show "Message Sent"
      setButtonText("Message Sent");

      // Clear form inputs
      if (formRef.current) formRef.current.reset();

      // After 3 seconds, return to "Send Message"
      const timer = setTimeout(() => {
        setButtonText("Send Message");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [state.succeeded]);

  return (
    <section className="contact" id="contact" data-aos="fade-up">
      <h2 className="contact-h2">Get in Touch</h2>

      <form ref={formRef} className="contact-form" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          required
        ></textarea>

        <button
          type="submit"
          className="btn btn-4"
          disabled={state.submitting}
        >
          <span>
            {state.submitting ? "Sending..." : buttonText}
          </span>
        </button>
      </form>

      <div className="social-links" data-aos="fade-up" data-aos-delay="400">
        <a
          href="https://github.com/eldor-firdavsov"
          target="_blank"
          rel="noreferrer"
        >
          <img src={githubIcon} alt="GitHub" />
        </a>
        <a
          href="https://linkedin.com/in/eldor-firdavsov"
          target="_blank"
          rel="noreferrer"
        >
          <img src={linkedinIcon} alt="LinkedIn" />
        </a>
        <a
          href="https://t.me/eldor_firdavsov"
          target="_blank"
          rel="noreferrer"
        >
          <img src={telegramIcon} alt="Telegram" />
        </a>
      </div>
    </section>
  );
}
