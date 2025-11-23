import "./UserInfo.css";
const Users = [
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
function UserList3() {
  return (
    <table className="table">
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">First</th>
          <th scope="col">Last</th>
          <th scope="col">Handle</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">1</th>
          <td>Mark</td>
          <td>Otto</td>
          <td>@mdo</td>
        </tr>
        <tr>
          <th scope="row">2</th>
          <td>Jacob</td>
          <td>Thornton</td>
          <td>@fat</td>
        </tr>
        <tr>
          <th scope="row">3</th>
          <td>John</td>
          <td>Doe</td>
          <td>@social</td>
        </tr>
      </tbody>
    </table>
  );
}
export default UserList3;
