import {useState,useEffect} from 'react'

function Themeswitch() {
    const [isDark,setisDark]=useState(false)
   const toggleTheme=()=>{
    setisDark(!isDark)
   }
   useEffect(()=>{
    document.body.style.backgroundColor =isDark? "black":"white";
   })
   const buttonstyle={backgroundColor:isDark?"white":"black",
    color:isDark?"black":"white"}
   
  return (
    <div>
        <button onClick={toggleTheme} style={buttonstyle}>{isDark?"light mode":"dark mode"}</button>

    </div>
  )
}

export default Themeswitch