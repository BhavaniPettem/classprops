import { Component } from "react";
//import { foodCards } from "../../data";
class FoodCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props);
        return <>
        <div id="foodcards">
        <img src={this.props.src} alt={this.props.alt} />
        <h1>{this.props.title}</h1>
        <p>{this.props.description}</p>
        <p> 
           Rating <span>{this.props.rating}</span>
        </p>
        <strong>💰{this.props.price}</strong>
        </div>
        </>
    }
}
export default FoodCards;