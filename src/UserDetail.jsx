import { Link, useParams } from "react-router"

export default function UserDetail(){

    const paramData= useParams();
    console.log(paramData.id);
    return(
        <div style={{ margin:"20px" }}>
        <h1>User Detail Page</h1>
        <h2> User Id is: {paramData.id}</h2>
        <h3><Link to="/users">Back</Link></h3>
        </div>
    )
}