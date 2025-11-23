import "./UserInfo.css";
const users = [
  {
    name: "Zaman Jabali",
    description: "I am a frontend developer having knowledge in & html",
    imageUrl:
      "https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg",
  },
  {
    name: "mohammed yusuf",
    description: "I am a backend developer having knowledge in node & express",
    imageUrl:
      "https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg",
  },
  {
    name: "mustafa ahmed",
    description: "I am a fullstack developer having knowledge in mern stack",
    imageUrl:
      "https://images.pexels.com/photos/1819483/pexels-photo-1819483.jpeg",
  },
  {
    name: "ismail hussen",
    description: "I am a graphic designer having knowledge in figma & ps",
    imageUrl:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg",
  },
  {
    name: "hameed abdi",
    description: "I am a data scientist having knowledge in python & r",
    imageUrl:
      "https://images.pexels.com/photos/771742/pexels-photo-771742.jpeg",
  },
  {
    name: "ahmed salim",
    description: "I am a mobile developer having knowledge in flutter & dart",
    imageUrl:
      "https://images.pexels.com/photos/3778876/pexels-photo-3778876.jpeg",
  },
];
function UserList2() {
  return (
    <div className="row">
      {users.map((user) => (
        <div className="card w400 mx-auto col-md-4 mb-3">
          <img src={user.imageUrl} className="card-img-top" alt="..." />
          <div className="card-body">
            <h5 className="card-title text-primary">{user.name} </h5>
            <p className="card-text text-warning">
              {user.description}
            </p>
            <a href="#" className="btn btn-danger">
              Get more details
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
export default UserList2;
