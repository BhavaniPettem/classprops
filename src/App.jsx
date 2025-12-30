import { Component} from "react";
import {cardDetails,hotelCards} from "./data";
import Child from "./Child";
import Cards from "./Cards";
import DefaultProps from "./DefaultProps";
class App extends Component{
  render(){
    return (
      <>
      {/* <Cards 
        imgSrc={cardDetails[0].imgSrc}
        imgAlt={cardDetails[0].imgAlt}
        title={cardDetails[0].title}
        description={cardDetails[0].title}
      />
      <Cards
        imgSrc={cardDetails[1].imgSrc}
        imgAlt={cardDetails[1].imgAlt}
        title={cardDetails[1].title}
        description={cardDetails[1].title}
      />
      <Cards 
       imgSrc={cardDetails[2].imgSrc}
        imgAlt={cardDetails[2].imgAlt}
        title={cardDetails[2].title}
        description={cardDetails[2].title} 
      /> */}
    {/* {cardDetails.map(res => (
      <Cards imgSrc={res.imgSrc} imgAlt={res.imgAlt} title={res.title} description={res.description}/>
     ))} */}
     {/* <Child 
      ename={"Bhavani"} 
      age={20}
      present={true}
      otherdetails={null}
      skills={["java","python"]}
      empaddress={{area:"kphb",street:"brandfactory"}}
      empdata={function() {console.log("hello")}}
      /> */}
      {/* <Child ename={"Varma"} age={22}/>
      <Child ename={"BhavaniVarma"} age={21}/> */}
     {/* <Cards/> */}
     <DefaultProps mobileNumber={9989859856} userName="Bhavani_varma"/>
    </>
      );
  }
}
export default App;