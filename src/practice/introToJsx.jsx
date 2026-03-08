// const CARD_REACT_ELEMENT = (
//   const HelloWorld = () => <h1 className="headerBlock">Hello World!</h1>;
// ); - we are importing as a variable that's why we need like {car...}

// export default CARD_REACT_ELEMENT ;
const HelloWorld = () => (
  <h1 className="headerBlock">Hello World!</h1>
);//here we are using it as a function so in app.jsx we are uisng like a tag

export default HelloWorld;