import React, { use, useState } from "react";

 export const Todo = () =>{

const [data,setdata]=useState();
const[shoedata,setshowdata]=useState([""]);


const handlechange=()=>{
   if(setdata !==""){
    setshowdata([...shoedata,data])
  
   }
 
    
};

    return(
  <div className="body">
 <div className="todo">
 <div className="header">
    <h1 className="h1">Todo App</h1>
 </div>
<div className="inputdiv">
     <input type="text"placeholder="Add your task" className="input" onChange={((e)=>setdata(e.target.value))}/>
</div>
<div className="btndiv">
    <button className="btn" onClick={()=>handlechange()}>Add task</button>
</div>
        <div className="mt-4 space-y-2">
          {shoedata.map((item, index) => (
            <div
              key={index}
              className="p-3 bg-green-200 rounded shadow text-lg font-medium"
            >
              {item}
            </div>
          ))}
        </div>

 </div>

  </div>
    )
}