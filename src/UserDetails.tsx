import { useParams} from "react-router-dom";

function UserDetails() {
    const params = useParams();
    return (
        <div>
            <h2 className="text-success"> User Details Page</h2>
            <p className="text-danger"> User ID: {params.userId} </p>
        </div>
    );
}
export default UserDetails;