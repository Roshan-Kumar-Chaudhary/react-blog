import { useState } from "react";

function Skills() {

    const [skills,setSkills]=useState([]);

    function handleSkills(event){
        console.log(event.target.value,event.target.checked);
        if(event.target.checked){
            setSkills([...skills,event.target.value])

        }
        else{
            setSkills([...skills.filter((item)=>item!=event.target.value)])
        }
        
    }
    return (
        <div>

            <h3> Select your Skills</h3>

            <input type="checkbox" onChange={handleSkills} id="php" value="PHP" />
            <label htmlFor="php">PHP</label>
            <br />
            <br />
            <input type="checkbox" onChange={handleSkills} id="node" value="Node" />
            <label htmlFor="node">Node</label>
            <br />
            <br />
            <input type="checkbox"  onChange={handleSkills} id="nest" value="Nest" />
            <label htmlFor="nest">Nest</label>
            <br />
            <br />
            <input type="checkbox"  onChange={handleSkills} id="java" value="Java" />
            <label htmlFor="java">Java</label>
            <br />
            <br />

            <h3>
                {
                    skills.toString()
                }
            </h3>
        </div>



    )

}

export default Skills;