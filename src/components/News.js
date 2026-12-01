import React, { Component } from "react";
import Newsitem from "../Newsitem";

export class News extends Component {
  constructor() {
    super();
    this.state = {
      articles: [],
      loading: false,
    };
  }
  async componentDidMount(){
    let url="https://newsdata.io/api/1/latest?apikey=pub_2982bb8d4d6d47b3933df50c18fe0f5e";
    let data= await fetch(url);
    let parsedData= await data.json();
    this.setState({articles:parsedData.results || []})
  }
  render() {
    return (
      <div className="container my-3">
        <h2>Samvaad-Samachar - Top Headlines</h2>
        <div className="row row-gap-5">
        {this.state.articles.map((element)=>{
          return <div className="col-4 my-5" style={{marginBottom:"17rem"}} key={element.article_id}>
            <Newsitem
              title={element.title?element.title.slice(0,40):""}
              description={element.description?element.description.slice(0,88):""}
              imageurl={element.image_url?element.image_url:""}
              link={element.link?element.link:""}
            />
          </div>
        })}
        </div>
      </div>
    );
  }
}

export default News;
