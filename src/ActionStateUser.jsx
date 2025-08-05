import { useActionState } from "react"

const UserActionState=()=>{

    const handleSubmit=(previousData,formData)=>{
        let name=formData.get("password")

        let password=formData.get("name");


        console.log("handleSubmit clicked",name,password);

        if(name && password){
            return {message:"Data Submitted",name,password}
        }
        else{
            return{error:"Failed to Submit, Enter proper data",name,password}
        }
        
    }

    const[data,action,pending]=useActionState(handleSubmit,undefined)

    return(
        <div >
            <div style={{ margin:"20px",padding:"20px" }}>

                <h2>UseAction State</h2>

           
            <form action={action}>
                <input type="text"  defaultValue={data?.name} placeholder="enter name " name="name" />
                <br /><br />
                <input type="text" defaultValue={data?.password} placeholder="enter password" name="password" />
                <br /><br />

                <button disabled={pending}>Submit</button>
                
            </form>

            <br /><br />

                {
                    data?.error && <span style={{ color:"red" }}>{data?.error}</span>
                }
                {
                    data?.message && <span style={{ color:"green" }}>{data?.message}</span>
                }

                {
                    <div>
                         <h3>Name:{data?.name}</h3>
                         <h3>Password:{data?.password}</h3>

                    </div>
                   
                }
            </div>
        </div>
    )

}

export default UserActionState