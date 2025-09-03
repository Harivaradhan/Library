import React, { useState } from "react";
import './loginpage.css';

function Loginpage()
{
  const[username, setUsername] = useState("");
  const[password,setPassword] =useState("");
  const[role, setRole]= useState("Super-Administrator");

const handleSubmit= async (e)=>
{
    e.preventDefault();
    const loginData= {username, password, role};

 try
 {
    const response= await fetch("http://localhost:8080/BookOption/LoginServlet",{
        method:"POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
        body: JSON.stringify(loginData)
    });
        const result = await response.json(); 

      if (result.success || result.success === "true") {
window.location.href = `http://localhost:8080/BookOption/${result.redirectUrl}`;
      } else {
        alert("Invalid username/password/role");
      }
 }
catch (error) {
      console.error("Error:", error);
      alert("Something went wrong");
    }
  };







return(
<div className="container">
<h1>BookOption📚</h1>
<h2 className="heading">Login Page</h2>
<form onSubmit={handleSubmit} className="form">
<input  
type="text"
placeholder="Enter username"
value={username}
onChange={(e)=>setUsername(e.target.value)}

required
/>
<input
type="password"
placeholder="enter password"
value={password}
onChange={(e)=>setPassword(e.target.value)}

required
/>
<select
value={role}
onChange={(e)=> setRole(e.target.value)}

>
<option value="Super-Administrator">Super-Administrator</option>
<option value="Resource Manager">Resource Manager</option>
<option value="Customer">Customer</option>
</select>
<button type="submit" className="button">Login</button>
</form>

</div>
);


}


export default Loginpage;