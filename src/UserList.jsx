import { Link } from "react-router"

export default function UserList() {
    const userData = [
        {
            id: 1,
            name: "Apple"
        },
        {
            id: 2,
            name: "SamSung"
        },
        {
            id: 3,
            name: "Microsoft"
        },
        {
            id: 4,
            name: "Google"
        },
        {
            id: 5,
            name: "Facebook"
        },
        {
            id: 6,
            name: "Twitter"
        },
    ]
    return (
        <div style={{ margin:"20px" }}>
            <h1>Users List Page</h1>

            {
                userData.map((item) => (
                    <div>
                        <h4><Link to={"/users/"+item.id}>{item.name}</Link></h4>
                    </div>
                ))
            }
        </div>
    )
}