import auctionImg from "../imgs/auksion.png";
import cefrImg from "../imgs/cefr.png";
import vistiImg from "../imgs/visti (2).png";
import dashboardImg from "../imgs/dashboard.png";
import vistiMoviesImg from "../imgs/vistimovies.png";
import shortyImg from "../imgs/shorty.png";
import lamboImg from "../imgs/lambo-img.png";
import readMoreIcon from "../imgs/read_more_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.svg";

export default function Projects() {
  return (
    <section className="projects" id="projects" data-aos="fade-up">
      <div className="project">
        <div className="project-heading" data-aos="fade-right">
          <p className="featured">Featured Project</p>
          <h3 className="project-title">Auction Project</h3>
        </div>
        <div className="project-content">
          <div className="project-description" data-aos="fade-right">
            <p>
              A web app for selling or buying new or used cars. You can make
              announcement of your car or you can even look for your dream car.
              It is called auction because you can send some amount of money for
              owner like a real Auction.
            </p>
          </div>
          <img src={auctionImg} alt="Auction project image" className="project-image" data-aos="fade-up" />
          <div className="project-card" data-aos="fade-left"></div>
        </div>
        <div className="project-footer" data-aos="fade-right">
          <a href="https://eldr-auction.vercel.app" className="read-more-link">
            <p className="typing">Read More</p>
          </a>
        </div>
        <div className="shadow1" data-aos="fade-down"></div>
      </div>

      <div className="project project2">
        <div className="project-heading" data-aos="fade-right">
          <p className="featured">Featured Project</p>
          <h3 className="project-title">CEFR Project</h3>
        </div>
        <div className="project-content">
          <div className="project-description" data-aos="fade-right">
            <p>
              Simple web page that can find your CEFR degree in just minutes. Just
              click link given at main page and find your degree. It is really
              easy because you only have to answer 25 questions
            </p>
          </div>
          <img src={cefrImg} alt="CEFR project image" className="project-image" data-aos="fade-up" />
          <div className="project-card" data-aos="fade-left"></div>
        </div>
        <div className="project-footer" data-aos="fade-right">
          <a href="https://github.com/F-Eldor/Quiz_app" className="read-more-link">
            <p className="typing">Read More</p>
          </a>
        </div>
        <div className="shadow1" data-aos="fade-down"></div>
      </div>

      <div className="project ">
        <div className="project-heading" data-aos="fade-right">
          <p className="featured">Featured Project</p>
          <h3 className="project-title">Visti Online Shop</h3>
        </div>
        <div className="project-content">
          <div className="project-description" data-aos="fade-right">
            <p>
              Ecommerce shop for people who wants to buy fashion clothes(pc
              requirements, jewelery and others...) well styled, cart and
              wishlist added.
            </p>
          </div>
          <img src={vistiImg} alt="Visti" className="project-image" data-aos="fade-up" />
          <div className="project-card" data-aos="fade-left"></div>
        </div>
        <div className="project-footer" data-aos="fade-right">
          <a href="https://visti.vercel.app/" className="read-more-link">
            <p className="typing">Read More</p>
          </a>
        </div>
        <div className="shadow1" data-aos="fade-down"></div>
      </div>

      <div className="project project2">
        <div className="project-heading" data-aos="fade-right">
          <p className="featured">Featured Project</p>
          <h3 className="project-title">Personal Dashboard</h3>
        </div>
        <div className="project-content">
          <div className="project-description" data-aos="fade-right">
            <p>
              Personal Dashboard — combines productivity and inspiration with
              live crypto prices, weather updates, hourly changing background
              images, a search bar, to-do list, Pomodoro timer, and random
              motivational quotes.
            </p>
          </div>
          <img src={dashboardImg} alt="Extension" className="project-image" data-aos="fade-up" />
          <div className="project-card" data-aos="fade-left"></div>
        </div>
        <div className="project-footer" data-aos="fade-right">
          <a href="https://personal-dashboard-livid-nine.vercel.app/" className="read-more-link">
            <p className="typing">Read More</p>
          </a>
        </div>
        <div className="shadow1" data-aos="fade-down"></div>
      </div>

      <div className="project ">
        <div className="project-heading" data-aos="fade-right">
          <p className="featured">Featured Project</p>
          <h3 className="project-title">Visti Movie</h3>
        </div>
        <div className="project-content">
          <div className="project-description" data-aos="fade-right">
            <p>
              Visti Movies — an interactive, easy-to-use, and modern movie
              platform. Our goal is to give every viewer a smooth, engaging, and
              enjoyable experience..
            </p>
          </div>
          <img src={vistiMoviesImg} alt="Movie" className="project-image" data-aos="fade-up" />
          <div className="project-card" data-aos="fade-left"></div>
        </div>
        <div className="project-footer" data-aos="fade-right">
          <a href="https://vistimovie.vercel.app/" className="read-more-link">
            <p className="typing">Read More</p>
          </a>
        </div>
        <div className="shadow1" data-aos="fade-down"></div>
      </div>

      <div className="project project2">
        <div className="project-heading" data-aos="fade-right">
          <p className="featured">Featured Project</p>
          <h3 className="project-title">Shorty</h3>
        </div>
        <div className="project-content">
          <div className="project-description" data-aos="fade-right">
            <p>Shorty - link shortener, built with API, interactive design, easy to use</p>
          </div>
          <img src={shortyImg} alt="shorty" className="project-image" data-aos="fade-up" />
          <div className="project-card" data-aos="fade-left"></div>
        </div>
        <div className="project-footer" data-aos="fade-right">
          <a href="link-shorty.vercel.app" className="read-more-link">
            <p className="typing">Read More</p>
          </a>
        </div>
        <div className="shadow1" data-aos="fade-down"></div>
      </div>

      <div className="project ">
        <div className="project-heading" data-aos="fade-right">
          <p className="featured">Featured Project</p>
          <h3 className="project-title">Lamborghin-landing</h3>
        </div>
        <div className="project-content">
          <div className="project-description" data-aos="fade-right">
            <p>
              A Lamborghini landing page built with React and Tailwind. It
              includes a feature that lets you switch between car models, and
              the car details update instantly as you change them.
            </p>
          </div>
          <img src={lamboImg} alt="Lamborghini landing" className="project-image" data-aos="fade-up" />
          <div className="project-card" data-aos="fade-left"></div>
        </div>
        <div className="project-footer" data-aos="fade-right">
          <a href="https://lamborghini-landing.vercel.app/" className="read-more-link">
            <p className="typing">Read More</p>
          </a>
        </div>
        <div className="shadow1" data-aos="fade-down"></div>
      </div>
    </section>
  );
}
