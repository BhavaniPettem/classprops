import { Component } from "react";
export default class DefaultProps extends Component{
constructor(props){
    super(props);
}
static defaultProps = {
    email:"bhavanipettem@gmail.com",
    gender:"F"
}
render(){
    console.log(this.props);
    return <div id="email">{this.props.email}</div>
}
}