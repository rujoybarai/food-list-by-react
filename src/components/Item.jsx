import React from 'react'

export default function Item() {

   const foodItems = ['Apple', 'Banana', 'Orange', 'Mango', 'Pineapple', 'Grapes', 'Strawberry', 'Watermelon', 'Peach', 'Cherry'];
   const  clickBtn=({item,e})=>{
    console.log(`Item ${item} purchased`);
    e.target.style.backgroundColor = 'lightgreen';
   }

  return (
  <>
  <div className="card" style={{width: 18 + "rem"}}>
  <ul className="list-group list-group-flush">
    {foodItems.map((item) =>
    <li className="list-group-item" key={item}>{item}
    <button id='btn'
    onClick={(e) => clickBtn({item,e})}
    
    >Buy</button>
    
    </li>
    
    
    )} 
  </ul>
 
</div>
  </>

  )
}
