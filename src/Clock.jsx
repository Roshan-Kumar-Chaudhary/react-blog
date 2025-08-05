import { useEffect, useState } from "react";

const Clock = ({color}) => {

    const [time, setTime] = useState(0)

    useEffect(() => {
        setInterval(() => {
            setTime(new Date().toLocaleTimeString());

        }, 1000)

    }, [])
    return (
        <div>

            <h1 style={{ color:color, width: "310px", padding: "10px", margin: "15px", borderRadius: "10px", backgroundColor:"white" }}>{time}</h1>

        </div>
    )
}

export default Clock;