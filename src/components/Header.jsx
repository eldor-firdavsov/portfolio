import logo from "../imgs/logo-transparent.png";
import logoText from "../logo/logo-transparent-text.jpg";

export default function Header() {
  return (
    <header data-aos="fade-down">
            <nav data-aos="fade-up">
                <img src={logo} alt="logo" id="logo" className="logo"/>
                <img src={logoText} className="logo logo2" alt=""/>
                <button className="hamburger">☰</button>
                <ul className="header-ul">
                    <li><a className="header-a" href="#home">Home</a></li>
                    <li><a className="header-a" href="#about">About</a></li>
                    <li><a className="header-a" href="#projects">Projects</a></li>
                    <button className="btn header-btn btn-4"><a className="btn-a" href="#contact"><span>Get in touch</span></a></button>
                </ul>
                {/* <button className="theme-toggle" aria-label="Toggle theme">🌙</button> */}
            </nav>
        </header>
  );
}
