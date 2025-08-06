import { Link } from "react-router";

export default function PageNotFound() {
    return (
        <div style={{ textAlign: "center" }}>
            <h1>Page Not Found</h1>
            <div>
                <Link to="/"> Go To Home Page</Link>
            </div>

            {/* <h2>404 Error</h2> */}
            <img style={{ width: "60%" }} src="https://admiral.digital/wp-content/uploads/2023/08/404_page-not-found.png" alt="" />
        </div>
    )
}