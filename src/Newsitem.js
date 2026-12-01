import React, { Component } from "react";

export class Newsitem extends Component {
  render() {
    let {title,description,imageurl,link}=this.props;
    return (
      <div className="my-8">
        <section className="card" style={{maxWidth: '350px',width:'350px',height:'200px'}}>
          <img src={imageurl?imageurl:"https://i.obozrevatel.com/news/2026/12/1/2571233-bethenny-frankel.webp?size=1280x720"} className="card-img-top" alt="not found" />
          <div className="card-body">
            <h4 className="card-title">{title}...</h4>
            <p className="card-text">{description}...</p>
            <a rel="noreferrer" href={link} target="blank" className="btn-text theme-dark">
              Read More
            </a>
          </div>
        </section>
      </div>
    );
  }
}

export default Newsitem;
