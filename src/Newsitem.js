import React, { Component } from "react";
import noimage from './components/noimage.png'

export class Newsitem extends Component {
  render() {
    let {title,description,imageurl,link}=this.props;
    return (
      <div className="my-8">
        <section className="card" style={{maxWidth: '23rem',width:'23rem',height:'13rem'}}>
          <img src={imageurl?imageurl:noimage} className="card-img-top" alt="not found" style={{maxHeight:'13rem'}}/>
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
