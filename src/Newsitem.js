import React, { Component } from "react";
import noimage from "./components/noimage.png";

export class Newsitem extends Component {
  render() {
    let { title, description, imageurl, link, creator, pubDate, source_name } =
      this.props;
    return (
      <div className="my-8">
        <section
          className="card"
          style={{ maxWidth: "23rem", width: "23rem", height: "13rem" }}
        >
          <img
            src={imageurl ? imageurl : noimage}
            className="card-img-top"
            alt="not found"
            style={{ maxHeight: "13rem" }}
          />
          <div className="card-body">
            <h4 className="card-title">
              {title}...<span class="badge theme-success">New</span>
              <span
                class="position-absolute top-0 translate-middle badge rounded-pill border border-bg theme-danger"
                style={{ zIndex: 1000, left: "90%" }}
              >
                {source_name}
              </span>
            </h4>
            <p className="card-text">{description}...</p>
            <p className="card-text">
              <small className="text-muted">
                By: {creator} <br />
                On: {new Date(pubDate).toGMTString()}
              </small>
            </p>
            <a
              rel="noreferrer"
              href={link}
              target="blank"
              className="btn-text theme-dark"
            >
              Read More
            </a>
          </div>
        </section>
      </div>
    );
  }
}

export default Newsitem;
