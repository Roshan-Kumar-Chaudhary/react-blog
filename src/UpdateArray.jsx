import { useState } from "react"

const UpdateArray=()=>{

    const[data,setData]=useState([
        "Roshan","Radhika","Parbati"
    ])

    const[dataDetails,setDataDetails]=useState([
        {name:"Roshan",age:"25"},
        {name:"Parbati", age:"34"}
    ])



    const handleName=(name)=>{

        data[data.length-1]=name
        console.log(data)

        setData([...data])

    }

    const handleAge=(age)=>{
        dataDetails[dataDetails.length-1].age=age

        setDataDetails([...dataDetails])

    }

    return(
        <div>
            <h3>Update last user Name </h3>

            <input type="text"
            onChange={(e)=>handleName(e.target.value)} placeholder="update last name" />

            {
                data.map((item,index)=>(
                    <h4 key={index}>{item}</h4>

                ))

            }


            <hr />
            <input type="text"  onChange={(e)=>handleAge(e.target.value)} placeholder="enter last user age" />
            {
                dataDetails.map((item,index)=>(
                    <h4 key={index}>{item.name},{item.age}</h4>

                ))
            }


        </div>
    )

}

export default UpdateArray