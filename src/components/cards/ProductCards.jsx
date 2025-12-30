import { Component } from "react";
class ProductCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
    console.log(ProductCards);
    return <div className="productcards">
        <img src={this.props.src} alt={this.props.alt}/>
        <h1>{this.props.title}</h1>
        <p>{this.props.description}</p>
        <p><b>Brand:{this.props.brand}</b></p>
        <p><b>Price:{this.props.price}</b></p>
    </div>
    }
}
export default ProductCards;