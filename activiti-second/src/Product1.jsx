import React from 'react'
import './Product1.css'

const Product1 = ({title,qual,fun,oldprice,newprice}) => {
  let prz={
    textDecorationLine:"line-through"
  }
  let oldprices={
   fontWeight:"bold",
  
  }
  let bc={
     backgroundColor:"#e0c367",
     borderBottomLeftRadius:"14px",
     borderBottomRightRadius:"14px",
  }
  return (
    <div className="boxes">
    <h2>{title}</h2>
    <h3>{qual}</h3>
    <p>{fun}</p>
    <div style={bc}>
    <span style={prz}>{oldprice} </span>
    &nbsp;&nbsp;
    <span style={oldprices}>{newprice}</span>
    </div>
    
    </div>
  )
}

export default Product1