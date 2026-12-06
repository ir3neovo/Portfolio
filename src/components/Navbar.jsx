import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-line"></div>

      <div className="nav-links">
        <Link to="/about">ABOUT</Link>
        <Link to="/experience">EXPERIENCE</Link>
        <Link to="/projects">PROJECTS</Link>
        <Link to="/graphics">GRAPHICS</Link>
        <Link to="/contact">CONTACT</Link>
      </div>

      <div className="nav-line"></div>
    </nav>
  )
}

export default Navbar