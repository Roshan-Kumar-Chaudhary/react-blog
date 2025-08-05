import UserInfo from "./userLoop"

function UserLoop() {

    const userData = [
        {
            name: "Radhika Chaudhary",
            email: "radhika2020chaudhary@gmail.com",
            age: "24",
            id: 1
        },
        {
            name: "Roshan Chaudhary",
            email: "roshan2020chaudhary@gmail.com",
            age: "25",
            id: 2
        },
        {
            name: "Prabina khatri",
            email: "prabina2020chaudhary@gmail.com",
            age: "20",
            id: 3
        },
        {
            name: "Parbati Acharya",
            email: "parbati2020chaudhary@gmail.com",
            age: "34",
            id: 4
        },
        {
            name: "Shirish Chaudhary",
            email: "shirish2020chaudhary@gmail.com",
            age: "24",
            id: 5
        }
    ]

    return (
        <div>
            <h1>
                Reuse componenet in  JS
            </h1>

            {
                userData.map((user) => (
                    <div key={user.id}>
                        <UserInfo data={user} />
                    </div>

                ))

            }
        </div>




        // <div>
        //     <h1>Loop in JSX in Table with the help of the Map Function</h1>
        //     <table border="1">
        //         <thead>
        //             <tr>
        //                 <td>Id</td>
        //                 <td>Name</td>
        //                 <td>Email</td>
        //                 <td>Age</td>
        //             </tr>

        //         </thead>
        //         <tbody>
        //             {userData.map((data) => (
        //                 <tr key={data.id}> 
        //                     <td>{data.id}</td>
        //                     <td>{data.name}</td>
        //                     <td>{data.email}</td>
        //                     <td>{data.age}</td>
        //                 </tr>
        //             ))
        //             }
        //         </tbody>

        //     </table>
        // </div>
    )
}

export default UserLoop