import { useState } from "react"

export default function Counter(){
    const [count,setCount]=useState(0)
    const handelAdd=()=>{
        const newCount=count+1;
        setCount(newCount);
        if(newCount===50 || newCount===100){
            alert("Congratulation")
        }
    }

    const counterStyle={
        border:"1px solid goldenrod",
        borderRadius:"20px",
        margin:"10px"
    }
    return(
        <div style={counterStyle}>
            <p>Count:{count}</p>
            <button onClick={handelAdd}>Add</button>
        </div>
    )
}