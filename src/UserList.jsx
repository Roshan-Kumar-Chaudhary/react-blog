import { Link } from "react-router"

export default function UserList({ usersData }) {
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
        <div style={{ margin: "20px" }}>
            <h1>Users List Page</h1>

            {
                userData.map((item, index) => (
                    <div key={index}>
                        <h4><Link to={"/users/" + item.id}>{item.name}</Link></h4>
                    </div>
                ))
            }
            <hr />
            <h1>Users List fetched from the API</h1>
            <ul className="user-list user-list-head">
                <li>First Name</li>
                <li>Last Name</li>
                <li>Age</li>
            </ul>
            {usersData && usersData.map((user, index) => (
                <div key={index}>
                    <ul className="user-list">
                        <li><Link to={`/users/${user.id}/${user.firstName}`}>{user.firstName}</Link></li>
                        <li>{user.lastName}</li>
                        <li>{user.age}</li>
                    </ul>
                </div>
            ))}
        </div>
    )
}