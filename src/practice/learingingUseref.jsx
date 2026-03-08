import React , {useEffect} from 'react'

const Navbar = ({color}) => {
  useEffect(()=>{
    alert("Color was changed")
  },[color])
//example of clean up function.
   useEffect(()=>{
    alert("First render of app.jsx")

    return () =>{
      alert("Component was unmounted")
    }
  },[])


  return (
    <div>
        I am a navbar {color} color heheh....
    </div>
  )
}


export default Navbar