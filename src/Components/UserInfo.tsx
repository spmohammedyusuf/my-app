import "./UserInfo.css";
const user = 
  {
    name: "Zaman Jabali",
    description: "I am a frontend developer having knowledge in js & html",
    imageUrl:
      "https://images.pexels.com/photos/1704488/pexels-photo-1704488.jpeg",
  };
function UserInfo() {
  return (
    <div className="card w400 mx-auto">
      <img src={user.imageUrl} className="card-img-top" alt="..." />
      <div className="card-body">
        <h5 className="card-title text-primary">{user.name} </h5>
        <p className="card-text text-warning">
          {user.description}I am a frontend developer having knowledge in js &
          html
        </p>
        <a href="#" className="btn btn-danger">
          Get more details
        </a>
      </div>
    </div>
  );
}
export default UserInfo;
