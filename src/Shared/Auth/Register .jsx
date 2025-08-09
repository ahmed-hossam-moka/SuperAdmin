import React from 'react'
import axios from "axios";
import { useState } from "react";
import { Link } from "react-router";
import toast, { Toaster } from 'react-hot-toast';

function Regstier(props) {
    const [Regestier, setRegestier] = useState({
      email:"",
      username:"",
      password:"",
      phone:"",
      loading:false,
      err:""
    })
      const RegestierFun=async(e) => {
        e.preventDefault()
        let isValid = true;
    Object.keys(formData).forEach((key) => {
      validateField(key, formData[key]);
      if (!formData[key]) isValid = false;
    });
    if (isValid) {
        setRegestier({...Regestier,loading:true})
        try {
          const {data}=await axios.post("http://localhost:5177/api/Auth/register",{
            name:Regestier.username,
            email:Regestier.email,
            password:Regestier.password,
            phoneNumber:Regestier.phone
          })
          console.log(data);
          props.Active(false)
          setFormData({username: "",
            email: "",
            password: "",
            phone: ""})
          toast.success("Account has been Added Sucessfully",{
            style:{backgroundColor:'green', color:'white'},
            duration:4000
          })
          setRegestier({...Regestier,loading:false})
        } catch (error) {
          if(error.response.data.errors.some(item => typeof item === 'object' && item !== null))
          {
            toast.error(`${error.response.data.errors[0].errors[0]}`,{
              style:{backgroundColor:'red', color:'white'},
              duration:4000
            })
          }
          else{
            toast.error(`${error.response.data.errors[0]}`,{
              style:{backgroundColor:'red', color:'white'},
              duration:4000
            })
          }
          console.log(error.response.data);
        }
    }
      }
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    phone: ""
  });
  const [errors, setErrors] = useState({});
  const validateField = (name, value) => {
    let error = "";
    if (!value) {
      error = `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
    } else if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error = "Invalid email format";
    } 
    else if (name === "phone" &&!/^(010|011|012|015)[0-9]{8}$/.test(value)
      ) {
        error = "Invalid Egyptian phone number";
      }
    setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setRegestier({ ...Regestier, [name]: value });
    validateField(name, value);
  };

  return (
    <>
    
    <div className="form-box register">
        <form>
          <h1 className="font-bold">Registration</h1>
          <div className="input-box">
            <input type="text" 
            placeholder="Username" 
            required 
            name='username'
            value={formData.username}
            onChange={handleChange}
            />
            <i className="bx bxs-user"></i>
            {errors.username && <span id='err' className="block  text-red-500 text-sm text-left">{errors.username}</span>}
          </div>
          <div className="input-box">
            <input type="email" 
            placeholder="Email" 
            required 
            value={formData.email}
            onChange={handleChange}
            name='email'
            />
            {errors.email && <span className="text-red-500 text-sm text-left block">{errors.email}</span>}
            <i className="bx bxs-envelope"></i>
          </div>
          <div className="input-box">
            <input type="password" 
            placeholder="Password" 
            required 
            value={formData.password}
            onChange={handleChange}
            name='password'
            />
            {errors.password && <span className="text-red-500 text-sm  text-left block">{errors.password}</span>}
            <i className="bx bxs-lock-alt"></i>
          </div>
          <div className="input-box">
            <input type="text" 
            placeholder="Phone Number" 
            required 
            value={formData.phone}
            onChange={handleChange}
            name='phone'
            />
            {errors.phone && <span className="err text-red-500 text-sm text-left block">{errors.phone}</span>}
            <i className="bx bxs-phone"></i>
          </div>
          <button className="btn" onClick={RegestierFun}>Register</button>
          <p>or register with social platforms</p>
          <div className="social-icons">
            <Link><i className="bx bxl-google"></i></Link>
            <Link><i className="bx bxl-facebook"></i></Link>
            <Link><i className="bx bxl-github"></i></Link>
            <Link><i className="bx bxl-linkedin"></i></Link>
          </div>
        </form>
      </div>
        <Toaster/>
        </>

  )
}
export default Regstier