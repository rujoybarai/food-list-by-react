import 'bootstrap/dist/css/bootstrap.min.css';

import './App.css'
import Container from './components/Container';
import Heading from './components/Heading';
import Item from './components/Item';
import FoodInput from './components/FoodInput';
// import ShowText from './components/ShowText';
import React, {  useState } from 'react'





function App() {
    // let textStateArr = useState("Food input");

    // let textToShow = textStateArr[0];
    // let setTextState = textStateArr[1];

     const [foodItems, setFoodItems] = useState([ 'Apple', 'Banana', 'Orange', 'Mango', 'Pineapple']);
  

 
    const clickIt  = ((e) => {
        if(e.key === "Enter"){
          let newItem=e.target.value;
          let NewFoodIems =[...foodItems,newItem];
        
           setFoodItems(NewFoodIems);
          e.target.value="";

        }
    })
  
  return (

    <Container>
      <Heading></Heading>
      <FoodInput texts={clickIt}></FoodInput>
      {/* <ShowText textShow={textToShow}></ShowText> */}
      <Item food={foodItems}></Item>
 </Container>
  

  )
}

export default App
