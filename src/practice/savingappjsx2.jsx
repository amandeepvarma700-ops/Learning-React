// import viteLogo from '/vite.svg'
//to create a new project - npm create vite@latest //ofc it will take space so for now we will collect in one place or we can make multiple imports.
import { useState,useEffect,useRef } from "react";
import './App.css'
import js from "@eslint/js";
import Navbar from "./practice/Navbar";

function App(){
  const [count, setCount] = useState(0)//0 is the initial value.
  const [first, setFirst] = useState(0)
  const [color, setColor] = useState(0)
//run on every render
  useEffect(()=>{
    alert("first")
    
  })

  //case 1 --> run on starting of page
  useEffect(()=>{
    alert("second")
   
  },[])

//case only when certain values change
  
  useEffect(()=>{
    alert("Third")
    setColor(color+1)
  }, [count])


  useEffect(()=>{
    alert("Fourth")
  }, [first])

 


  return (
    <>
      <Navbar color = {"good"+"blue"+color}/>
      <div>The count is {count}</div>
      <button onClick={()=> setCount(count+1)} > Update count</button>

    </>
  )
}

// export default App