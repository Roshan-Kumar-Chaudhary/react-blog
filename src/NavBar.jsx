import { NavLink } from "react-router"
import './css/header.css'
import { Outlet } from "react-router"

const NavBar = () => {

    return (
        <div>
            <div className="header">

                <div>
                    <NavLink className="link" to="/"><h2>Logo</h2></NavLink>

                </div>
                <div>
                    <ul>
                        <li>
                            <NavLink className="link" to="/">Home</NavLink>
                        </li>
                        <li>
                            <NavLink className={({isActive})=> isActive?'custom-active':'link'} to="/about">About</NavLink>
                        </li>
                        <li>
                            <NavLink className="link" to="/contact">Contact</NavLink>
                        </li>
                        <li>
                            <NavLink className="link" to="/college">College</NavLink>
                        </li>
                        <li>
                            <NavLink className="link" to="/users">Users</NavLink>
                        </li>
                        <li>
                            <NavLink className="link" to="/users/list">Lists</NavLink>
                        </li>
                        <li>
                            <NavLink className="link" to="/np/user/login">Login</NavLink>
                        </li>
                    </ul>

                </div>



            </div>
            <Outlet />
        </div>
    )
}

export default NavBar