// import viteLogo from '/vite.svg'
//to create a new project - npm create vite@latest 
import { useState,useEffect,useRef } from "react";
import './App.css'


function App(){
  const [count, setCount] = useState(0)//0 is the initial value.
  const a = useRef(0)
  let ref = useRef()

  //use case 1
  useEffect(()=>{
    a.current = a.current + 1
    console.log(`rerendering and the value of a is ${a.current}`)
    ref.current.style.color = "red"
    ref.current.style.backgroundColor = "blue"
  })

//Note - whenever we are changing count it rerenders the code. But accross rerenders the value will persist. No reinialization of code.
  

  return (
    <>
     
      <div>The count is {count}</div>
      <button ref = {ref} onClick={()=> setCount(count+1)} > Update count</button>
{/*Due to this  ref we donot need any more DOM manipulation. we can make changes in it as it is*/}
    </>
  )
}

// export default App



//look react official website is freaking good do check it out for any misunderstanding, trustt me you will enjoy.