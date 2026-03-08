const Settings = ({ theme:appearance = "dark",language,isNotificationEnabled }) => {
    //Here also we are using renaming
    //here we can also give default value
  return (
    <div>
      <h2>theme: {appearance}</h2>
      <p>Language: {language}</p>
      <h1 style={{color: "red"}}>notification: {isNotificationEnabled}</h1>
    </div>
  );
};


const Multispread = () => {
  const defaultSettings = {
  theme: "light",
  language: "English",
};

const userSettings = {
  theme: "dark",
  isNotificationEnabled: "Enabled successfuly",
};

//   return <User email={admin.email} name={admin.name} />;
  //we always have to right each name so instead we can use the spread 
  return <Settings {...defaultSettings} {...userSettings} />
  //agar yahan kuch extra add bhi karsakte hain.
  //we can also pass multiple spread
  
};

export default Multispread;