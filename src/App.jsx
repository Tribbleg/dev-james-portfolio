import { Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import About from "./Pages/About";
import Contactme from "./Pages/Contactme";
import Experience from "./Pages/Experience";
import Projects from "./Pages/Projects";
import Home from "./Pages/Home";

function App() {
  return (
    <div className="min-h-screen bg-[#1B252F] text-white">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contactme />} />
      </Routes>
    </div>
  );
}

export default App;
