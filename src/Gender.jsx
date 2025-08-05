import { useState } from "react";

function Gender() {


    const [gender, setGender] = useState('male')
    const [city, setCity]= useState('dhading')
    return (
        <div>
            <h1>Select the Gender </h1>

            <input type="radio" onChange={(event) => setGender(event.target.value)} name="gender" value={"male"} checked={gender == "male"} id="male" />
            <label htmlFor="male"> Male </label>

            <input type="radio" onChange={(event) => setGender(event.target.value)} name="gender" value={"female"} checked={gender == "female"} id="female" />
            <label htmlFor="female"> Female</label>

            <h2>Selected Gender:{gender}</h2>

            <br />

            <h4>Select City</h4>
            <select onChange={(event)=>setCity(event.target.value)} defaultValue={"dhading"} >
                <option value="pkh">Pokhara</option>
                <option value="ktm">Kathmandu</option>
                <option value="banke">Banke</option>
                <option value="dhading">Dhading</option>
            </select>

            <h3>Selected City: {city}</h3>

        </div>
    )

}

export default Gender;