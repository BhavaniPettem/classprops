import { Component } from "react";
class MovieCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
    console.log(MovieCards);
    return <>
    <div>
        <img src={this.props.src} alt={this.props.title} />
        <h1>{this.props.genre}</h1>
        <p>{this.props.description}</p>
        <p>{this.props.duration}</p>
        <p>{this.props.rating}</p>
        <p>{this.props.year}</p>
    </div>
    </>
    }
}
export default MovieCards;