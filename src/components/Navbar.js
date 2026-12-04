import React, { Component } from "react";

export class Navbar extends Component {
  render() {
    return (
      <div>
        <nav className="navbar sm:navbar-expand bg-1 fg-2" data-bs-theme="dark">
          <div className="container-fluid">
            <a className="navbar-brand" href="/">
              Samvaad-Samachar
            </a>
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
                    <a className="nav-link " aria-current="page" href="/">
                      Home
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link " href="/about">
                      About
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link " href="/about">
                      Business
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link " href="/about">
                      Politics
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link " href="/about">
                      Technology
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link " href="/about">
                      Sports
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link " href="/about">
                      Science
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link " href="/about">
                      Health
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link " href="/about">
                      Food
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link " href="/about">
                      Education
                    </a>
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
