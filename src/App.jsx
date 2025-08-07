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
import UserList from "./UserList";
import UserDetail from "./UserDetail";
import { useEffect, useState } from "react";

function App() {

  const [usersData, setUsersData]=useState([])
  useEffect(()=>{

    getUserData();

  },[])


   async function getUserData(){
    const url ="https://dummyjson.com/users";
    let response = await fetch(url);
    response = await response.json();
    setUsersData(response.users)
    // console.log(response);
    

  }

  console.log(usersData);
  

  return (
    <div>
      {/* <NavBar /> */}


      <Routes>

        <Route element={<NavBar />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* <Route path="/users" element={<UserList />} /> */}
          {/* now below route is the optional route */}
          <Route path="/users/list?" element={<UserList usersData={usersData} />} />
          <Route path="/users/:id/:name?" element={<UserDetail />} />


          {/* below is the route prefixes */}
          <Route path="np/user">
            <Route path="login" element={<Login />} />
          </Route>
        </Route>


        <Route path="/college" element={<CollegePage />}>
          <Route index element={<StudentPage />} />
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