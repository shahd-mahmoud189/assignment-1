import { Link, NavLink } from 'react-router'
import './navbar.css'

export default function Navbar() {
  return (
    <>
      <nav class="navbar navbar-expand-lg py-4 main-color fixed-to">
        <div class="container">
          <NavLink className="navbar-brand fw-bold fs-2 text-white" to="/">START FRAMEWORK</NavLink>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item px-3">
                <NavLink className="nav-link fw-bold text-white" aria-current="page" to="/about">ABOUT</NavLink>
              </li>
              <li className="nav-item px-3">
                <NavLink className="nav-link fw-bold text-white" to="/portfolio">PORTFOLIO</NavLink>
              </li>
              <li className="nav-item px-3">
                <NavLink className="nav-link fw-bold text-white" to="/contact">CONTACT</NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}
