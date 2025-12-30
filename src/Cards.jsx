import { Component } from "react";
import HotelCards from "./components/cards/HotelCards";
import FoodCards from "./components/cards/FoodCards";
import MovieCards from "./components/cards/MovieCards";
import ProductCards from "./components/cards/ProductCards";
import { foodCards, hotelCards,movieCards,productCards} from "./data";
export default class Cards extends Component{
    constructor(props)
    {
       super(props);
    }
    render(){
        console.log(hotelCards);
       // console.log(this.props)
        return <>
            {/* // <div>
            //     <img src={this.props.imgSrc} alt="{this.props.imgAlt}" style={{width:"100px"}} />
            //     <h1>{this.props.title}</h1>
            //     <p>{this.props.description}</p>
            // </div> */}
        <h1>HOTELCARDS</h1>
        <div className="cardcontainer">
            {hotelCards.map(hotelCards=>{
            return <HotelCards title={hotelCards.title} src={hotelCards.imgSrc}
             description={hotelCards.description}
             price={hotelCards.pricePerNight} rating={hotelCards.rating}
              location={hotelCards.location} ameneties={hotelCards.amenities}/>
        })}
        </div>
        <div className="cardcontainer">
            {foodCards.map(foodCards=>{
            return <FoodCards title={foodCards.title} src={foodCards.imgSrc}
             description={foodCards.description}
             price={foodCards.price} rating={foodCards.rating}
              isVeg={foodCards.veg} />
        })}
        </div>
       <div className="cardcontainer">
       {movieCards.map(movieCards=>{
            return <FoodCards title={movieCards.title} src={movieCards.imgSrc}
             description={movieCards.description} genre={movieCards.genre}
             duration={movieCards.duration} rating={movieCards.rating}
              year={movieCards.releaseYear} />
            
        })}
       </div>
       <div className="cardcontainer">
            {productCards.map(productCards=>{
            return <ProductCards title={productCards.title}
            src={productCards.imgSrc} description={productCards.description}
            brand={productCards.brand} price={productCards.price} 
            rating={productCards.rating} stock={productCards.inStock}
            />
            })}
       </div>
    </>   
    }
}