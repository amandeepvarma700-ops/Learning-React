const USERS = [
  {
      id:1,
      name: "Sid Anderson",
      email: "sid@example.com",
      profileUrl: "https://i.pravatar.cc/150?img=12",
      isActive: true,
    },
    {
    id:2,
    name: "Ava Park",
    email: "ava@example.com",
    profileUrl: "https://i.pravatar.cc/150?img=5",
    isActive: true,
},
{
    id:3,
    name: "Liam Park",
    email: "liam@email.com",
    profileUrl: "https://i.pravatar.cc/150?img=14",
    isActive: false,
},
{
    id:4,
    name: "Max Wilson",
    email: "max@email.com",
    profileUrl: "https://i.pravatar.cc/150?img=17",
    isActive: true,
    
  },
];

const Apps = () => (
  <div style={{ display: "flex" }}>
    {USERS
        .filter(user => user.isActive)
    .map(user => (
      <User {...user} key={user.id} /> //take individual object and call user in each, user passes the arrays as props which  User uses as object
    ))
    }
    
  </div>
);

const User = ({ name, email, profileUrl }) => (
  <div
    style={{
      border: "1px solid black",
      width: 150,
      margin: 5,
      overflowWrap: "anywhere",
    }}
  >
    <img alt={name} src={profileUrl} />
    <div style={{ padding: 5 }}>
      <strong>{name}</strong>
      <p>{email}</p>
    </div>
  </div>
);

export default Apps;