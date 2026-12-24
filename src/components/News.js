import React, { Component } from "react";
import Newsitem from "../Newsitem";
import Spinner from "./Spinner";
import PropTypes from "prop-types";
import InfiniteScroll from 'react-infinite-scroll-component';
export class News extends Component {
  static propTypes = {
    country: PropTypes.string,
    size: PropTypes.number,
    category: PropTypes.string,
  };
  static defaultProps = {
    country: "india",
    size: 9,
    category: "top",
  };
  capitalize = (str) => {
    if (!str) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      loading: false,
      nextPage: null,
      pageTokens: [null],
      pageIndex: 0,
      totalResults:0
    };
    document.title = `${this.capitalize(this.props.category)} - Samvaad-Samachar`;
  }
  fetchNews = async (token) => {
    this.props.setProgress(10);
    this.setState({ loading: true });
    let url = `https://newsdata.io/api/1/latest?apikey=pub_2982bb8d4d6d47b3933df50c18fe0f5e&country=${this.props.country}&size=${this.props.size}&category=${this.props.category}`;
    if (token) {
      url += `&page=${token}`;
    }
    let data = await fetch(url);
    this.props.setProgress(30);
    let parsedData = await data.json();
    this.props.setProgress(70);
    this.setState({
      articles: parsedData.results || [],
      nextPage: parsedData.nextPage || null,
      loading: false,
      totalResults:parsedData.totalResults
    });
    this.props.setProgress(100);
  };
  componentDidMount() {
    this.fetchNews(null);
  }
  // async componentDidMount() {
  //   let url =
  //     "https://newsdata.io/api/1/latest?apikey=pub_2982bb8d4d6d47b3933df50c18fe0f5e&q=india";
  //   let data = await fetch(url);
  //   let parsedData = await data.json();
  //   this.setState({ articles: parsedData.results || [] });
  // }
  // handleNextClick = async () => {
  //   if (!this.state.nextPage) return;

  //   const newIndex = this.state.pageIndex + 1;
  //   const tokens = [...this.state.pageTokens];
  //   tokens[newIndex] = this.state.nextPage; // save the token for this new page

  //   this.setState({ pageIndex: newIndex, pageTokens: tokens });
  //   await this.fetchNews(this.state.nextPage);
  // };

  // handlePrevClick = async () => {
  //   if (this.state.pageIndex === 0) return;

  //   const newIndex = this.state.pageIndex - 1;
  //   this.setState({ pageIndex: newIndex });
  //   await this.fetchNews(this.state.pageTokens[newIndex]);
  // };

  fetchMore = async () => {
  if (!this.state.nextPage) return;

  let url = `https://newsdata.io/api/1/latest?apikey=pub_2982bb8d4d6d47b3933df50c18fe0f5e&country=${this.props.country}&size=${this.props.size}&category=${this.props.category}&page=${this.state.nextPage}`;

  let data = await fetch(url);
  let parsedData = await data.json();

  this.setState({
    articles: this.state.articles.concat(parsedData.results || []),
    nextPage: parsedData.nextPage || null,
    totalResults: parsedData.totalResults,
  });
};
  render() {
    return (
      <div className="container my-3">
        <h1 className="text-center my-5">
          Samvaad-Samachar - Top Headlines from{" "}
          {this.capitalize(this.props.category)}
        </h1>

        {this.state.loading && this.state.articles.length === 0 && <Spinner />}
        <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMore}
          hasMore={this.state.nextPage!==null}
          loader={<Spinner/>}
          endMessage={<p style={{ textAlign: "center" }}>Loading Ho Chuka Hein...</p>}
          style={{ overflow: "hidden" }}
        >
          <div className="row row-gap-5">
            {this.state.articles.map((element,index) => {
              return (
                <div
                  className="col-4 my-5"
                  style={{ marginBottom: "20rem" }}
                  key={element.article_id + "-"+index}
                >
                  <Newsitem
                    title={element.title ? element.title.slice(0, 40) : ""}
                    description={
                      element.description
                        ? element.description.slice(0, 88)
                        : ""
                    }
                    imageurl={element.image_url ? element.image_url : ""}
                    link={element.link ? element.link : ""}
                    creator={element.creator ? element.creator : "Unknown"}
                    pubDate={
                      element.pubDate ? element.pubDate : "dates not given"
                    }
                    source_name={
                      element.source_name ? element.source_name : "Unknown"
                    }
                  />
                </div>
              );
            })}
          </div>
        </InfiniteScroll>
        {/* <div className="container d-flex justify-content-between">
          <button
            type="button"
            className="theme-inverse btn-solid btn-styled"
            onClick={this.handlePrevClick}
            disabled={this.state.pageIndex === 0 || this.state.loading}
          >
            <svg className="bi me-1" width="16" height="16" aria-hidden="true">
              <use href="#arrow-left" />
            </svg>
            &larr;Previous
          </button>
          <p>Page: {this.state.pageIndex + 1}</p>
          <button
            type="button"
            className="theme-inverse btn-solid btn-styled"
            onClick={this.handleNextClick}
            disabled={!this.state.nextPage || this.state.loading}
          >
            <svg className="bi me-1" width="16" height="16" aria-hidden="true">
              <use href="#arrow-left" />
            </svg>
            Next&rarr;
          </button>
        </div> */}
      </div>
    );
  }
}
export default News;
