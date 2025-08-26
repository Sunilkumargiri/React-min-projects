import './App.css'

import Product1 from './Product1'

function App1() {
  let styles={
    display: "flex",
    flexWrap: "warp",
    justifyContent:"center",
  }
  

  return (
    <div style={styles} >
      <>
        <Product1 title={"Logitech MX Maxter"} qual={"800 DPI"} fun={"5 Programmable Buttons"} oldprice={12495} newprice={8999}/>
        <Product1 title={"Apple Pencile(2nd Gen)"} qual={"Intutive Touch Surface"} fun={"Designed for iped"} oldprice={11900} newprice={8999}/>
        <Product1 title={"Zebronics"} qual={"Designed for ipad"} fun={"Intutive Touch Surface"} oldprice={1599} newprice={899}/>
        <Product1 title={"Petronic Toad"} qual={"wireless Orientation"} fun={"Optical Orintation"} oldprice={599} newprice={278}/>    
      </>
    </div>
  )
}

export default App1
