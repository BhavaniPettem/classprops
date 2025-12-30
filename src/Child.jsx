import { Component } from "react";

export default class Child extends Component{
    constructor(props){
    super(props)
    }
    render(){
        console.log(this.props);
        return(
            <div>
                <p>My name is {this.props.ename} age is {this.props.age} is passed {this.props.present} skill is {this.props.skills[1]} street is {this.props.empaddress.street} {this.props.empdata()} </p>
            </div> 
        );
            
        }
    }
