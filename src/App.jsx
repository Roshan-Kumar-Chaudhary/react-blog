import { useEffect, useState, useRef, useTransition } from "react";
import Skills from "./Skills";
import Gender from "./Gender";
import UserLoop from "./LoopData";
import Clock from "./Clock";
import College from "./College";
import ImageCss from "./InlineCss";
import UserModule from "./UserModulecss";
import UserInput from "./UserInput";
import { useFormStatus } from "react-dom";
import AddUser from "./AddUser";
import UpdateObject from "./UpdateObject";
import UpdateArray from "./UpdateArray";
import UserActionState from "./ActionStateUser";
import Collegecontext from "./CollegeContext";
import { SubjectContextAPI } from "./contextData";

function App() {

  // const [name, setName] = useState("")
  // const [email, setEmail] = useState("")
  // const [age, setAge] = useState("")

  // function handleClear() {

  //   setName("");
  //   setAge("");
  //   setEmail("")
  // }


  // const collegeData = [
  //   {
  //     name: "Pokhara University",
  //     city: "Pokhara",
  //     website: "www.pokharaUniversity.com",
  //     student: [
  //       {
  //         name: "Roshan Chaudhary",
  //         age: "25",
  //         email: "roshan2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Radhika Chaudhary",
  //         age: "20",
  //         email: "radhika2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Shirish Chaudhary",
  //         age: "25",
  //         email: "shirish2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Parbati Acharya",
  //         age: "34",
  //         email: "parbati2020acharya@gmail.com"
  //       },
  //     ]
  //   },
  //   {
  //     name: "Kathmandu University",
  //     city: "kathmandu",
  //     website: "www.kathmanduUniversity.com",
  //     student: [
  //       {
  //         name: "Roshan Chaudhary",
  //         age: "25",
  //         email: "roshan2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Radhika Chaudhary",
  //         age: "20",
  //         email: "radhika2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Shirish Chaudhary",
  //         age: "25",
  //         email: "shirish2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Parbati Acharya",
  //         age: "34",
  //         email: "parbati2020acharya@gmail.com"
  //       },
  //     ]
  //   },
  //   {
  //     name: "Tribhuvan University",
  //     city: "Kathmandu",
  //     website: "www.tribhuvanUniversity.com",
  //     student: [
  //       {
  //         name: "Roshan Chaudhary",
  //         age: "25",
  //         email: "roshan2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Radhika Chaudhary",
  //         age: "20",
  //         email: "radhika2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Shirish Chaudhary",
  //         age: "25",
  //         email: "shirish2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Parbati Acharya",
  //         age: "34",
  //         email: "parbati2020acharya@gmail.com"
  //       },
  //     ]
  //   },
  //   {
  //     name: "Purbanchal University",
  //     city: "Dharan",
  //     website: "www.PurbanchalUniversity.com",
  //     student: [
  //       {
  //         name: "Roshan Chaudhary",
  //         age: "25",
  //         email: "roshan2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Radhika Chaudhary",
  //         age: "20",
  //         email: "radhika2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Shirish Chaudhary",
  //         age: "25",
  //         email: "shirish2020chaudhary@gmail.com"
  //       },
  //       {
  //         name: "Parbati Acharya",
  //         age: "34",
  //         email: "parbati2020acharya@gmail.com"
  //       },
  //     ]
  //   },
  // ]

  // const [time, setTime] = useState(0);

  // useEffect(() => {
  //   setInterval(() => {
  //     setTime(new Date().toLocaleTimeString());

  //   }, 1000)

  // }, [])

  // const [color, setColor] = useState("green")

  // const[count,setCount]= useState(0)
  // const[data,setData] = useState(0)

  // function countereffect(){
  //   console.log("counter effect");

  // }

  // useEffect(()=>{
  //   countereffect()

  // },[])

  //   const userRef=useRef();
  //   const passwordRef=useRef();

  // const handleForm=(event)=>{
  //   event.preventDefault();
  //   const user = document.querySelector("#user").value;
  //   const password = document.querySelector("#password").value;
  //   console.log(user,password);


  // }

  // const handleFormRef=(event)=>{
  // event.preventDefault()
  // const user = userRef.current.value
  // const password = passwordRef.current.value
  // console.log("handleFormRef",user,password);



  // }

  // const inputRef=useRef(null)

  // const updateInput=()=>{
  //   inputRef.current.value=1000;
  //   inputRef.current.focus();
  //   inputRef.current.style.color="red"
  // }


  // // use of UseFormStatus 
  // const handleSubmit = async () => {
  //   await new Promise(res => setTimeout(res, 4000));
  //   // console.log("submit");

  // }

  // const CustomerForm = () => {

  //   const {pending}= useFormStatus()

  //   console.log("pending");
    

  // for TransitionState

  // const[pending,startTransition]=useTransition()

  // const handleSubmit=()=>{
  //   startTransition(async()=>{

  //     await new Promise(res=>setTimeout(res,3000))
  //   })
  // }

const [subject,setSubject]=useState("")
const clearHandle=()=>{
  setSubject('')
}
    return (
      <div style={{ backgroundColor:"yellow" ,padding:"10px"}}>

< SubjectContextAPI.Provider value={subject}>
<select value={subject} onChange={(e)=>setSubject(e.target.value)}>
  <option value="">Select Subject</option>
  <option value="Math">Math</option>
  <option value="Science">Science</option>
  <option value="History">History</option>
</select>

{/* <button onClick={handleSubject}></button> */}
<h1> Context API</h1>
<button onClick={clearHandle}>Clear Subject</button>
<Collegecontext />
</SubjectContextAPI.Provider>


{/* <UserActionState /> */}
{/* <UpdateArray /> */}

{/* <UpdateObject /> */}
        {/* <AddUser /> */}

        {/* <h1> UseTransition in React Js </h1>
        {
          pending?<img style={{ width:"200px" }} src="https://loading.io/assets/mod/spinner/spinner/lg.gif" alt="" />:null
        }

        <button disabled={pending} onClick={handleSubmit}>Click </button> */}
        {/* <input type="text" placeholder="Enter your name" />

        <br /><br />
        <input type="password" placeholder="enter password" />

        <br /><br />
        <button disabled={pending}>{pending?"Submitting...":"Submit"}</button>

      </div>
    )
  }
  return (
    <div>

      <h1> useForm state Hook in React Js 19</h1>
      <form action={handleSubmit}>
        <CustomerForm />

      </form> */}
      {/* <input type="text" ref={inputRef}/> */}
      {/* <UserInput  ref={inputRef}/>
      <button onClick={updateInput}>Update Input Field</button> */}
      {/* <h1>Uncontrolled Component</h1>
      <form action="" method="post" onSubmit={handleForm}>
        <input type="text" id="user" placeholder="enter your name"/>
        <br />
        <br />
        <input type="password" id="password" placeholder="enter password" />
        <br />
        <br />
        <button>
          submit
        </button>
      </form>

      <hr />

      <h1>Uncontrolled Component with useRef</h1>
      <form action="" method="post" onSubmit={handleFormRef}>
        <input type="text" ref={userRef} id="userRef" placeholder="enter your name"/>
        <br />
        <br />
        <input type="password" ref={passwordRef} id="passwordRef" placeholder="enter password" />
        <br />
        <br />
        <button>
          submit with ref
        </button>
      </form> */}

      {/* < UserModule /> */}
      {/* <ImageCss /> */}

      {/* <h2 style={{ margin: "30px" }}>
        Digital Time in Clock
      </h2>

      <select style={{ margin: "30px", padding: "5px" }} onChange={(event) => setColor(event.target.value)} >
        <option value={"red"}>Red</option>
        <option value={"blue"}>Blue</option>
        <option value={"green"}>Green</option>
        <option value={"orange"}>Orange</option>
      </select>


      <Clock color={color} />


      <br />
    
      <h1>Effect of Use State Hook</h1>
      <button onClick={()=>{setCount(count+1)}}> Count: {count}</button> */}

      {/* <br />
      <h1>College Information</h1>
      {
        collegeData.map((college, index) => (
          <div key={index}  >
            <College college={college}/>
          </div>

        ))
      } */}


      {/* <UserLoop /> */}

      {/* <h2>Please Enter your Information Here!</h2>

<label htmlFor="Name">Name </label>
      <input type="text" value={name} onChange={(event)=>setName(event.target.value)} placeholder="Enter Your Name" />
      <h2>{name}</h2>

<label htmlFor="Email">Email</label>
      <input type="text" value={email} onChange={(event)=>setEmail(event.target.value)} placeholder="Enter your email" />
      <h2>{email}</h2>

<label htmlFor="Age">Age</label>
      <input type="number" value={age}  onChange={(event)=>setAge(event.target.value)} placeholder="enter your age" />
      <h2>{age}</h2>

      <button onClick={()=>handleClear()}>Clear</button>

      <br />
      <br />

      <Skills />
      <br />
      <Gender /> */}
    </div>

  )
}

export default App;