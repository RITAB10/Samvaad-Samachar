import "./App.css";
import Navbar from "./components/Navbar";
import React, { Component } from "react";
import News from "./components/News";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
export default class App extends Component {
  render() {
    return (
      <div>
        <Router>
          <Navbar />
          <Routes>
            <Route
              exact
              path="/"
              element={
                <News key="top" size={9} country="india" category="top" />
              }
            />
            <Route
              exact
              path="/business"
              element={
                <News
                  key="business"
                  size={9}
                  country="india"
                  category="business"
                />
              }
            />
            <Route
              exact
              path="/politics"
              element={
                <News
                  key="politics"
                  size={9}
                  country="india"
                  category="politics"
                />
              }
            />
            <Route
              exact
              path="/technology"
              element={
                <News
                  key="technology"
                  size={9}
                  country="india"
                  category="technology"
                />
              }
            />
            <Route
              exact
              path="/sports"
              element={
                <News key="sports" size={9} country="india" category="sports" />
              }
            />
            <Route
              exact
              path="/science"
              element={
                <News
                  key="science"
                  size={9}
                  country="india"
                  category="science"
                />
              }
            />
            <Route
              exact
              path="/health"
              element={
                <News key="health" size={9} country="india" category="health" />
              }
            />
            <Route
              exact
              path="/food"
              element={
                <News key="food" size={9} country="india" category="food" />
              }
            />
            <Route
              exact
              path="/education"
              element={
                <News
                  key="education"
                  size={9}
                  country="india"
                  category="education"
                />
              }
            />
            <Route
              exact
              path="/entertainment"
              element={
                <News
                  key="entertainment"
                  size={9}
                  country="india"
                  category="entertainment"
                />
              }
            />
          </Routes>
        </Router>
        <ScrollToTop />
      </div>
    );
  }
}
