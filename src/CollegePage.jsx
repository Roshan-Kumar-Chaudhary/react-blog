import {Link, NavLink, Outlet } from "react-router";
import './css/header.css'


export default function CollegePage() {
    return (
        <div className="college" style={{ textAlign: "center" }}>
            <h1>College Page</h1>
            <h3> <Link to="/" >Go Back to Home</Link></h3>
            <NavLink className="link" to="">Student</NavLink>
            <NavLink className="link" to="department">Department</NavLink>
            <NavLink className="link" to="collegedetails">College Details</NavLink>
            <Outlet />
        </div>
    )
}