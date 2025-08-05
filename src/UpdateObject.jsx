import { useState } from "react"

const UpdateObject=()=>{

    const [data,setData]=useState({
        name:"Roshan",
        address:{
            city:"pokhara",
            country:"Nepal"
        }
    })


    const handleUpdate=(event)=>{

        data.name=event
        console.log(event);

        setData({...data})
        

    }

    const handleCity=(city)=>{
        data.address.city=city

        console.log(data);

        setData({...data,address:{...data.address,city}})

    
    }

    return(
        <div>
            <h2>Updating Object and Nested Object in React js</h2>
            <h3>Update Name</h3>
            <input type="text" onChange={(event)=>handleUpdate(event.target.value)}placeholder="enter the name" />
            <br />
            <br />
            <h3>Update City</h3>
            <input type="text" onChange={(event)=>handleCity(event.target.value)} placeholder="update city" />

            <h2>Name: {data.name}</h2>
            <h2>City: {data.address.city}</h2>
            <h2>Country: {data.address.country}</h2>

        </div>
    )

}

export default UpdateObject