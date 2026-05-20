import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function Login() {

  const[email,setemail]=useState("");
  const[password,setpassword]=useState("");

  let navigate=useNavigate();

  function handleSubmit(event){
    event.preventDefault();

    if(email=="" || password==""){
      alert("Please fill the Details");
      return;
    }

    alert("Login Successful");

    navigate("/");

    setemail("");
    setpassword("");
  }

  return (
    <div>
      <form className='form' onSubmit={handleSubmit}>

        <input 
          type="email" 
          placeholder='Enter Email'
          onChange={(event)=>setemail(event.target.value)}
          value={email}
        />

        <input 
          type="password" 
          placeholder='Enter Password'
          onChange={(event)=>setpassword(event.target.value)}
          value={password}
        />

        <button className='btn'>Login</button>

        <p>
          New User?
          <Link to="/reg"> Register</Link>
        </p>

      </form>
    </div>
  )
}

export default Login