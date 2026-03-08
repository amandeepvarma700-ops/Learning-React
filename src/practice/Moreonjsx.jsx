//insted of normal space we can use `&nbsp;` for non-breaking white space
//in jsx we can also add space using {" "}
//import { Fragment } from "React";  --> is used to implement multiple element to one variable.
// then we use <Fragment> </Fragment> or instead of importing and using we can just use <> </>

// import { Fragment } from "React"; - to be written in app.jsx
const Note = ({ title, date, body }) => (
    <>
    <h1>{title}</h1>
    <h2>Drafted on: {date}</h2>
    <p className="blue-background" >{body}</p>
  </>
);
//for map method shorter syntax is not applicable so we use Frgmaent


const Speedometer = ({ currentSpeed }) => {
  let warningMessage;
  if (isHighway) {
    warningMessage = checkHighwayLimit(currentSpeed);
  } else {
    warningMessage = checkCityLimit(currentSpeed);//its an expression. not a statement.
  }

  return (
    <>
      <h1>Current Speed: {currentSpeed}</h1>
      <p>{warningMessage}</p>
    </>
  );
};

// this method is to  use statements inside the curly  braces we cannot directly use but we can use it this way. its obvious i mean that's how we are doing it. any way ...


//Concept - Babel in react is a javascript compiler that converts JSX into JavaScript.
