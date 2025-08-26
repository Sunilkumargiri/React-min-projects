import React from 'react'
import { useState } from 'react'

const Board = () => {
    let [moves,setmoves ]=useState({ blue:0,red:0,green:0,yellow:0});
    let updateblue=()=>{
        setmoves((premoves)=>{
            return{...premoves,blue: premoves.blue+1}
        })
    }
    let updategreen=()=>{
        setmoves((premoves)=>{
            return{...premoves,green: premoves.green+1}
        })
    }
    let updatered=()=>{
        setmoves((premoves)=>{
            return{...premoves,red: premoves.red+1}
        })
    }
    let updateyellow=()=>{
        setmoves((premoves)=>{
            return{...premoves,yellow: premoves.yellow+1}
        })
    }
  return (
    <div>
        <p>Count={moves.blue}</p>
        <button style={ {backgroundColor:"blue"}} onClick={updateblue}>+1</button>
        <p>Count={moves.green}</p>
        <button style={ {backgroundColor:"green"}} onClick={updategreen}>+1</button>
        <p>Count={moves.yellow}</p>
        <button style={ {backgroundColor:"yellow" , color:'black'}} onClick={updateyellow}>+1</button>
        <p>Count={moves.red}</p>
        <button style={ {backgroundColor:"red"}} onClick={updatered}>+1</button>
    </div>
  )
}

export default Board