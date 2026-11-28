import { useState } from "react";
import { NavLink } from "react-router-dom";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Experience", path: "/experience" },
  { name: "Projects", path: "/projects" },
  { name: "Contact Me", path: "/contact" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full relative z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-4 sm:px-8 py-5">
        {/* Logo */}
        <NavLink
          to="/"
          aria-label="Dev James home"
          onClick={() => setMenuOpen(false)}
        >
          <h1 className="font-bold bg-transparent p-1 rounded-lg border border-[#70E7D5] text-white text-lg sm:text-xl whitespace-nowrap">
            {"<Dev/James>"}
          </h1>
        </NavLink>

        {/* Desktop Navigation */}
        <ul className="hidden xl:flex items-center gap-5 2xl:gap-7 whitespace-nowrap">
          {navLinks.map((link) => (
            <li key={link.name}>
              <NavLink
                to={link.path}
                end={link.path === "/"}
                className="nav-link !text-white hover:!text-[#D868E8] transition-colors duration-300"
              >
                {link.name}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Desktop Social Links */}
        <div className="hidden xl:flex items-center gap-4">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-white hover:text-[#D868E8] transition-colors duration-300"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.64-1.36-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.96c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.36-.01 2.46-.01 2.79 0 .27.18.59.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-white hover:text-[#D868E8] transition-colors duration-300"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M5.2 7.9H2.1V22h3.1V7.9ZM3.65 2A1.82 1.82 0 1 0 3.65 5.64 1.82 1.82 0 0 0 3.65 2ZM22 13.78c0-4.23-2.26-6.2-5.28-6.2a4.57 4.57 0 0 0-4.15 2.28V7.9H9.46V22h3.11v-6.98c0-1.84.35-3.62 2.63-3.62 2.24 0 2.27 2.1 2.27 3.74V22H22v-8.22Z" />
            </svg>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="xl:hidden text-white text-3xl"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="xl:hidden absolute top-full left-0 w-full bg-[#192A3A] border-t border-[#70E7D5]/20 shadow-xl px-6 py-6"
        >
          <ul className="flex flex-col items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  onClick={() => setMenuOpen(false)}
                  className="nav-link !text-white hover:!text-[#D868E8] transition-colors duration-300"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile Social Links */}
          <div className="flex justify-center items-center gap-7 mt-7">
            <a
              href="https://github.com/Tribbleg"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#D868E8] transition-colors duration-300"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/godwin-james-073"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#D868E8] transition-colors duration-300"
            >
              LinkedIn
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
