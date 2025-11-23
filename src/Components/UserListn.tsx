import { Link } from "react-router-dom";
const users = [
  {
    id: "1",
    name: "alice",
    email: "alice@email.com",
  },
  {
    id: "2",
    name: "alina",
    email: "alina@email.com",
  },
  {
    id: "3",
    name: "aliya",
    email: "aliya@email.com",
  },
  {
    id: "4",
    name: "alyas",
    email: "alyas@email.com",
  },
  {
    id: "5",
    name: "sahal",
    email: "sahal@email.com",
  },
  {
    id: "6",
    name: "salim",
    email: "salim@email.com",
  },
];
function UserListn() {
  return (
    <div className="border border-danger mx-auto w400">
      <h2 className="text-primary"> User List</h2>
      <ul className="list-group">
        {users.map((user) => (
          <li className="list-group-item">
            <Link to={`/user/${user.id}`}>{user.name}</Link>
            <h3 className="text-danger"> {user.name}</h3>
            <h4 className="text-warning">{user.email}</h4>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default UserListn;
