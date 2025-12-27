import 'bootstrap/dist/css/bootstrap.min.css';

import './App.css'
import Container from './components/Container';
import Heading from './components/Heading';
import Item from './components/Item';
import FoodInput from './components/FoodInput';
import ShowText from './components/ShowText';
import { useState } from 'react';




function App() {
    let textStateArr = useState("Food input");

    let textToShow = textStateArr[0];
    let setTextState = textStateArr[1];
 
    const clickIt  = ((e) => {
        setTextState(e.target.value);
    })
  
  return (

    <Container>
      <Heading></Heading>
      <FoodInput texts={clickIt}></FoodInput>
      <ShowText textShow={textToShow}></ShowText>
      <Item></Item>
 </Container>
  

  )
}

export default App
