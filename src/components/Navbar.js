import React, { Component } from "react";
import { Link } from "react-router-dom";
export class Navbar extends Component {
  render() {
    return (
      <div>
        <nav className="navbar sm:navbar-expand bg-1 fg-2" data-bs-theme="dark">
          <div className="container-fluid">
            <Link className="navbar-brand" to="/">
              Samvaad-Samachar
            </Link>
            <button
              className="btn-icon navbar-toggler"
              type="button"
              data-bs-toggle="drawer"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon" aria-hidden="true"></span>
            </button>
            <dialog
              className="drawer drawer-end"
              id="navbarNav"
              aria-labelledby="navbarNavLabel"
            >
              <div className="drawer-header">
                <h5 className="drawer-title" id="navbarNavLabel">
                  Menu
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="drawer"
                  aria-label="Close"
                ></button>
              </div>
              <div className="drawer-body">
                <ul className="navbar-nav">
                  <li className="nav-item">
                    <Link className="nav-link " aria-current="page" to="/">
                      Home
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link " to="/business">
                      Business
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link " to="/politics">
                      Politics
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link " to="/technology">
                      Technology
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link " to="/sports">
                      Sports
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link " to="/science">
                      Science
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link " to="/health">
                      Health
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link " to="/food">
                      Food
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link " to="/education">
                      Education
                    </Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link " to="/entertainment">
                      Entertainment
                    </Link>
                  </li>
                </ul>
              </div>
            </dialog>
          </div>
        </nav>
      </div>
    );
  }
}

export default Navbar;
