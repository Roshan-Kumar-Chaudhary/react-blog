const CollegeStudent = ({ student }) => {

    return (
        <div style={{ 
            color:"orange",
            borderBottom:"1px solid #000"
         }}>
            <ul>
                <li>
                    <h4> Name: {student.name}</h4>
                </li>
                <li>
                    <h4>Email: {student.email}</h4>
                </li>
                <li>
                    <h4>Age:{student.age}</h4>
                </li>

            </ul>

        </div>
    )

}
export default CollegeStudent