import { Component } from "react";
class HotelCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
    //console.log(hotelCards);
    console.log(this.props.amenitie)
        return <div id="hotelcards">
        <h1>{this.props.title}</h1>
        <img 
        src={this.props.src} 
        alt={this.props.title}
         />
        <p>{this.props.description}</p>
        <span>📍{this.props.location}</span>
        <strong>💰{this.props.price}</strong>
        <p> 
           Rating <span>{this.props.rating}</span>
        </p>
        <strong >amenities</strong>
        <ol >
            {this.props.ameneties.map(amenetie =>
                <li>{amenetie}</li>
            )}
        </ol>
        </div>
    }
}
export default HotelCards;