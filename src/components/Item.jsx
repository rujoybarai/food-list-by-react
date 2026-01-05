import { useState } from "react";


export default function Item({ food }) {

  

   const  clickBtn=({item,e})=>{
   
    e.target.style.backgroundColor = 'lightgreen';
    let newActiveBtn=[...activeBtn,item ];
    setActiveBtn(newActiveBtn);

   }

   let [activeBtn, setActiveBtn] =useState([]);
   

  return (
  <>
  <div className="card" style={{width: 18 + "rem"}}>
  <ul className="list-group list-group-flush">
    {food.map((item) =>
    <li className={`list-group-item ${activeBtn.includes(item) ? 'active' : ''}`} key={item} >{item}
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
