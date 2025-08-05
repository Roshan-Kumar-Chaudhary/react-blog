import StudenContext from "./StudentContext"

const ClassContext=()=>{
    return(
        <div style={{ backgroundColor:"cyan",padding:"10px" }}>
            <h1>Class Component</h1>
            <StudenContext />

        </div>
    )
}

export default ClassContext