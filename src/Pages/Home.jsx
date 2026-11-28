import { Link } from "react-router-dom";
import heroCharacter from "../assets/WhatsApp Image 2026-11-26 at 11.52.48 (1).jpeg";

function Home() {
  return (
    <main className="hero-section w-full">
      <div className="hero-container mx-auto w-full max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-8">
        <div className="hero-layout grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-10 xl:gap-14">
          <section className="hero-content flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
            <p className="hero-greeting text-sm">Hello, I'm James 👋</p>

            <h1 className="hero-title">
              <span className="font-extrabold">
                A Full <em>Stack Web</em>
              </span>
              <span className="font-extrabold text-4xl">
                <em>Developer</em>.
              </span>
            </h1>

            <h2 className="hero-subtitle">
              Building Modern Web
              <br />
              Experiences
            </h2>

            <p className="hero-description">
              Building the future of web development with innovative solutions.
            </p>

            <div className="hero-actions flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Link className="hero-button-primary" to="/contact">
                Get in Touch
              </Link>
              <Link className="hero-button-secondary" to="/about">
                Hire me
              </Link>
            </div>

            <div className="hero-stats grid w-full max-w-[19rem] grid-cols-2 gap-3">
              <div className="hero-stat-card">
                <strong>100+</strong>
                <span>Components</span>
              </div>
              <div className="hero-stat-card">
                <strong>30+</strong>
                <span>Projects</span>
              </div>
            </div>
          </section>

          <figure className="hero-visual m-0 flex min-w-0 items-center justify-center">
            <img
              src={heroCharacter}
              alt="3D developer illustration of a character waving and holding a tablet"
              className="hero-image block h-auto w-full object-contain"
            />
          </figure>
        </div>
      </div>
    </main>
  );
}

export default Home;
