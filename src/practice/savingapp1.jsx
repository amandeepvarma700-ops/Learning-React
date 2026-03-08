//contains 1 - 6

import HelloWorld from "./practice/r1intro"; //here i just called the function and we need import to import from different file.
import Spread from "./practice/r3moreprops";
import Multispread from "./practice/r2multispread";
import CarInfo from "./practice/r4conditionals";
import Apps from "./practice/r5arraymethods";





const Introduction = (props) => <h1>My name is {props.name}</h1>;
const Aukaat = (props) => <h2>This world is cruel</h2>;
const Danger = ({ names }) => <h1> This works the same way, {names} </h1>;
const Numbers = ({ num }) => {
  return (
    <div>
      <h3>We pass numbers like {num} using curly braces</h3>
      <h4>
        Ofc we can also add using string as Js has a property called type
        cohersion
      </h4>
    </div>
  );
};
const Result = ({ fail }) => (
  <h1>{fail ? "You Failed the exam" : "you somhow passed"}</h1>
);
//<Product category="groceries" isDeliverable={true} isOutOfStock={false} />; -- this one is for boolean we can just write isDeliverable category = "groceries" for showing true and false just like above

//we can also pass object and even the style - inline css is also an object.

//children property
const Box = ({ children }) => (
  <div
    style={{
      padding: 70,
      border: "1px solid lightblue",
      width: "max-content",
    }}
  >
    {children}
  </div>
);







//impliment everything.
function App() {
  {/*This way we can add comments inside a jsx - look jsx always begin with capital letter
     */}
  const mark = 100;
  const min = 20;
  return (
    <div>
      <h1 style={{ backgroundColor: "red" }}>Hello 👋</h1>
      <Introduction name="John Doe" />
      <Aukaat />
      <HelloWorld />
      <Danger names="Amandeep" />
      <Numbers num={100} />
      <Result fail={mark < min} />
      <Box>
        <h1>Hi, 👋 </h1>
        <p>Lets learn React</p>
      </Box>
      <Spread/>
      <Multispread/>
      <CarInfo/>
      <Apps/>
    </div>
  );
}
// export default App;
