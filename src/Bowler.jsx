import { useState } from "react"

export default function Bowler(){

    const [bowl,setBowl]=useState(0)
    const updateBowl=()=>{
        const updateCount=bowl+1;
        setBowl(updateCount);
    }
    const bowlerStyle={
        margin:"10px",
        padding:"10px",
        border:"1px solid green",
        borderRadius:"20px"
    }
    return(
        <div style={bowlerStyle}>
            <p>Count:{bowl}</p>
            <button onClick={updateBowl}>Bowl</button>
        </div>
    )
}