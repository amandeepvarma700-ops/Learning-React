
const Button = ({ label, ...styleProps }) => (
  <button
    style={{
      ...styleProps,
      
      width: 100,
      height: 30,
      display: "block",
      marginBottom: 20,
    }}
  >
    {label}
  </button>
);

const Spread = () => (
    <div>
    <Button label="Cancel"
    borderWidth = {0}
    borderRadius= {10}
    borderColor = "orange"
    />
    <Button
      backgroundColor="lightgreen"
      borderRadius={15}
      borderWidth={0}
      borderColor = "red"
      label="Submit"
      />
    <Button
      backgroundColor="red"
      borderWidth={0}
      color="white"
      label="Delete"
    />
  </div>
);


export default Spread;

//with this stylel props i can give rest of the property the same things


