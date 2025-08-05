import { useContext } from "react"
import { SubjectContextAPI } from "./contextData"

const SubjectContext=()=>{

    const subject= useContext(SubjectContextAPI)

    return(
        <div style={{  background:"green", padding:"10px" }}>
            <h1> Subject is : {subject}</h1>
        </div>
    )

}

export default SubjectContext