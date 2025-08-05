import CollegeStudent from "./CollegeStudent"

const College = ({ college }) => {
    return (
        <div style={{ 
            color:"green",
            padding:"20px",
            margin:"20px",
            backgroundColor:"white",
            borderRadius:"20px",
            width:"700px"
         }}>
            <h2> Name: {college?.name}</h2>

            <ul>
                <li>
                    <h3>City: {college?.city}</h3>
                </li>
                <li>
                    <h3>Website: {college?.website}</h3>
                </li>
                <li>
                    <h3>Students</h3>
                    {
                        college.student.map((item,index)=>(

                            <div key={index}>
                                   <CollegeStudent student={item} />
                            </div>
                         
                            // <ul>
                            //     <li>
                            //         <h4>Name: {item.name}</h4>
                            //     </li>
                            // </ul>

                        ))
                    }
                </li>
            </ul>

        </div>
    )
}

export default College