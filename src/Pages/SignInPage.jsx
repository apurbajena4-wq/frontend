import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

const SignInPage = () => {

  const navigate = useNavigate();

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const handleSubmit = async(e)=>{
    e.preventDefault();

    try{

      const res = await API.post("/auth/signin",{
        email,
        password
      });

      localStorage.setItem("token",res.data.token);
      localStorage.setItem("user",JSON.stringify(res.data.user));

      const role = res.data.user.role;

      if(role==="admin")
        navigate("/admin/dashboard");

      else if(role==="teacher")
        navigate("/teacher/dashboard");

      else
        navigate("/student/dashboard");

    }

    catch(err){
      setError(
        err.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return(

<div className="min-h-screen flex justify-center items-center bg-[#0a1f44]">

<div
className="
bg-white
p-8
rounded-3xl w-[360px]

shadow-[0_20px_60px_rgba(0,0,0,0.25)]

transition
duration-500

animate-[float_4s_ease-in-out_infinite]

hover:shadow-[0_25px_80px_rgba(0,0,0,0.35)]
"
>

<h2 className="text-2xl font-bold text-center mb-2 text-[#0a1f44]">
Sign In
</h2>

<p className="text-center text-gray-500 mb-6">
Enter your credentials
</p>

{error && (
<p className="text-red-500 text-center mb-3">
{error}
</p>
)}

<form onSubmit={handleSubmit}>

<input
type="email"
placeholder="Email"
className="
w-full
mb-4
p-3
border
rounded-lg
focus:outline-none
focus:ring-2
focus:ring-[#0a1f44]
transition
"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Password"
className="
w-full
mb-2
p-3
border
rounded-lg
focus:outline-none
focus:ring-2
focus:ring-[#0a1f44]
transition
"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

<div className="text-right mb-4">
<Link
to="/forgot-password"
className="text-sm text-gray-600 hover:underline"
>
Forgot Password?
</Link>
</div>

<button
type="submit"
className="
w-full
bg-[#0a1f44]
text-white
p-3
rounded-lg
transition
hover:scale-105
hover:shadow-lg
"
>
Sign In
</button>

</form>

<p className="text-center mt-5 text-gray-600">

Don't have account?

<Link
to="/signup"
className="ml-2 text-[#0a1f44] font-medium hover:underline"
>
Sign Up
</Link>

</p>

</div>

</div>

  );

};

export default SignInPage;