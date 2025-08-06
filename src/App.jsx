import { BrowserRouter, Routes, Route, Link, Navigate } from "react-router";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import NavBar from "./NavBar";
import Login from "./login";
import PageNotFound from "./PageNotFound";
import StudentPage from "./CollegePageStudent";
import CollegePage from "./CollegePage";
import CollegeDepartmentPage from "./CollegePageDepartment";
import CollegeDetailPage from "./CollegePageDetails";

function App() {

  return (
    <div>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        
        <Route path="/college" element={<CollegePage />}>
        <Route path="student" element={<StudentPage />} /> 
        <Route path="department" element={<CollegeDepartmentPage />} /> 
        <Route path="collegedetails" element={<CollegeDetailPage />} /> 


        </Route>


        {/* <Route path="/*" element={<PageNotFound />} /> */}
        <Route path="/*" element={< Navigate to="/" />} />
      </Routes>

    </div>

  )
}

export default App;