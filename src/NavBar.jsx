import { Link } from "react-router"
import './css/header.css'
import { Outlet } from "react-router"

const NavBar = () => {

    return (
        <div>
            <div className="header">

                <div>
                    <Link className="link" to="/"><h2>Logo</h2></Link>

                </div>
                <div>
                    <ul>
                        <li>
                            <Link className="link" to="/">Home</Link>
                        </li>
                        <li>
                            <Link className="link" to="/about">About</Link>
                        </li>
                        <li>
                            <Link className="link" to="/contact">Contact</Link>
                        </li>
                        <li>
                            <Link className="link" to="/college">College</Link>
                        </li>
                        <li>
                            <Link className="link" to="/users">Users</Link>
                        </li>
                        <li>
                            <Link className="link" to="np/user/login">Login</Link>
                        </li>
                    </ul>

                </div>



            </div>
            <Outlet />
        </div>
    )
}

export default NavBar