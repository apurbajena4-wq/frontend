import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api";

const SignUpPage = () => {

  const navigate = useNavigate();

  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [role,setRole] = useState("student");
  const [error,setError] = useState("");

  const handleSubmit = async(e)=>{

    e.preventDefault();

    try{

      await API.post("/auth/signup",{
        name,
        email,
        password,
        role
      });

      alert("Signup Successful");

      navigate("/signin");

    }catch(err){

      setError(
        err.response?.data?.message || "Signup Failed"
      );

    }

  };

  return(

    <div className="min-h-screen flex justify-center items-center bg-[#0a1f44]">

      {/* CARD */}

      <div
        className="
        bg-white
        p-8
        rounded-xl
        w-96

        shadow-[0_20px_60px_rgba(10,31,68,0.4)]

        transform
        transition
        duration-500

        animate-[float_4s_ease-in-out_infinite]

        hover:shadow-[0_30px_80px_rgba(10,31,68,0.6)]
        "
      >

        <h2 className="text-2xl font-bold mb-6 text-center text-[#0a1f44]">
          Sign Up
        </h2>

        {error && (
          <p className="text-red-500 text-center mb-3">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit}>

          {/* NAME */}

          <input
            placeholder="Name"
            className="
            w-full
            mb-3
            p-2
            border
            rounded

            focus:outline-none
            focus:ring-2
            focus:ring-[#0a1f44]
            transition
            "
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />


          {/* EMAIL */}

          <input
            placeholder="Email"
            className="
            w-full
            mb-3
            p-2
            border
            rounded

            focus:outline-none
            focus:ring-2
            focus:ring-[#0a1f44]
            transition
            "
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />


          {/* ROLE */}

          <select
            className="
            w-full
            mb-3
            p-2
            border
            rounded

            focus:outline-none
            focus:ring-2
            focus:ring-[#0a1f44]
            transition
            "
            value={role}
            onChange={(e)=>setRole(e.target.value)}
          >

            <option value="student">Student</option>
            <option value="teacher">Teacher</option>
            <option value="admin">Admin</option>

          </select>


          {/* PASSWORD */}

          <input
            type="password"
            placeholder="Password"
            className="
            w-full
            mb-4
            p-2
            border
            rounded

            focus:outline-none
            focus:ring-2
            focus:ring-[#0a1f44]
            transition
            "
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />


          {/* BUTTON */}

          <button
            type="submit"
            className="
            w-full
            bg-[#0a1f44]
            text-white
            p-2
            rounded

            transition
            duration-300

            hover:scale-105
            hover:shadow-lg
            "
          >
            Sign Up
          </button>

        </form>


        <p className="text-center mt-4">

          Already have account?

          <Link
            to="/signin"
            className="
            text-blue-600
            ml-2
            hover:underline
            "
          >
            Sign In
          </Link>

        </p>

      </div>

      

    </div>

  );

};

export default SignUpPage;