import "./App.css";
import Navbar from "./components/Navbar";
import React, { Component } from "react";
import News from "./components/News";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import LoadingBar from "react-top-loading-bar";

export default class App extends Component {
  apiKey = process.env.REACT_APP_NEWS_API;

  state = {
    progress: 0,
  };

  setProgress = (progress) => {
    this.setState({ progress: progress });
  };

  render() {
    return (
      <div>
        <Router>
          <Navbar />
          <LoadingBar
            color="#fb0c7f"
            progress={this.state.progress}
            shadow={true}
            height={3}
          />
          <Routes>
            <Route
              exact
              path="/"
              element={
                <News
                  setProgress={this.setProgress}
                  apiKey={this.apiKey}
                  key="top"
                  size={9}
                  country="india"
                  category="top"
                />
              }
            />
            <Route
              exact
              path="/business"
              element={
                <News
                  setProgress={this.setProgress}
                  apiKey={this.apiKey}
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
                  setProgress={this.setProgress}
                  apiKey={this.apiKey}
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
                  setProgress={this.setProgress}
                  apiKey={this.apiKey}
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
                <News
                  setProgress={this.setProgress}
                  apiKey={this.apiKey}
                  key="sports"
                  size={9}
                  country="india"
                  category="sports"
                />
              }
            />
            <Route
              exact
              path="/science"
              element={
                <News
                  setProgress={this.setProgress}
                  apiKey={this.apiKey}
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
                <News
                  setProgress={this.setProgress}
                  apiKey={this.apiKey}
                  key="health"
                  size={9}
                  country="india"
                  category="health"
                />
              }
            />
            <Route
              exact
              path="/food"
              element={
                <News
                  setProgress={this.setProgress}
                  apiKey={this.apiKey}
                  key="food"
                  size={9}
                  country="india"
                  category="food"
                />
              }
            />
            <Route
              exact
              path="/education"
              element={
                <News
                  setProgress={this.setProgress}
                  apiKey={this.apiKey}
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
                  setProgress={this.setProgress}
                  apiKey={this.apiKey}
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
