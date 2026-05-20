import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function Registration() {
 const[name,setname]=useState("");
 const[email,setemail]=useState("");
 const[number,setnumber]=useState("");
 const[password,setpassword]=useState("");
 const[confirmpassword,setconfirmpassword]=useState("");

 let navigate=useNavigate();

 function handleSubmit(event){
  event.preventDefault();
  if(name=="" || email=="" || number=="" || password=="" || confirmpassword==""){
    alert("Please fill the Details")
    return;
  }
  if(password!=confirmpassword){
    alert("Password not matching")
  }
  let obj={
    name,
    email,
    number,
    password,
    confirmpassword
  }
  alert("Registration Successfull");
  navigate("/login")

  setname("");
  setemail("");
  setpassword("");
  setnumber("");
  setconfirmpassword("");

 }


  return (
    <div>
      <form className='form' onSubmit={handleSubmit}>
        <input type="text" placeholder='Enter Name' onChange={(event)=>setname(event.target.value)} value={name}/>
        <input type="email"  placeholder='Enter Email' onChange={(event)=>setemail(event.target.value)} value={email}/>
        <input type="number" placeholder='Enter Number' onChange={(event)=>setnumber(event.target.value)} value={number}/>
        <input type="password" placeholder='Password' onChange={(event)=>setpassword(event.target.value)} value={password }/>
        <input type="password" placeholder='Confirm password' onChange={(event)=>setconfirmpassword(event.target.value)} value={confirmpassword}/>
        <button className='btn'>Register</button>
        <p>
          already registered?
          <Link to="/login">Login</Link>
        </p>

      </form>
    </div>
  )
}

export default Registration
