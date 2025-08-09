import axios from "axios";
import React, {  useState } from "react";
import { Link,  useNavigate } from "react-router";
import { setAuth } from "../../helper";
import 'boxicons/css/boxicons.min.css';
import './login.css';
import Regstier from "./Register ";
import toast, { Toaster } from "react-hot-toast";
const Loginn = () => {
  const [isActive, setIsActive] = useState(false);
  const [isLoading, setLoading] = useState(false)
  const [login, setLogin] = useState({
    email:"",
    password:"",
    loading:false,
    err:""
  })
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
    const navigate=useNavigate()
    const Change=() => {
      setIsActive(false)
      setFormData({
        email: "",
        password: "",
      })
    }
    const loginFun=async(e) => {
      setLoading(true)
      e.preventDefault()
      setLogin({...login,loading:true})
      let isValid = true;
    Object.keys(formData).forEach((key) => {
      validateField(key, formData[key]);
      if (!formData[key]) isValid = false;
      console.log(isValid);
      
    });
    if (isValid) {
      
        try {
          const {data}=await axios.post("http://localhost:5177/api/Auth/login",{
            email:login.email,
            password:login.password,
          })
          setAuth(data)
          navigate("/",{ state: { justLoggedIn: true } })
          setLogin({...login,loading:false})
          setLoading(false)
        } catch (error) {
          setLoading(false)
          toast.error(`${error.response.data.errors[0]}`,{
            style:{backgroundColor:'red', color:'white'},
            duration:4000
          })
          console.log(error.response.data.errors);
        }
    }
    }
    
  const validateField = (name, value) => {
    let error = "";
    if (!value) {
      error = `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
    }else if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      error = "Invalid email format";
    }
    setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setLogin({ ...login, [name]: value });
    validateField(name, value);
  };
  
  
  const handleChildData=(status) => {
    setIsActive(status);
  }
  
  return (
    <div className='t'>
    <div className={`container ${isActive ? 'active' : ''}`}>
      {/* Login Form */}
      <div className="form-box login">
        <form onSubmit={loginFun}>
          <h1 className="font-bold">Login</h1>
          <div className="input-box">
            <input type="text" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email" 
            required />
            <i className="bx bxs-user"></i>
            {errors.email && <p className="text-red-500 text-sm  text-left">{errors.email}</p>}
          </div>
          <div className="input-box">
            <input
            type="password" 
            value={formData.password}
            onChange={handleChange}
            placeholder="Password" 
            name="password"
            required />
            {errors.password && <p className="text-red-500 text-sm mt-1 text-left">{errors.password}</p>}
            <i className="bx bxs-lock-alt"></i>
          </div>
          <div className="forgot-link">
            <Link>Forgot Password?</Link>
          </div>
          <button
      disabled={isLoading}
      className="w-full justify-center inline-flex items-center px-4 py-2 bg-[#03045E] text-white font-semibold rounded-lg hover:bg-[#0d0f83] disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {isLoading && (
        <svg
          className="animate-spin mr-2 h-4 w-4 text-white"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          />
        </svg>
      )}
      {isLoading ? 'Loading...' : 'Login'}
    </button>
          <p>or login with social platforms</p>
          <div className="social-icons">
            <Link><i className="bx bxl-google"></i></Link>
            <Link><i className="bx bxl-facebook"></i></Link>
            <Link><i className="bx bxl-github"></i></Link>
            <Link><i className="bx bxl-linkedin"></i></Link>
          </div>
        </form>
      </div>
      <Regstier Active={handleChildData}/>
      <div className="toggle-box">
        <div className="toggle-panel toggle-left">
          <h1 className="font-bold">Hello, Welcome!</h1>
          <p>Don't have an account?</p>
          <button className="btn register-btn" onClick={() => setIsActive(true)}>
            Register
          </button>
        </div>
        <div className="toggle-panel toggle-right">
          <h1 className="font-bold">Welcome Back!</h1>
          <p>Already have an account?</p>
          <button className="btn login-btn" onClick={Change}>
            Login
          </button>
        </div>
      </div>
    </div>
    <Toaster/>
    </div>
  );
};

export default Loginn;
