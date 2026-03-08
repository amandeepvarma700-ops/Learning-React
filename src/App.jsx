import { useEffect, useState, useRef } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [showbtn, setShowBtn] = useState(false);
  const [sabji, setsabjis] = useState([
    {
      title: "Red one - tomato",
      desc: "I am a good tomato",
    },
    {
      title: "purple one - brinjal",
      desc: "I am a good brinjal",
    },
    {
      title: "Orange one - bhindi",
      desc: "Bro Bhindi is not orange",
    },
  ]);

  //component.
  const Sabji = ({ sabji }) => {
    return (
      <>
      <div className="m-4 border-3 border-purple-400">

        <div className="sabji">{sabji.title}</div>
        <div className="sabji">{sabji.desc}</div>
      </div>
      </>
    );
  };



  
  //so if we want both true and false statements we will use ternary operator but if we want to show nothing when false we can use the && operator
  return (
    <>
      {/* {showbtn?<button>Will be shown only when button is clicked</button>:"Thenga"} instead of this we can write */}

      {showbtn && (
        <button className="bg-red-800 text-white p-6 rounded-lg shadow-md w-64 text-center">
          Will be shown only when button is clicked odd number of times
        </button>
      )}
      <div className="card">
        {
          //showing all sabji - rendering list
        }
      {sabji.map(sabji=>{
        return <Sabji sabji={sabji}/>
      })}
        {
          //changing button on click
        }
        <button
          onClick={() => {
            setCount((count) => count + 1);
            setShowBtn((showbtn) => !showbtn);
          }}
        >
          
          Count is {count}
        </button>
      </div>
    </>
  );
}

export default App;
