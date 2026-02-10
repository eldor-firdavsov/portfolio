import arrow from "../imgs/curved-arrow.png";
import meImg from "../imgs/image 1.png";

export default function Hero() {
  return (
    <section className="main-section">
                <div className="me" id="home" data-aos="fade-up">
                    <img className="arrow" src={arrow} alt="arrow"/>
                    <p className="greet">Hello I am <span className="purple">Eldor Firdavsov</span></p>
                    <div className="me-container">
                        <div className="me-imgs">
                            <img className="me-img" src={meImg} alt="me"/>
                            <div className="shadow"></div>
                        </div>
                        <div className="me-content">
                            <p className="me-p2">A developer who</p>
                            <h1 className="me-h">Believes every line of code<br/> should have a <span className="purple">purpose..</span></h1>
                            <p className="me-p3">Because code turns ideas into reality.</p>
                        </div>
                    </div>
                </div>
                <div className="about" id="about" data-aos="fade-up">
                    <h2 className="about-h2">I'm a Developer</h2>
                    <p className="about-p">Currently, I'm a student at <a className="ilmla-link" href="https://www.ilmla.uz/">Ilmla</a> and <a className="mohirdev-link" href="https://www.mohirdev.uz/">Mohirdev</a></p>
                    <p className="about-text">Guided by experienced Frontend and Data Science mentors, I have been developing junior-level frontend skills through real-world projects. I am rapidly learning AI and Machine Learning, with a strong focus on practical application and continuous growth. </p>
                </div>
            </section>
  );
}
