//we can use if-else very normally inside the function - not talking about the app funciton ok
const Car = ({ speed }) => {
  if(speed>=60){
  return (<p style= {{color: "red"}}> Over the speed limit!</p>)
  }
  
    return (<p> Under the speed limit</p>)
  
};

const CarInfo = () => (

<div>
  <Car speed={58} />
  <Car speed={90} />
  <Car speed={20} />
</div>
);

export default CarInfo;


//for using ternary operator we only need one line -  <li>{isFavorite ? `${name}  ⭐️️` : name}</li>

// Replace STATUS with desired value
// const Status = ({ name, isOnline }) => <p>{name} is {isOnline?"Online":"Offline"}</p>;

// const UserStatusList = () => (

// <div>
//   <Status isOnline={false} name="Oliver" />
//   <Status isOnline name="Eve" />
// </div>
// );

// export default UserStatusList;



/*Note - we should avoid using numbers at left side as if it will be 0 it renders 0 to the DOM
To avoid this issue, make sure to use comparison operators (>, <, ===, etc.) or double negation (!!) on the left-hand side. This will ensure that the expression is evaluated as a boolean when LHS is falsy. */